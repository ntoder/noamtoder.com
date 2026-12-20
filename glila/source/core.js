// Finding lines of ksav in a photo, and finding those lines in the Torah.

/* ---------- 1. Photo -> straightened line strips ---------- */

// gray: Uint8Array, w, h. Returns strips sorted longest first.
export function findLines(gray, w, h) {
  const ink = threshold(gray, w, h)
  const comps = components(ink, w, h)
  if (comps.length < 12) return { lines: [], H: 0 }
  // typical letter height: area-weighted median keeps specks from dominating
  const hs = comps.filter(c => c.h >= 5 && c.w >= 3 && c.w < c.h * 6).map(c => c.h).sort((a, b) => a - b)
  if (hs.length < 12) return { lines: [], H: 0 }
  const H0 = hs[Math.floor(hs.length * 0.6)]
  const letters = comps.filter(c => c.h > H0 * 0.35 && c.h < H0 * 3 && c.w < H0 * 9 && c.n > H0 * H0 * 0.06)
  return { lines: chain(letters, H0, w, h), H: H0 }
}

function threshold(g, w, h) {
  const W = w + 1, S = new Float64Array(W * (h + 1))
  for (let y = 0; y < h; y++) {
    let r = 0
    for (let x = 0; x < w; x++) { r += g[y * w + x]; S[(y + 1) * W + x + 1] = S[y * W + x + 1] + r }
  }
  const R = Math.max(12, Math.round(Math.max(w, h) / 70)), out = new Uint8Array(w * h)
  for (let y = 0; y < h; y++) {
    const y0 = Math.max(0, y - R), y1 = Math.min(h, y + R + 1)
    for (let x = 0; x < w; x++) {
      const x0 = Math.max(0, x - R), x1 = Math.min(w, x + R + 1)
      const m = (S[y1 * W + x1] - S[y0 * W + x1] - S[y1 * W + x0] + S[y0 * W + x0]) / ((y1 - y0) * (x1 - x0))
      if (g[y * w + x] < m * 0.8 - 3) out[y * w + x] = 1
    }
  }
  return out
}

function components(b, w, h) {
  const seen = new Uint8Array(w * h), st = new Int32Array(w * h), res = []
  for (let i = 0; i < w * h; i++) {
    if (!b[i] || seen[i]) continue
    let sp = 0, n = 0, x0 = w, x1 = 0, y0 = h, y1 = 0
    st[sp++] = i; seen[i] = 1
    while (sp) {
      const p = st[--sp], x = p % w, y = (p / w) | 0
      n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const X = x + dx, Y = y + dy
        if (X < 0 || Y < 0 || X >= w || Y >= h) continue
        const q = Y * w + X
        if (b[q] && !seen[q]) { seen[q] = 1; st[sp++] = q }
      }
    }
    if (n > 8) res.push({ x0, x1, y0, y1, n, w: x1 - x0 + 1, h: y1 - y0 + 1 })
  }
  return res
}

// Join letters into lines, right to left, following curls and slopes.
function chain(L, H0, w, h) {
  // Local letter height (photos taken at an angle have big and small ends)
  const cell = Math.max(20, H0 * 5), grid = new Map(), key = (x, y) => ((x / cell) | 0) + ',' + ((y / cell) | 0)
  for (const c of L) { c.cx = (c.x0 + c.x1) / 2; c.cy = (c.y0 + c.y1) / 2; const k = key(c.cx, c.cy); (grid.get(k) || grid.set(k, []).get(k)).push(c) }
  const near = (x, y, r) => {
    const o = []
    for (let gy = ((y - r) / cell) | 0; gy <= (y + r) / cell; gy++) for (let gx = ((x - r) / cell) | 0; gx <= (x + r) / cell; gx++) { const a = grid.get(gx + ',' + gy); if (a) for (const c of a) o.push(c) }
    return o
  }
  for (const c of L) {
    const a = near(c.cx, c.cy, H0 * 4).map(d => d.h).sort((p, q) => p - q)
    c.H = a.length > 5 ? Math.max(5, a[Math.floor(a.length * 0.55)]) : H0
  }
  L = L.filter(c => c.h > c.H * 0.4 && c.h < c.H * 2.3)
  // the top of the letter body is steadier than its centre (lamed up, nun sofit down)
  for (const c of L) c.my = c.h > c.H * 1.3 ? null : c.cy
  const body = L.filter(c => c.my !== null)
  const tall = L.filter(c => c.my === null)
  body.sort((a, b) => b.x1 - a.x1)
  const chains = []
  for (const c of body) {
    let best = null, bs = 1e9
    for (const ch of chains) {
      const t = ch.tail, gap = t.x0 - c.x1
      if (gap > c.H * 2.2 || gap < -c.H * 0.9) continue
      const y = predict(ch, c.cx), dy = Math.abs(y - c.my)
      if (dy > c.H * 0.45) continue
      const s = dy + Math.max(0, gap) * 0.15
      if (s < bs) { bs = s; best = ch }
    }
    if (best) { best.items.push(c); if (c.x0 < best.tail.x0) best.tail = c } else chains.push({ items: [c], tail: c })
  }
  const out = []
  for (const ch of chains) {
    const it = ch.items; if (it.length < 5) continue
    const x0 = Math.min(...it.map(c => c.x0)), x1 = Math.max(...it.map(c => c.x1))
    const Hs = it.map(c => c.H).sort((a, b) => a - b), H = Hs[Hs.length >> 1]
    if (x1 - x0 < H * 6) continue
    const f = fit(it.map(c => [c.cx, c.my])); if (!f) continue
    const f1 = fit(it.map(c => [c.cx, c.H]), true)
    out.push({ x0, x1, f, H, fh: f1, n: it.length })
  }
  // a lamed or nun sofit at the edge of a line stretches it
  for (const t of tall) for (const l of out) {
    if (Math.abs(l.f(t.cx) - t.cy) < l.H * 0.9) {
      if (t.x1 > l.x1 && t.x0 - l.x1 < l.H) l.x1 = t.x1
      if (t.x0 < l.x0 && l.x0 - t.x1 < l.H) l.x0 = t.x0
    }
  }
  out.sort((a, b) => (b.x1 - b.x0) / b.H - (a.x1 - a.x0) / a.H)
  return out
}

function predict(ch, x) {
  const it = ch.items, k = Math.min(10, it.length), a = it.slice(-k)
  let my = 0, mx = 0; for (const c of a) { my += c.my; mx += c.cx } my /= k; mx /= k
  if (k < 4) return my
  let sxy = 0, sxx = 0; for (const c of a) { sxy += (c.cx - mx) * (c.my - my); sxx += (c.cx - mx) ** 2 }
  let s = sxx ? sxy / sxx : 0
  s *= k / (k + 3); s = Math.max(-0.5, Math.min(0.5, s))
  return my + s * (x - mx)
}

// quadratic least squares with one pass of outlier removal
function fit(P, linear) {
  const solve = Q => {
    const n = Q.length, deg = linear || n < 9 ? 1 : 2
    const mx = Q.reduce((s, p) => s + p[0], 0) / n, sc = Math.max(1, ...Q.map(p => Math.abs(p[0] - mx)))
    const m = deg + 1, A = Array.from({ length: m }, () => new Float64Array(m + 1))
    for (const [x, y] of Q) { const u = (x - mx) / sc, v = [1, u, u * u]; for (let i = 0; i < m; i++) { for (let j = 0; j < m; j++) A[i][j] += v[i] * v[j]; A[i][m] += v[i] * y } }
    for (let i = 0; i < m; i++) {
      A[i][i] += 1e-6; for (let r = 0; r < m; r++) if (r !== i) { const k = A[r][i] / A[i][i]; for (let j = i; j <= m; j++) A[r][j] -= k * A[i][j] }
    }
    const c = A.map((r, i) => r[m] / r[i])
    return x => { const u = (x - mx) / sc; return c[0] + c[1] * u + (c[2] || 0) * u * u }
  }
  let f = solve(P)
  const e = P.map(p => Math.abs(p[1] - f(p[0]))), t = e.slice().sort((a, b) => a - b)[Math.floor(e.length * 0.7)] * 2 + 1
  const Q = P.filter((_, i) => e[i] <= t)
  return Q.length >= 4 ? solve(Q) : f
}

// Straighten one line into a strip the reader likes (letters about `body` px tall).
export function strip(gray, w, h, l, body = 22) {
  const k = body / l.H, pad = l.H * 0.6, xa = l.x0 - pad, xb = l.x1 + pad
  const W = Math.round((xb - xa) * k), Ht = Math.round(body * 2.15), up = 1.22 // units of H above the middle
  const out = new Uint8ClampedArray(W * Ht * 4)
  for (let X = 0; X < W; X++) {
    const x = xa + X / k, yc = l.f(x), hh = Math.max(l.H * 0.6, Math.min(l.H * 1.6, l.fh ? l.fh(x) : l.H)), kk = hh / body
    for (let Y = 0; Y < Ht; Y++) {
      const y = yc + (Y - up * body) * kk
      // small box average when shrinking, bilinear when enlarging
      const v = kk > 1.5 ? box(gray, w, h, x, y, kk / 2) : bil(gray, w, h, x, y)
      const o = (Y * W + X) * 4; out[o] = out[o + 1] = out[o + 2] = v; out[o + 3] = 255
    }
  }
  return { data: out, w: W, h: Ht }
}
function bil(g, w, h, x, y) {
  x = Math.max(0, Math.min(w - 1.001, x)); y = Math.max(0, Math.min(h - 1.001, y))
  const a = x | 0, b = y | 0, u = x - a, v = y - b, i = b * w + a
  return (g[i] * (1 - u) + g[i + 1] * u) * (1 - v) + (g[i + w] * (1 - u) + g[i + w + 1] * u) * v
}
function box(g, w, h, x, y, r) {
  return (bil(g, w, h, x - r / 2, y - r / 2) + bil(g, w, h, x + r / 2, y - r / 2) + bil(g, w, h, x - r / 2, y + r / 2) + bil(g, w, h, x + r / 2, y + r / 2)) / 4
}

/* ---------- 2. Letters -> place in the Torah ---------- */

const FIN = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' }
export const norm = s => s.replace(/[^א-ת]/g, '').replace(/[ךםןףץ]/g, c => FIN[c])
const K = 4

export class Torah {
  constructor(raw) {
    this.text = []; this.pages = raw.p.map(p => p.split('|').map(t => { this.text.push(t); return t.replace(/ /g, '') })); this.v = raw.v
    this.lines = []; let pos = 0; const parts = []
    this.pages.forEach((p, i) => p.forEach((t, j) => { this.lines.push({ pos, page: i + 1, line: j + 1 }); pos += t.length; parts.push(t) }))
    this.T = norm(parts.join('')); this.N = pos
    this.pageStart = this.pages.map(() => 0); this.lines.forEach(l => { if (l.line === 1) this.pageStart[l.page - 1] = l.pos })
    // index of every 4 letters in a row
    const T = this.T, C = new Uint8Array(T.length); for (let i = 0; i < T.length; i++) C[i] = code(T[i])
    const M = 22 ** K, head = new Int32Array(M + 1), n = T.length - K + 1, cs = new Int32Array(n)
    for (let i = 0; i < n; i++) { let c = 0; for (let k = 0; k < K; k++) c = c * 22 + C[i + k]; cs[i] = c; head[c + 1]++ }
    for (let i = 0; i < M; i++) head[i + 1] += head[i]
    const fill = head.slice(), list = new Int32Array(n)
    for (let i = 0; i < n; i++) list[fill[cs[i]]++] = i
    this.head = head; this.list = list; this.inv = [0]
    this.verses = Object.keys(raw.v).map(k => { const [b, c, v] = k.split(':').map(Number); return { b, c, v, n: raw.v[k][0] } })
  }
  lineAt(pos) { let a = 0, b = this.lines.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (this.lines[m].pos <= pos) a = m; else b = m - 1 } return this.lines[a] }
  // last verse that starts at or before this line
  verseAt(pos) { const ln = this.lineAt(pos), i = this.lines.indexOf(ln); let a = 0, b = this.verses.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (this.verses[m].n <= i) a = m; else b = m - 1 } return this.verses[a] }
  verse(b, c, v) { const x = this.v[b + ':' + c + ':' + v]; if (!x) return null; const l = this.lines[x[0]], w = this.text[x[0]].split(' ')
    const first = w.slice(x[1]); let n = first.join('').length
    // a full line of the sefer, counted from where the pasuk begins
    for (let i = x[0] + 1; n < 28 && i < this.text.length; i++) for (const y of this.text[i].split(' ')) { if (n >= 28) break; first.push(y); n += y.length }
    return { b, c, v, pos: l.pos, exact: l.pos + w.slice(0, x[1]).join('').length, page: l.page, line: l.line, words: first.join(' ') } }

  // Where could this string of letters (with mistakes) be? -> [{pos, s}]
  vote(s) {
    const m = new Map(), B = 8
    for (let j = 0; j + K <= s.length; j++) {
      let c = 0; for (let k = 0; k < K; k++) c = c * 22 + code(s[j + k])
      const a = this.head[c], b = this.head[c + 1], n = b - a
      if (!n || n > 400) continue
      const wt = 1 / (1 + n / 8)
      for (let i = a; i < b; i++) { const q = Math.floor((this.list[i] - j) / B); m.set(q, (m.get(q) || 0) + wt) }
    }
    const r = []
    for (const [q, v] of m) { const t = v + (m.get(q + 1) || 0); if (t > 0.9) r.push({ pos: q * B + B / 2, s: t }) }
    r.sort((a, b) => b.s - a.s)
    const o = []; for (const x of r) { if (o.every(y => Math.abs(y.pos - x.pos) > 40)) o.push(x); if (o.length >= 12) break }
    return o
  }
}
const code = c => { const x = 'אבגדהוזחטיכלמנסעפצקרשת'.indexOf(c); return x < 0 ? 0 : x }

// Fewest letter mistakes when `s` is laid somewhere inside T[from..to)
function mistakes(T, s, from, to) {
  from = Math.max(0, from); to = Math.min(T.length, to); const n = to - from, m = s.length
  let prev = new Uint16Array(n + 1), cur = new Uint16Array(n + 1) // free start
  for (let i = 1; i <= m; i++) {
    cur[0] = i; const c = s.charCodeAt(i - 1)
    for (let j = 1; j <= n; j++) { const d = prev[j - 1] + (T.charCodeAt(from + j - 1) === c ? 0 : 1), u = prev[j] + 1, l = cur[j - 1] + 1; cur[j] = d < u ? (d < l ? d : l) : (u < l ? u : l) }
    const t = prev; prev = cur; cur = t
  }
  let b = m; for (let j = 0; j <= n; j++) if (prev[j] < b) b = prev[j]
  return b
}

// Combine every line read so far. reads: [{s, votes}]
export function decide(torah, reads) {
  const all = []
  reads.forEach((r, i) => r.votes.forEach(v => all.push({ i, pos: v.pos, s: v.s })))
  if (!all.length) return null
  // lines in one photo lie within about two amudim of each other
  const SPAN = 1500, cand = []
  for (const a of all) {
    const best = new Map()
    for (const b of all) if (Math.abs(b.pos - a.pos) < SPAN) { const c = best.get(b.i); if (!c || b.s > c.s) best.set(b.i, b) }
    let s = 0; for (const b of best.values()) s += Math.min(b.s, 12)
    cand.push({ pos: a.pos, s, hits: best })
  }
  cand.sort((a, b) => b.s - a.s)
  const picks = []; for (const c of cand) { if (picks.every(p => Math.abs(p.pos - c.pos) > SPAN * 2)) picks.push(c); if (picks.length >= 3) break }
  let top = picks[0], lead = 99
  const second = picks[1]
  if (second && top.s / second.s < 2.2) {
    // Nearly the same words appear twice in the Torah: count letter mistakes against each place
    for (const p of picks) {
      p.e = 0
      reads.forEach((r, i) => {
        if (!r.votes.length) return
        const h = p.hits.get(i), L = r.s.length
        p.e += h && h.s > 1.5 ? mistakes(torah.T, r.s, h.pos - 25, h.pos + L + 25) : Math.ceil(L * 0.55)
      })
    }
    const o = picks.slice().sort((a, b) => a.e - b.e); top = o[0]; lead = o[1].e - o[0].e
  }
  const other = picks.find(p => p !== top)
  const strong = [...top.hits.values()].filter(b => b.s > 2)
  const ratio = other ? top.s / other.s : 9
  const ps = (strong.length ? strong : [...top.hits.values()]).map(b => b.pos).sort((a, b) => a - b)
  const clear = lead >= 12 || ratio >= 2.2
  return { pos: ps[ps.length >> 1], lo: ps[0], hi: ps[ps.length - 1], s: top.s, ratio, lead, strong: strong.length, hits: top.hits, alt: other ? other.pos : null,
    sure: top.s > 14 && strong.length >= 3 && clear,
    ok: (top.s > 6.5 && strong.length >= 2 && (clear || lead >= 6)) || (top.s > 9 && ratio > 1.8) }
}
