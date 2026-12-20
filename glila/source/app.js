import { findLines, strip, Torah, decide, norm } from './core.js'
import { parts } from './parts.js'
import R from './readings.json'
import { createWorker } from 'tesseract.js'
import { HDate } from '@hebcal/hdate'
import { getLeyningOnDate } from '@hebcal/leyning'

const $ = id => document.getElementById(id)
const N = window.Native
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} } }
const T = new Torah(window.TORAH)
let opt = { lang: 'en', il: true, n: 245, ...store.get('opt', {}) }
let target = store.get('target', null), at = null, state = 'idle', found = null, shot = null, job = 0, sheet = null

const BOOK = { en: ['', 'Bereishit', 'Shemot', 'Vayikra', 'Bamidbar', 'Devarim'], he: ['', 'בראשית', 'שמות', 'ויקרא', 'במדבר', 'דברים'] }
const S = {
  en: { app: 'Sefer Torah roller', other: 'עברית', set: 'Settings', to: 'Rolling to', change: 'Change', shoot: 'Take a picture', again: 'Take another picture', gallery: 'Use a saved picture', manual: 'I know where it is', pick: 'Where are you rolling to?', pickAt: 'Where is the scroll open now?', up: 'Coming up', par: 'Parsha', yt: 'Fasts & Yom Tov', pas: 'Any pasuk', close: 'Close',
    fast: 'Fast days', yomtov: 'Yom Tov and Chol Hamoed', rc: 'Rosh Chodesh, Chanukah, Purim', sp: 'Special Shabbatot',
    fwd: n => `Roll forward ${n}`, back: n => `Roll back ${n}`, amud: n => n === 1 ? '1 amud' : `${n} amudim`, bit: 'a little', howF: 'Open up the left side, wind onto the right side', howB: 'Open up the right side, wind onto the left side',
    here: 'You’re there', hereHow: 'It’s in this picture, on the marked line', hereAbout: 'It should be in the amud that’s open', atNow: p => `Open now: ${p}`, reading: 'Reading the ksav…', looking: 'Finding the lines…', start: 'Getting the reader ready…',
    none: 'I couldn’t tell where this is', noneHow: 'Hold the camera straight over one amud, close enough that the letters are sharp, with no shadow. Then try again.', maybe: 'Not completely sure. Check the words, or take another picture.',
    err: 'The picture could not be opened', errHow: 'Try taking it again.', rerr: 'The reader could not start', rerrHow: 'Close the app and open it again.', hint: 'Open the sefer, take a picture of any amud, and you’ll see which way to roll.',
    amudLine: (a, l) => `about amud ${a}, line ${l}`, al: ['', 'Rishon', 'Sheni', 'Shlishi', 'Revi’i', 'Chamishi', 'Shishi', 'Shevi’i', 'Shemini'], maf: 'Maftir', begin: 'Beginning', part: n => `Part ${n}`, nextPart: (l, d) => `Next: ${l} · ${d}`,
    israel: 'Readings', il: 'Eretz Yisrael', ch: 'Chutz la’aretz', cols: 'Amudim in your sefer', colsHow: 'Most are 245. This only changes how many amudim it tells you to roll.', about: 'Everything works without internet, and pictures stay on this device. Minhagim differ for some readings; if yours does, use “Any pasuk”.', perek: 'Perek', pasuk: 'Pasuk', sefer: 'Sefer', go: 'Roll to here', goAt: 'It’s open here', today: 'Today', tom: 'Tomorrow', weekday: 'weekday', mincha: 'Mincha', shab: 'Shabbat' },
  he: { app: 'גלילת ספר תורה', other: 'English', set: 'הגדרות', to: 'גוללים אל', change: 'שינוי', shoot: 'צילום הספר', again: 'צילום נוסף', gallery: 'תמונה שמורה', manual: 'אני יודע איפה הוא', pick: 'לאן גוללים?', pickAt: 'איפה הספר פתוח עכשיו?', up: 'בקרוב', par: 'פרשה', yt: 'צומות ומועדים', pas: 'כל פסוק', close: 'סגירה',
    fast: 'צומות', yomtov: 'יום טוב וחול המועד', rc: 'ראש חודש, חנוכה ופורים', sp: 'שבתות מיוחדות',
    fwd: n => `לגלול קדימה ${n}`, back: n => `לגלול אחורה ${n}`, amud: n => n === 1 ? 'עמוד אחד' : n === 2 ? 'שני עמודים' : `${n} עמודים`, bit: 'קצת', howF: 'לפתוח מצד שמאל ולגלול אל צד ימין', howB: 'לפתוח מצד ימין ולגלול אל צד שמאל',
    here: 'הגעת', hereHow: 'המקום נמצא בתמונה, בשורה המסומנת', hereAbout: 'זה אמור להיות בעמוד הפתוח', atNow: p => `פתוח עכשיו: ${p}`, reading: 'קורא את הכתב…', looking: 'מחפש את השורות…', start: 'מכין את הקורא…',
    none: 'לא הצלחתי לזהות את המקום', noneHow: 'כדאי לצלם ישר מעל עמוד אחד, מספיק קרוב כדי שהאותיות יהיו חדות, בלי צל, ולנסות שוב.', maybe: 'לא בטוח לגמרי. כדאי לבדוק את המילים או לצלם שוב.',
    err: 'לא ניתן לפתוח את התמונה', errHow: 'כדאי לצלם שוב.', rerr: 'הקורא לא הצליח להיפתח', rerrHow: 'יש לסגור את האפליקציה ולפתוח אותה שוב.', hint: 'פותחים את הספר, מצלמים עמוד כלשהו, ורואים לאיזה כיוון לגלול.',
    amudLine: (a, l) => `בערך עמוד ${a}, שורה ${l}`, al: ['', 'ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שביעי', 'שמיני'], maf: 'מפטיר', begin: 'התחלה', part: n => `חלק ${n}`, nextPart: (l, d) => `הבא: ${l} · ${d}`,
    israel: 'קריאות', il: 'ארץ ישראל', ch: 'חוץ לארץ', cols: 'מספר העמודים בספר', colsHow: 'ברוב הספרים 245. זה משנה רק את מספר העמודים לגלילה.', about: 'הכול עובד בלי אינטרנט, והתמונות נשארות במכשיר. יש מנהגים שונים בחלק מהקריאות; אם המנהג שלכם שונה, אפשר לבחור ב״כל פסוק״.', perek: 'פרק', pasuk: 'פסוק', sefer: 'ספר', go: 'לגלול לכאן', goAt: 'פתוח כאן', today: 'היום', tom: 'מחר', weekday: 'יום חול', mincha: 'מנחה', shab: 'שבת' },
}
const t = () => S[opt.lang]
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const bare = s => s.normalize('NFD').replace(/[\u0591-\u05c7]/g, '')
const gem = n => { if (n === 15) return 'טו'; if (n === 16) return 'טז'; let s = ''; for (const [v, c] of [[400, 'ת'], [300, 'ש'], [200, 'ר'], [100, 'ק'], [90, 'צ'], [80, 'פ'], [70, 'ע'], [60, 'ס'], [50, 'נ'], [40, 'מ'], [30, 'ל'], [20, 'כ'], [10, 'י'], [9, 'ט'], [8, 'ח'], [7, 'ז'], [6, 'ו'], [5, 'ה'], [4, 'ד'], [3, 'ג'], [2, 'ב'], [1, 'א']]) { if (n === 15 || n === 16) return s + gem(n); while (n >= v) { s += c; n -= v; if (n === 15 || n === 16) return s + gem(n) } } return s }
const ref = ([b, c, v]) => opt.lang === 'he' ? `${BOOK.he[b]} ${gem(c)}, ${gem(v)}` : `${BOOK.en[b]} ${c}:${v}`
const name = x => opt.lang === 'he' ? bare(x.he) : x.en
// Hashem's name is not spelled out on screen
const safe = s => s.replace(/(^|\s)([ובלכמשה]*)יהוה/g, '$1$2ה׳').replace(/אלה(?=[יךכםנ])/g, 'אלק')

/* ---------- places ---------- */
const spot = r => T.verse(...r)
const frac = pos => { const l = T.lineAt(pos), n = T.pages[l.page - 1].length; return l.page - 1 + (l.line - 0.5) / n }
const PAR = R.par.map(p => ({ ...p, pos: spot(p.parts[0].r).exact }))
const parshaAt = pos => PAR.filter(p => p.pos <= pos + 15).pop() || PAR[0]
// last pasuk that has begun by this letter (two can start on one line)
const pasukAt = pos => { let i = T.verses.indexOf(T.verseAt(pos)); while (i > 0 && spot([T.verses[i].b, T.verses[i].c, T.verses[i].v]).exact > pos) i--; return T.verses[i] }
const label = (p, i, ps) => { const M = ps.filter(x => x.main); if (p.k === 'M') return t().maf; if (p.main) return M.filter(x => x.k !== 'M').length > 1 ? t().part(M.indexOf(p) + 1) : t().begin; return t().al[+p.k] || '' }

/* ---------- screen ---------- */
// shrink the line of ksav until it fits on one line
const fitWords = () => document.querySelectorAll('.words').forEach(e => { e.style.fontSize = ''; const i = e.firstChild, room = e.clientWidth - 16; if (i && i.offsetWidth > room) e.style.fontSize = Math.max(12, parseFloat(getComputedStyle(e).fontSize) * room / i.offsetWidth) + 'px' })
addEventListener('resize', fitWords); document.fonts && document.fonts.load('27px Stam', 'א').then(fitWords, () => {})
function render() {
  const L = t(); document.documentElement.lang = opt.lang; document.documentElement.dir = opt.lang === 'he' ? 'rtl' : 'ltr'
  $('title').textContent = L.app; $('lang').textContent = L.other; $('set').textContent = L.set
  // target
  const p = target.parts[target.i], v = spot(p.r), many = target.parts.length > 1
  let chips = ''
  if (many) { const show = target.all ? target.parts : target.parts.filter(x => x.main || x === p || x.k === 'M'); chips = show.length > 1 || !target.all ? `<div class="chips">${show.map(x => { const i = target.parts.indexOf(x); return `<button class="chip" data-part="${i}" aria-pressed="${i === target.i}">${esc(label(x, i, target.parts))}</button>` }).join('')}${show.length < target.parts.length ? `<button class="chip" data-all="1">${opt.lang === 'he' ? 'עליות…' : 'Aliyot…'}</button>` : ''}</div>` : '' }
  $('target').innerHTML = `<div class="trow"><div><div class="tref">${L.to}</div><div class="tname">${esc(name(target))}</div><div class="tref">${name(target) === ref(p.r) ? '' : esc(ref(p.r)) + ' · '}${esc(L.amudLine(Math.max(1, Math.round((v.page - 0.5) * opt.n / 245 + 0.5)), v.line))}</div></div><button class="btn" id="change">${L.change}</button></div><div class="words" lang="he"><span>${esc(safe(v.words))}</span></div>${chips}`
  fitWords()
  // answer
  const A = $('answer'); let h = ''
  if (state === 'work') h = `<div class="ans"><div class="at" id="step">${esc(shot.step)}</div><div class="bar"><i style="width:${shot.prog}%"></i></div></div>`
  else if (state === 'none' || state === 'err' || state === 'rerr') h = `<div class="ans bad"><div class="dir">${L[state]}</div><div class="how">${L[state + 'How']}</div></div>`
  else if (at !== null) {
    const g = gap(v.exact), par = parshaAt(at), vs = pasukAt(at)
    const nowTxt = L.atNow(`${name(par)}, ${ref([vs.b, vs.c, vs.v])}`)
    if (g.here) h = `<div class="ans here"><div class="dir">${L.here}</div><div class="how">${g.mark ? L.hereHow : L.hereAbout}</div><div class="at">${esc(nowTxt)}</div>${next()}</div>`
    else h = `<div class="ans"><div class="dir">${g.d > 0 ? L.fwd(g.txt) : L.back(g.txt)}</div><div class="how">${g.d > 0 ? L.howF : L.howB}</div><div class="at">${esc(nowTxt)}</div>${found && !found.sure ? `<div class="note">${L.maybe}</div>` : ''}</div>`
  } else h = `<div class="ans"><div class="how">${L.hint}</div></div>`
  A.innerHTML = h
  $('scroll').innerHTML = draw(at, v.exact)
  const ph = $('photo'); if (shot && shot.canvas && state !== 'err') { if (ph.firstChild !== shot.canvas) ph.replaceChildren(shot.canvas); paint(v.exact); ph.className = at !== null && gap(v.exact).mark ? 'mark' : 'small' } else ph.replaceChildren()
  $('actions').innerHTML = state === 'work' ? `<button class="btn" id="stop" style="grid-column:1/-1">${opt.lang === 'he' ? 'ביטול' : 'Cancel'}</button>` : `<button class="btn main" id="shoot">${at === null && state === 'idle' ? L.shoot : L.again}</button><button class="btn" id="gal">${L.gallery}</button><button class="btn" id="man">${L.manual}</button>`
}
function gap(pos) {
  const mark = !!markOf(pos)
  const d = (frac(pos) - frac(at)) * opt.n / 245, a = Math.abs(d)
  // same amud, or close enough that it is already open in front of you
  const here = mark || a < 0.35
  const n = Math.round(a); return { d, here, mark, n, txt: n < 1 ? t().bit : t().amud(n) }
}
function next() {
  const M = target.parts.filter(x => x.main), i = M.indexOf(target.parts[target.i]); const nx = i >= 0 && M[i + 1]; if (!nx || nx.k === 'M') return ''
  const a = frac(spot(target.parts[target.i].r).exact), d = (frac(spot(nx.r).exact) - a) * opt.n / 245, n = Math.round(Math.abs(d)), x = n < 1 ? t().bit : t().amud(n)
  return `<button class="btn" data-next="${target.parts.indexOf(nx)}">${esc(t().nextPart(label(nx, 0, target.parts), d > 0 ? t().fwd(x) : t().back(x)))}</button>`
}
// Line in the photo holding this letter
function markOf(pos) {
  if (!found || !found.lines) return null
  let best = null
  for (const l of found.lines) if (pos >= l.a - 3 && pos < l.a + l.len) { if (!best || l.s > best.s) best = l }
  return best
}
function paint(pos) {
  const c = shot.canvas, S = shot.small, m = at !== null && state === 'done' ? markOf(pos) : null, k = S.width / shot.w
  let ox = 0, oy = 0, W = S.width, H = S.height, z = 1
  if (m) { // zoom in on the marked line and its neighbours
    const l = m.l, mid = l.f((l.x0 + l.x1) / 2); W = Math.min(S.width, (l.x1 - l.x0 + l.H * 5) * k); H = Math.min(S.height, Math.max(l.H * 13 * k, W * 0.45))
    ox = Math.max(0, Math.min(S.width - W, ((l.x0 + l.x1) / 2) * k - W / 2)); oy = Math.max(0, Math.min(S.height - H, mid * k - H / 2)); z = Math.max(1, 1000 / W)
  }
  c.width = Math.round(W * z); c.height = Math.round(H * z); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(S, ox, oy, W, H, 0, 0, c.width, c.height); if (!m) return
  const l = m.l, px = X => (X * k - ox) * z, py = Y => (Y * k - oy) * z, pt = (i, d) => { const X = l.x0 - l.H * .4 + (l.x1 - l.x0 + l.H * .8) * i / 20; return [px(X), py(l.f(X) + d * l.H)] }
  x.beginPath(); for (let i = 0; i <= 20; i++) x[i ? 'lineTo' : 'moveTo'](...pt(i, -1.05)); for (let i = 20; i >= 0; i--) x.lineTo(...pt(i, 1)); x.closePath()
  x.fillStyle = 'rgba(40,220,130,.25)'; x.fill(); x.lineWidth = 4; x.strokeStyle = '#0fae62'; x.stroke()
}
// The sefer seen from the reader's side: what has been read is wound on the right.
function draw(a, b) {
  const W = 700, H = 190, pos = a === null ? b : a, q = Math.min(1, Math.max(0, frac(pos) / 245)), g = frac(b) / 245
  const r = x => 16 + 44 * Math.sqrt(x), rr = r(q), lr = r(1 - q), yt = 22, yb = 122, cxR = 590, cxL = 110
  const roll = (cx, R) => `<rect x="${cx - 5}" y="4" width="10" height="136" rx="4" fill="#6b4423"/><rect x="${cx - 13}" y="14" width="26" height="8" rx="3" fill="#8a5a30"/><rect x="${cx - 13}" y="122" width="26" height="8" rx="3" fill="#8a5a30"/><rect x="${cx - R}" y="${yt}" width="${2 * R}" height="${yb - yt}" rx="7" fill="url(#k)"/>`
  let cols = ''; for (let i = 0; i < 3; i++) for (let j = 0; j < 11; j++) cols += `<rect x="${cxL + lr + 26 + i * ((cxR - rr - cxL - lr - 34) / 3)}" y="${yt + 12 + j * 7.4}" width="${(cxR - rr - cxL - lr - 34) / 3 - 18}" height="2.6" fill="#4a4236" opacity="${(j * 7 + i) % 5 ? .75 : .35}"/>`
  const here = a !== null && gap(b).here, d = a === null || here ? 0 : Math.sign(frac(b) - frac(a))
  // points to where the reading is: later in the Torah is to the left
  const arrow = d ? `<g transform="translate(350 72) scale(${-d} 1)"><path d="M-95 -13H35V-38L100 0L35 38V13H-95Z" fill="#0a5c8f" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></g>` : ''
  const X = f => 680 - f * 660; let seg = ''
  const bs = [1, 2, 3, 4, 5].map(k => frac(T.verse(k, 1, 1).pos) / 245).concat(1)
  for (let k = 0; k < 5; k++) { const x2 = X(bs[k]), x1 = X(bs[k + 1]); seg += `<rect x="${x1 + 1.5}" y="152" width="${x2 - x1 - 3}" height="9" rx="2" fill="#c3c9d3"/><text x="${(x1 + x2) / 2}" y="184" text-anchor="middle" font-size="16" fill="#5a5e69">${BOOK[opt.lang][k + 1]}</text>` }
  const pin = (f, c, big) => `<circle cx="${X(f)}" cy="156.5" r="${big ? 11 : 8}" fill="${c}" stroke="#fff" stroke-width="3"/>`
  const lab = opt.lang === 'he' ? 'תרשים הספר' : 'Where the sefer is open and where you are rolling to'
  return `<svg viewBox="0 0 ${W} ${H}" direction="ltr" role="img" aria-label="${lab}"><defs><linearGradient id="k"><stop offset="0" stop-color="#cdb88a"/><stop offset=".4" stop-color="#f3e6c8"/><stop offset="1" stop-color="#bfa878"/></linearGradient></defs><rect x="${cxL}" y="${yt + 3}" width="${cxR - cxL}" height="${yb - yt - 6}" fill="#f3e6c8"/>${cols}${roll(cxL, lr)}${roll(cxR, rr)}${arrow}${seg}${a !== null && !here ? `<rect x="${Math.min(X(q), X(g))}" y="154" width="${Math.abs(X(q) - X(g))}" height="5" fill="#0a5c8f"/>` : ''}${a !== null ? pin(q, '#3a1230') : ''}${pin(g, here ? '#17694a' : '#0a5c8f', 1)}</svg>`
}

/* ---------- reading a picture ---------- */
let worker = null
const base = new URL('./', location.href).href
function reader() {
  return worker ||= createWorker('heb', 1, { workerPath: base + 'ocr/worker.min.js', corePath: base + 'ocr', langPath: base + 'ocr', workerBlobURL: false, gzip: false, cacheMethod: 'none', errorHandler: () => {} })
    .then(async w => { await w.setParameters({ tessedit_pageseg_mode: '13' }); return w }).catch(e => { worker = null; throw e })
}
const tick = () => new Promise(r => setTimeout(r, 0))
async function read(src) {
  const me = ++job, L = t(); shot = { step: L.looking, prog: 4, canvas: null }; found = null; at = null; state = 'work'; render()
  const alive = () => me === job
  const step = (s, p) => { if (!alive()) return; shot.step = s; shot.prog = p; const e = $('step'); if (e) { e.textContent = s; e.parentNode.querySelector('i').style.width = p + '%' } }
  let img
  try { img = new Image(); img.src = src; await img.decode() } catch { if (alive()) { state = 'err'; render() } return }
  if (!alive()) return
  const k = Math.min(2.2, 2700 / Math.max(img.naturalWidth, img.naturalHeight)), cw = Math.round(img.naturalWidth * k), ch = Math.round(img.naturalHeight * k)
  const full = document.createElement('canvas'); full.width = cw; full.height = ch; const fx = full.getContext('2d', { willReadFrequently: true }); fx.imageSmoothingQuality = 'high'; fx.drawImage(img, 0, 0, cw, ch)
  const ks = Math.min(1, 1400 / Math.max(cw, ch)), mini = c => { const s = document.createElement('canvas'); s.width = Math.round(c.width * ks); s.height = Math.round(c.height * ks); s.getContext('2d').drawImage(c, 0, 0, s.width, s.height); return s }
  const setShot = c => { shot.small = mini(c); shot.canvas = document.createElement('canvas'); shot.canvas.width = shot.small.width; shot.canvas.height = shot.small.height; shot.w = c.width }
  setShot(full); render(); await tick()
  let w; try { step(L.start, 8); w = await reader() } catch (e) { console.log('reader', e); if (alive()) { state = 'rerr'; render() } return }
  const goal = spot(target.parts[target.i].r).exact
  const all = []
  // right way up first, then the other ways a phone can be held
  for (const turn of [0, 2, 1, 3]) {
    if (!alive()) return
    const c = turn ? spin(full, turn) : full, d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height).data, g = new Uint8Array(c.width * c.height)
    for (let i = 0, j = 0; i < g.length; i++, j += 4) g[i] = (d[j] * 77 + d[j + 1] * 150 + d[j + 2] * 29) >> 8
    await tick()
    const { lines } = findLines(g, c.width, c.height), reads = []; let dec = null
    const max = turn ? 10 : 30
    const one = async i => {
      const l = lines[i], s = strip(g, c.width, c.height, l), sc = document.createElement('canvas'); sc.width = s.w; sc.height = s.h; sc.getContext('2d').putImageData(new ImageData(s.data, s.w, s.h), 0, 0)
      const txt = norm((await w.recognize(sc)).data.text); reads.push({ s: txt, votes: T.vote(txt), l })
    }
    let i = 0
    for (; i < lines.length && i < max; i++) {
      step(L.reading, 10 + Math.min(80, i * 8)); await one(i); if (!alive()) return
      dec = decide(T, reads); if (dec && dec.sure) { i++; break }
    }
    all.push(dec)
    if (dec && dec.ok) {
      // If the place could be in this picture, read the remaining lines to point at it
      const near = Math.abs(goal - dec.pos) < 3600
      if (near) {
        const todo = new Set(lines.slice(i).filter(l => l.x1 - l.x0 > l.H * 8)), mid = l => { const x = (l.x0 + l.x1) / 2; return [x, l.f(x)] }
        for (let n = 0; n < 28 && todo.size; n++) {
          const hs = lineHits(reads, decide(T, reads)); if (!hs.length || hs.some(x => goal >= x.a - 3 && goal < x.a + x.len)) break
          // step from the closest line already read towards the target
          const r0 = hs.slice().sort((p, q) => Math.abs(p.a - goal) - Math.abs(q.a - goal))[0], [x0, y0] = mid(r0.l), dl = (goal - r0.a - r0.len / 2) / 30, ty = y0 + Math.sign(dl) * Math.max(1, Math.abs(dl)) * r0.l.H * 2
          const inCol = [...todo].filter(l => l.x0 < r0.l.x1 && l.x1 > r0.l.x0 && Math.sign(mid(l)[1] - y0) === Math.sign(dl))
          let pick
          if (inCol.length) pick = inCol.sort((a, b) => Math.abs(mid(a)[1] - ty) - Math.abs(mid(b)[1] - ty))[0]
          else { // past the top or bottom of this amud: the next one is to the left, the one before to the right
            const side = [...todo].filter(l => dl > 0 ? l.x1 < r0.l.x0 + r0.l.H : l.x0 > r0.l.x1 - r0.l.H); if (!side.length) break
            pick = side.sort((a, b) => Math.abs(mid(a)[0] - x0) / 6 + (dl > 0 ? mid(a)[1] : -mid(a)[1]) - Math.abs(mid(b)[0] - x0) / 6 - (dl > 0 ? mid(b)[1] : -mid(b)[1]))[0]
          }
          todo.delete(pick); step(L.reading, 60 + 35 * n / 28); await one(lines.indexOf(pick)); if (!alive()) return
        }
      }
      dec = decide(T, reads)
      if (turn) setShot(c)
      found = { sure: dec.sure, lines: lineHits(reads, dec) }; at = middle(found.lines, dec); state = 'done'; if (opt.debug || window.DEBUG) window.LAST = { dec, at, reads: reads.length, turn }
      if (N && N.buzz) N.buzz(); render(); $('answer').scrollIntoView({ block: 'nearest' }); return
    }
  }
  if (alive()) { state = 'none'; render() }
}
function lineHits(reads, dec) {
  const o = []; if (!dec) return o
  dec.hits.forEach((h, i) => { if (h.s > 1.6) { const r = reads[i], a = T.T.slice(Math.max(0, h.pos - 20), h.pos + 30); let best = h.pos; // line up the first letters exactly
    let bs = -1; for (let d = -14; d <= 14; d++) { let s = 0; for (let k = 0; k < r.s.length; k++) if (T.T[h.pos + d + k] === r.s[k]) s++; if (s > bs) { bs = s; best = h.pos + d } }
    o.push({ a: best, len: r.s.length, s: h.s, l: r.l }) } })
  return o
}
// Centre of what is open: the amud with the most lines in the picture
function middle(ls, dec) {
  if (ls.length < 3) return dec.pos
  const p = ls.map(l => l.a + l.len / 2).sort((a, b) => a - b); return Math.round(p[p.length >> 1])
}
function spin(c, n) { const o = document.createElement('canvas'); const s = n % 2; o.width = s ? c.height : c.width; o.height = s ? c.width : c.height; const x = o.getContext('2d', { willReadFrequently: true }); x.translate(o.width / 2, o.height / 2); x.rotate(n * Math.PI / 2); x.drawImage(c, -c.width / 2, -c.height / 2); return o }

/* ---------- choosing a place ---------- */
function upcoming() {
  const L = t(), out = [], now = new Date(), seen = new Set()
  for (let i = 0; i < 16 && out.length < 9; i++) {
    const g = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i), d = new HDate(g)
    for (const x of getLeyningOnDate(d, opt.il, true)) {
      const ps = parts(x.fullkriyah || x.weekday || {}); if (!ps.length) continue
      const wk = !x.fullkriyah, key = x.name.en + wk; if (wk && seen.has(x.name.en + false)) continue; if (seen.has(key)) continue; seen.add(key)
      const last = out[out.length - 1]; if (last && last.i === i && JSON.stringify(last.parts.map(p => p.r)) === JSON.stringify(ps.map(p => p.r))) continue
      const day = i === 0 ? L.today : i === 1 ? L.tom : g.toLocaleDateString(opt.lang === 'he' ? 'he-IL' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).replace('Saturday', 'Shabbat')
      out.push({ i, en: x.name.en, he: bare(x.name.he), parts: ps, sub: day + (wk ? ' · ' + (x.name.en.includes('Mincha') ? L.mincha : L.weekday) : '') })
    }
  }
  return out
}
let listed = []
const item = (x, sub, last) => { listed.push(x); return `<button class="item${last ? ' last' : ''}" data-pick="${listed.length - 1}"><span><b>${esc(name(x))}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span><em>${esc(ref(x.parts[0].r))}</em></button>` }
function openSheet(mode, tab) { const fresh = !sheet; sheet = { mode, tab: tab || (mode === 'at' ? 'par' : 'up'), pas: sheet?.pas || [1, 1, 1] }; if (fresh) history.pushState({ s: 1 }, ''); drawSheet() }
function drawSheet() {
  const el = $('sheet'), L = t(); if (!sheet) { el.hidden = true; return }
  el.hidden = false; listed = []; let body = '', tabs = ''
  if (sheet.mode === 'set') body = `<label class="f">${L.israel}<select id="oil"><option value="1" ${opt.il ? 'selected' : ''}>${L.il}</option><option value="0" ${opt.il ? '' : 'selected'}>${L.ch}</option></select></label><label class="f">${L.cols}<small>${L.colsHow}</small><input id="on" type="number" inputmode="numeric" min="100" max="400" value="${opt.n}"></label><p>${L.about}</p>`
  else {
    const tb = sheet.mode === 'at' ? ['par', 'yt', 'pas'] : ['up', 'par', 'yt', 'pas']
    tabs = `<div class="tabs" role="tablist">${tb.map(k => `<button role="tab" data-tab="${k}" aria-selected="${k === sheet.tab}">${L[k]}</button>`).join('')}</div>`
    const list = a => a.map((x, i) => item(x, x.sub, i === a.length - 1)).join('')
    // The sefer may be open at any part of a reading, so list each part by itself
    const split = a => sheet.mode !== 'at' ? a : a.flatMap(x => { const M = x.parts.filter(p => p.main); return M.length < 2 ? [x] : M.map(p => ({ ...x, parts: [p], sub: label(p, 0, x.parts) })) })
    if (sheet.tab === 'up') body = '<h3></h3>' + list(upcoming())
    if (sheet.tab === 'par') for (let b = 1; b <= 5; b++) body += `<h3>${BOOK[opt.lang][b]}</h3><div class="grid">${R.par.filter(p => p.parts[0].r[0] === b).map(p => item(p)).join('')}</div>`
    if (sheet.tab === 'yt') { const g = opt.il ? R.il : R.ch; for (const [k, h] of [['fast', L.fast], ['rc', L.rc], ['yt', L.yomtov], ['sp', L.sp]]) body += `<h3>${h}</h3>` + list(split(g[k])) }
    if (sheet.tab === 'pas') {
      const [b, c, v] = sheet.pas, cs = [...new Set(T.verses.filter(x => x.b === b).map(x => x.c))], vs = T.verses.filter(x => x.b === b && x.c === c).map(x => x.v), o = (a, s, f) => a.map(x => `<option value="${x}" ${x === s ? 'selected' : ''}>${f(x)}</option>`).join(''), num = x => opt.lang === 'he' ? gem(x) : x
      body = `<div class="pas"><label>${L.sefer}<select data-pas="0">${o([1, 2, 3, 4, 5], b, x => BOOK[opt.lang][x])}</select></label><label>${L.perek}<select data-pas="1">${o(cs, c, num)}</select></label><label>${L.pasuk}<select data-pas="2">${o(vs, v, num)}</select></label></div><div class="words" lang="he"><span>${esc(safe(spot([b, c, v]).words))}</span></div><button class="btn main" id="pgo" style="width:100%;margin-top:14px">${sheet.mode === 'at' ? L.goAt : L.go}</button>`
    }
  }
  const same = el.dataset.k === sheet.mode + sheet.tab, y = same ? el.querySelector('.sbody')?.scrollTop : 0; el.dataset.k = sheet.mode + sheet.tab
  el.innerHTML = `<div class="shead"><h2>${sheet.mode === 'set' ? L.set : sheet.mode === 'at' ? L.pickAt : L.pick}</h2><button class="plain" id="sclose">${L.close}</button></div>${tabs}<div class="sbody">${body}</div>`; el.querySelector('.sbody').scrollTop = y || 0; fitWords()
}
const closeSheet = () => { if (sheet) history.back() }
addEventListener('popstate', () => { if (sheet) { sheet = null; drawSheet(); render() } })
function choose(x) {
  if (sheet.mode === 'at') { job++; found = { sure: true, lines: null }; shot = null; at = spot(x.parts[0].r).exact; state = 'done' }
  else { target = { en: x.en, he: x.he, parts: x.parts, i: 0 }; store.set('target', { ...target, day: new Date().toDateString() }); if (state === 'none' || state === 'err') state = 'idle' }
  render(); closeSheet()
}

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset
  if (b.id === 'lang') { opt.lang = opt.lang === 'he' ? 'en' : 'he'; store.set('opt', opt); render() }
  else if (b.id === 'set') openSheet('set')
  else if (b.id === 'change') openSheet('to')
  else if (b.id === 'man') openSheet('at')
  else if (b.id === 'sclose') closeSheet()
  else if (b.id === 'stop') { job++; shot = null; state = 'idle'; render() }
  else if (b.id === 'shoot') N ? N.camera() : ($('file').setAttribute('capture', 'environment'), $('file').click())
  else if (b.id === 'gal') N ? N.gallery() : ($('file').removeAttribute('capture'), $('file').click())
  else if (b.id === 'pgo') { const r = sheet.pas, p = parshaAt(spot(r).exact); choose({ en: `${BOOK.en[r[0]]} ${r[1]}:${r[2]}`, he: `${BOOK.he[r[0]]} ${gem(r[1])}, ${gem(r[2])}`, parts: [{ k: '1', r, main: true }] }) }
  else if (d.tab) openSheet(sheet.mode, d.tab)
  else if (d.pick) choose(listed[+d.pick])
  else if (d.part) { target.i = +d.part; store.set('target', { ...target, day: new Date().toDateString() }); render() }
  else if (d.all) { target.all = true; render() }
  else if (d.next) { const p = spot(target.parts[target.i].r).exact; target.i = +d.next; store.set('target', { ...target, day: new Date().toDateString() }); if (!markOf(spot(target.parts[target.i].r).exact)) { at = p; found = { sure: true, lines: null }; shot = null } render() }
})
document.addEventListener('change', e => {
  const x = e.target
  if (x.id === 'file' && x.files[0]) { read(URL.createObjectURL(x.files[0])); x.value = '' }
  else if (x.id === 'oil') { opt.il = x.value === '1'; store.set('opt', opt) }
  else if (x.id === 'on') { const n = Math.round(+x.value); if (n >= 100 && n <= 400) { opt.n = n; store.set('opt', opt) } else x.value = opt.n }
  else if (x.dataset.pas) { const i = +x.dataset.pas, p = sheet.pas.slice(); p[i] = +x.value; if (i === 0) p[1] = 1; if (i < 2) p[2] = 1; sheet.pas = p; drawSheet() }
})
// called by the Android side
window.onPhoto = () => read(base + 'photo.jpg?' + Date.now())
window.onBack = () => { if (sheet) { closeSheet(); return true } return false }

// Start on today's or the next reading, unless one was already chosen today
if (!target || target.day !== new Date().toDateString()) { const u = upcoming()[0] || R.par[0]; target = { en: u.en, he: u.he, parts: u.parts, i: 0 } }
render()
if (N) N.ready()
setTimeout(() => reader().catch(() => {}), 300)
