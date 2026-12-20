// Turn an aliyah list into places to roll to. main = a separate stretch of Torah (needs rolling).
const B = { Genesis: 1, Exodus: 2, Leviticus: 3, Numbers: 4, Deuteronomy: 5 }
const num = s => { const [c, v] = s.split(':').map(Number); return c * 1000 + v }
export function parts(fk) {
  const out = []; let cur = null
  for (const k of ['1', '2', '3', '4', '5', '6', '7', '8', 'M']) {
    const a = fk[k]; if (!a || !B[a.k]) continue
    const [c, v] = a.b.split(':').map(Number), b = num(a.b), e = num(a.e)
    // same stretch: starts inside it, right after it, or at the top of the next perek
    const joined = cur && cur.k === a.k && b >= cur.b && (b <= cur.e + 1 || (v === 1 && Math.floor(b / 1000) === Math.floor(cur.e / 1000) + 1 && a.join !== false && !fk.gap))
    if (joined) { if (e > cur.e) cur.e = e } else cur = { k: a.k, b, e }
    out.push({ k, r: [B[a.k], c, v], main: !joined })
  }
  return out
}
