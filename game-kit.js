// game-kit.js — small shared helpers for every Game Hub game (plain script, sets window.Kit)
(function () {
    const $ = (id) => document.getElementById(id);
    let ac, muted = false;
    try { muted = localStorage.getItem("gh_muted") === "1"; } catch (e) {}

    // spot fake input: events made by code (not a real keyboard, mouse, touch screen or our controller support)
    ["keydown", "pointerdown", "mousedown", "touchstart"].forEach((type) => addEventListener(type, (e) => {
        if (!e.isTrusted && !e.ghPad) { Kit.scripted = true; try { sessionStorage.setItem("gh_scripted", "1"); } catch (x) {} }
    }, true));

    // release held keys when the window loses focus (stops cars/players running away on their own)
    addEventListener("blur", () => { if (window.Kit) Kit.keys.clear(); });
    document.addEventListener("visibilitychange", () => { if (document.hidden && window.Kit) Kit.keys.clear(); });

    const Kit = {
        $,
        _touch: matchMedia("(hover: none)").matches,
        _reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
        // ---- sound ----
        beep(freq = 440, dur = 0.08, type = "square", vol = 0.05, slide = 0) {
            if (muted) return;
            try {
                const out = Kit._audio(); if (!out) return;
                const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
                o.type = type; o.frequency.setValueAtTime(freq, t);
                if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
                // soft start and smooth fade, so sounds don't click
                g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + 0.006);
                g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.03);
                let node = o;
                if (type === "square" || type === "sawtooth") { // take the harsh edge off buzzy waves
                    const f = ac.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = Math.min(9000, Math.max(1800, freq * 6)); node = o.connect(f);
                }
                node.connect(g).connect(out); o.start(t); o.stop(t + dur + 0.06);
            } catch (e) {}
        },
        // shared output: a gentle limiter so many sounds at once don't distort, plus a tiny room echo
        _audio() {
            ac = ac || new (window.AudioContext || window.webkitAudioContext)();
            if (ac.state === "suspended") ac.resume();
            if (!Kit._out) {
                const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.connect(ac.destination);
                const dry = ac.createGain(); dry.connect(comp);
                const d = ac.createDelay(); d.delayTime.value = 0.07; const fb = ac.createGain(); fb.gain.value = 0.18; const wet = ac.createGain(); wet.gain.value = 0.16;
                dry.connect(d); d.connect(fb).connect(d); d.connect(wet).connect(comp);
                Kit._out = dry;
            }
            return Kit._out;
        },
        // a soft noise burst (hits, crashes, explosions)
        noise(dur = 0.2, vol = 0.08, freq = 1200) {
            if (muted) return;
            try {
                const out = Kit._audio(), t = ac.currentTime, n = Math.floor(ac.sampleRate * dur);
                const buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
                for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
                const src = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
                src.buffer = buf; f.type = "lowpass"; f.frequency.value = freq; g.gain.value = vol;
                src.connect(f).connect(g).connect(out); src.start(t);
            } catch (e) {}
        },
        tune(notes, step = 0.09, type = "square", vol = 0.05) {
            notes.forEach((f, i) => setTimeout(() => Kit.beep(f, step * 1.4, type, vol), i * step * 1000));
        },
        get muted() { return muted; },
        toggleMute() { muted = !muted; try { localStorage.setItem("gh_muted", muted ? "1" : "0"); } catch (e) {} return muted; },

        // ---- best score (in this browser) ----
        best(key) { try { return +localStorage.getItem(key) || 0; } catch (e) { return 0; } },
        setBest(key, v) {
            const old = Kit.best(key), b = Math.max(old, v);
            try { localStorage.setItem(key, b); } catch (e) {}
            // celebrate once per round (a round ends when the score is saved)
            Kit._cel = Kit._cel || new Set();
            if (v > old && old > 0 && !Kit._cel.has(key)) { Kit._cel.add(key);
                const he = document.documentElement.lang === "he";
                Kit.confetti(); Kit.toast(he ? "🏆 שיא חדש!" : "🏆 New best!"); Kit.buzz(30);
                Kit.tune([523, 659, 784, 1047], 0.08, "triangle", 0.06); }
            const el = $("best"); if (el) el.textContent = b.toLocaleString();
            return b;
        },
        // save to the account (leaderboard, profile, daily challenge)
        // scores aren't saved if the game was played by a script (fake key presses / taps)
        scripted: false,
        save(score) {
            if (!Kit._overAt || performance.now() - Kit._overAt > 1500) { Kit._overAt = performance.now(); Kit.buzz(25); }
            setTimeout(() => Kit._cel && Kit._cel.clear(), 0);
            if (Kit.scripted) { if (!Kit._warned) { Kit._warned = true; const n = document.createElement("div"); n.className = "gh-botnote"; n.textContent = document.documentElement.lang === "he" ? "🤖 נראה שהמשחק שוחק על ידי סקריפט, אז התוצאה לא נשמרת." : "🤖 It looks like a script played this game, so the score isn't saved."; n.style.cssText = "position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:9999;background:#2a1b3d;border:1px solid #ff4d8d;color:#fff;padding:10px 16px;border-radius:12px;font:600 14px Inter,sans-serif;max-width:90%;text-align:center"; document.body.appendChild(n); setTimeout(() => n.remove(), 6000); } return; }
            if (window.GameHub) window.GameHub.saveScore(score);
        },
        skin(game, fallback) { return (window.GameHub && window.GameHub.skin && window.GameHub.skin(game)) || fallback; },

        // ---- screens ----
        show(id) { $(id) && $(id).classList.remove("hidden"); },
        hide(id) { $(id) && $(id).classList.add("hidden"); },
        stat(id, v) { const el = $(id); if (el) el.textContent = typeof v === "number" ? v.toLocaleString() : v; },

        // ---- game loop with steady timing ----
        loop(step) {
            let last = 0, id = 0, on = false;
            const tick = (t) => {
                if (!on) return;
                const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
                id = requestAnimationFrame(tick);
                try { step(dt, t); } catch (e) { if (!tick.err) { tick.err = 1; console.error("[game] " + (e && e.stack || e)); } }
            };
            return {
                start() { if (on) return; on = true; last = 0; id = requestAnimationFrame(tick); },
                stop() { on = false; cancelAnimationFrame(id); },
                get running() { return on; }
            };
        },

        // ---- input ----
        keys: new Set(),
        onKeys(map, down, up) {
            addEventListener("keydown", (e) => {
                const a = map[e.code]; if (!a) return;
                e.preventDefault();
                if (!e.repeat || (typeof a === "string" && a.startsWith("+"))) down && down((typeof a === "string" ? a.replace(/^\+/, "") : a), e);
                Kit.keys.add((typeof a === "string" ? a.replace(/^\+/, "") : a));
            });
            addEventListener("keyup", (e) => { const a = map[e.code]; if (!a) return; Kit.keys.delete((typeof a === "string" ? a.replace(/^\+/, "") : a)); up && up((typeof a === "string" ? a.replace(/^\+/, "") : a), e); });
        },
        // on-screen buttons: <button data-k="left">
        touchButtons(down, up) {
            document.querySelectorAll("[data-k]").forEach((b) => {
                const k = b.dataset.k;
                b.addEventListener("pointerdown", (e) => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) {} Kit.keys.add(k); Kit.buzz(8); down && down(k); });
                b.addEventListener("contextmenu", (e) => e.preventDefault());
                const end = () => { Kit.keys.delete(k); up && up(k); };
                b.addEventListener("pointerup", end); b.addEventListener("pointerleave", end); b.addEventListener("pointercancel", end);
            });
        },
        swipe(el, cb, tap) {
            let sx = 0, sy = 0, st = 0;
            el.addEventListener("pointerdown", (e) => { sx = e.clientX; sy = e.clientY; st = Date.now(); });
            el.addEventListener("pointerup", (e) => {
                const dx = e.clientX - sx, dy = e.clientY - sy;
                if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) { tap && tap(e); return; }
                cb(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up"));
            });
        },
        // canvas coords from a pointer event
        point(cv, e) { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * (cv.width / r.width), y: (e.clientY - r.top) * (cv.height / r.height) }; },

        // ---- drawing helpers ----
        rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); },
        text(ctx, s, x, y, size = 16, color = "#eef0ff", align = "center", font = "Inter, Rubik, system-ui, sans-serif", weight = 800) {
            if (window.Kit && window.Kit.tr) s = window.Kit.tr(s);
            ctx.fillStyle = color; ctx.font = `${weight} ${size}px ${font}`; ctx.textAlign = align; ctx.textBaseline = "middle"; ctx.fillText(s, x, y);
        },
        particles() {
            const list = [];
            return {
                burst(x, y, color, n = 14, speed = 3) {
                    n = Math.min(n, 120);
                    for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = Math.random() * speed + 0.5;
                        list.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, decay: 1.2 + Math.random() * 0.9, r: 1.6 + Math.random() * 2.6, color }); }
                    if (list.length > 900) list.splice(0, list.length - 900);
                },
                update(dt) { const drag = Math.pow(0.96, dt * 60);
                    for (const p of list) { p.x += p.vx * dt * 60; p.y += p.vy * dt * 60; p.vx *= drag; p.vy = p.vy * drag + 0.06 * dt * 60; p.life -= dt * p.decay; }
                    for (let i = list.length - 1; i >= 0; i--) if (list[i].life <= 0) list.splice(i, 1); },
                draw(ctx) {
                    ctx.save(); ctx.globalCompositeOperation = "lighter";
                    for (const p of list) { const l = Math.max(0, p.life); ctx.globalAlpha = l * 0.9; ctx.fillStyle = p.color;
                        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (0.4 + l * 0.6), 0, 6.283); ctx.fill(); }
                    ctx.restore(); ctx.globalAlpha = 1;
                },
                get count() { return list.length; }
            };
        },
        // ---- game feel ----
        // shake the game screen: Kit.shake(8)  (strength in pixels)
        shake(power = 6, ms = 260) {
            const el = document.querySelector(".frame") || $("c"); if (!el || Kit._reduced) return;
            power = Math.min(power, 16);
            const t0 = performance.now(); cancelAnimationFrame(Kit._shk);
            const go = (t) => { const k = 1 - (t - t0) / ms;
                if (k <= 0) { el.style.transform = ""; return; }
                el.style.transform = `translate(${(Math.random() * 2 - 1) * power * k}px,${(Math.random() * 2 - 1) * power * k}px)`;
                Kit._shk = requestAnimationFrame(go); };
            Kit._shk = requestAnimationFrame(go);
        },
        // quick coloured flash over the game screen
        flash(color = "#fff", ms = 180, alpha = 0.35) {
            const fr = document.querySelector(".frame"); if (!fr || Kit._reduced) return;
            const d = document.createElement("div");
            d.style.cssText = `position:absolute;inset:0;pointer-events:none;z-index:5;background:${color};opacity:${alpha};transition:opacity ${ms}ms ease-out`;
            fr.appendChild(d); requestAnimationFrame(() => requestAnimationFrame(() => { d.style.opacity = 0; })); setTimeout(() => d.remove(), ms + 60);
        },
        // short buzz on phones that support it
        buzz(ms = 12) { try { if (Kit._touch && navigator.vibrate && !muted) navigator.vibrate(ms); } catch (e) {} },
        // confetti over the game screen
        confetti(n = 90) {
            if (Kit._reduced) return;
            const fr = document.querySelector(".frame"), host = fr || document.body;
            const r = fr ? fr.getBoundingClientRect() : { width: innerWidth, height: innerHeight }, c = document.createElement("canvas");
            c.width = r.width; c.height = r.height; c.style.cssText = `position:${fr ? "absolute" : "fixed"};inset:0;width:100%;height:100%;pointer-events:none;z-index:${fr ? 6 : 60}`;
            host.appendChild(c); const x = c.getContext("2d"), cols = ["#ffc94d", "#2ee6c9", "#ff4d8d", "#7c5cff", "#7dff6a", "#fff"];
            const ps = Array.from({ length: n }, () => ({ x: r.width / 2 + (Math.random() - 0.5) * r.width * 0.3, y: r.height * 0.45, vx: (Math.random() - 0.5) * 12, vy: -Math.random() * 11 - 4,
                w: 5 + Math.random() * 6, h: 3 + Math.random() * 4, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.4, c: cols[(Math.random() * cols.length) | 0] }));
            const t0 = performance.now();
            const go = (t) => { const age = (t - t0) / 1000; x.clearRect(0, 0, c.width, c.height);
                for (const p of ps) { p.x += p.vx; p.y += p.vy; p.vy += 0.32; p.vx *= 0.985; p.a += p.va;
                    x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.globalAlpha = Math.max(0, 1 - age / 2.6); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.a * 2))); x.restore(); }
                if (age < 2.6) requestAnimationFrame(go); else c.remove(); };
            requestAnimationFrame(go);
        },
        // a short message that pops up over the game: Kit.toast("Level 2!")
        toast(msg, color = "#ffc94d") {
            const fr = document.querySelector(".frame") || document.body;
            if (window.Kit && window.Kit.tr) msg = window.Kit.tr(msg);
            const d = document.createElement("div"); d.className = "gh-toast"; d.textContent = msg; d.style.color = color; if (fr === document.body) { d.style.position = "fixed"; d.style.zIndex = 60; }
            fr.appendChild(d); setTimeout(() => d.remove(), 1700);
        },
        rand: (a, b) => a + Math.random() * (b - a),
        randi: (a, b) => Math.floor(a + Math.random() * (b - a + 1)),
        pick: (arr) => arr[Math.floor(Math.random() * arr.length)],
        hit: (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
    };

    // ---- big, sharp game screen ----
    // The main canvas (#c) grows to fill the window, and draws at a higher resolution so it stays crisp.
    // Games keep using their normal sizes (cv.width / cv.height stay the same for them).
    (function bigScreen() {
        const cv = $("c");
        if (!cv || !cv.closest(".frame") || cv.dataset.fixed !== undefined) return;
        const w = cv.width, h = cv.height;
        const fit = () => {
            const wrap = cv.closest(".playwrap");
            let side = 0;
            if (wrap && innerWidth > 760) wrap.querySelectorAll(":scope > .side").forEach((s) => { side += s.getBoundingClientRect().width + 14; });
            const bar = document.querySelector(".gbar"), touch = document.querySelector(".touch");
            const phone = innerWidth < 600;
            const used = (bar ? bar.offsetHeight : 60) + (phone ? 34 : 70) + (touch && getComputedStyle(touch).display !== "none" ? touch.offsetHeight + 10 : 0);
            const availW = Math.min(innerWidth - (phone ? 18 : 56), 1700) - side, availH = Math.max(260, innerHeight - used);
            return Math.max(0.3, Math.min(availW / w, availH / h, 1.9));
        };
        const s0 = fit();
        let k = Math.min(2, (window.devicePixelRatio || 1) * Math.max(1, s0));
        if (w * h * k * k > 3.2e6) k = Math.sqrt(3.2e6 / (w * h));
        k = Math.max(1, k);
        const proto = HTMLCanvasElement.prototype, dw = Object.getOwnPropertyDescriptor(proto, "width"), dh = Object.getOwnPropertyDescriptor(proto, "height");
        dw.set.call(cv, Math.round(w * k)); dh.set.call(cv, Math.round(h * k));
        Object.defineProperty(cv, "width", { get: () => w, set() {} });
        Object.defineProperty(cv, "height", { get: () => h, set() {} });
        const orig = cv.getContext.bind(cv);
        cv.getContext = (type, opts) => { const c = orig(type, opts); if (type === "2d" && c && !c.__big) { c.__big = true; c.setTransform(k, 0, 0, k, 0, 0); } return c; };
        const apply = () => { cv.style.width = Math.round(w * fit()) + "px"; cv.style.height = "auto"; };
        apply();
        addEventListener("resize", apply);
        document.addEventListener("DOMContentLoaded", apply);
    })();

    // mute button in the top bar
    document.addEventListener("DOMContentLoaded", () => {
        const bar = document.querySelector(".gbar .stats");
        if (!bar) return;
        const b = document.createElement("button");
        b.className = "stat mute"; b.title = "Sound on/off"; b.setAttribute("aria-label", "Sound on/off");
        b.textContent = muted ? "🔇" : "🔊";
        b.onclick = () => { b.textContent = Kit.toggleMute() ? "🔇" : "🔊"; };
        bar.appendChild(b);
    });
    // online play with a friend (loads /online.js only when a game asks for it)
    Kit.net = { active: false, mySide: null, replaying: false, myTurn: () => false, send() {}, over() {}, leave() {},
        open() { Kit.net._ready && Kit.net._ready.then(() => Kit.net.open()); } };
    Kit.online = (adapter) => {
        Kit.net._ready = import("/online.js").then((m) => m.init(adapter)).catch((e) => console.warn("[Kit] online unavailable", e));
    };
    window.Kit = Kit;
})();
