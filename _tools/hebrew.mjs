// Builds the Hebrew copies of the site under /he/ so search engines can index them.
// Run from the repo root after changing any game page:  node _tools/hebrew.mjs
// Needs jsdom (npm i jsdom). It reuses the site's own translation engine from i18n.js.
import fs from "fs";
import path from "path";
import { createRequire } from "module";
const { JSDOM } = createRequire(import.meta.url)("jsdom"); // set NODE_PATH if jsdom is installed elsewhere

const ROOT = process.cwd(), SITE = "https://noamtoder.com";
const tmp = fs.mkdtempSync("/tmp/he-");
fs.writeFileSync(path.join(tmp, "i18n.mjs"), fs.readFileSync("i18n.js", "utf8") + "\nexport { translateTree as __tt, tr as __tr, norm as __norm, TEXT as __TEXT, PATTERNS as __P };\n");
fs.copyFileSync("i18n-games.js", path.join(tmp, "i18n-games.js"));
const I = await import(path.join(tmp, "i18n.mjs"));
const G = await import(path.join(tmp, "i18n-games.js"));
Object.assign(I.__TEXT, G.TEXT); I.__P.push(...G.PATTERNS);
const { GAMES } = await import(path.join(ROOT, "games.js"));
const tr = (s) => I.__tr(I.__norm(s || ""));

// pages that get a Hebrew copy: home, about, and every game
const pages = [{ url: "/", file: "index.html", home: true }, { url: "/about", file: "about.html" }];
for (const k in GAMES) { const p = GAMES[k].path; if (p && fs.existsSync(p.slice(1) + ".html")) pages.push({ url: p, file: p.slice(1) + ".html", desc: GAMES[k].desc, game: true }); }
const HE_URLS = new Set(pages.map((p) => p.url));
const heUrl = (u) => (u === "/" ? "/he/" : "/he" + u);
const HOME_DESC = "יותר מ-400 משחקי דפדפן בחינם שנועם בנה: שחמט, סודוקו, נחש, כדורגל, משחקי מילים ועוד, ולכל משחק מדריך מלא. בלי הורדות, עובד גם בטלפון, והשיאים נשמרים בחשבון חינמי.";
const FIXED = {
    "/": { title: "המשחקים של נועם · יותר מ-400 משחקי דפדפן בחינם עם מדריכים", desc: HOME_DESC },
    "/about": { desc: "מי עומד מאחורי המשחקים של נועם, איך המשחקים נבנים, איך אנחנו שומרים על האתר בטוח לילדים ואיך יוצרים קשר." },
};
const alt = (u) => `<link rel="alternate" hreflang="en" href="${SITE}${u}"><link rel="alternate" hreflang="he" href="${SITE}${heUrl(u)}"><link rel="alternate" hreflang="x-default" href="${SITE}${u}">`;
const MARK = /<!--hreflang-->.*?<!--\/hreflang-->\n?/s;

let made = 0, untitled = [];
for (const pg of pages) {
    let src = fs.readFileSync(pg.file, "utf8");
    // 1) English page: point to its Hebrew twin
    const tags = `<!--hreflang--><link rel="canonical" href="${SITE}${pg.url}">${alt(pg.url)}<!--/hreflang-->\n`;
    const en = MARK.test(src) ? src.replace(MARK, tags) : src.replace(/(<title>[\s\S]*?<\/title>\n?)/, `$1    ${tags}`);
    if (en !== src) fs.writeFileSync(pg.file, en);
    src = en.replace(MARK, "");

    // 2) Hebrew copy
    const dom = new JSDOM(src);
    const doc = dom.window.document;
    globalThis.document = doc; globalThis.NodeFilter = dom.window.NodeFilter;
    const html = doc.documentElement;
    html.lang = "he"; html.classList.add("he"); if (!pg.game) html.dir = "rtl";
    I.__tt(doc);
    const t = doc.querySelector("title");
    if (t) { const o = FIXED[pg.url]?.title || tr(t.textContent); if (o) t.textContent = o; else { const name = tr(GAMES[Object.keys(GAMES).find((k) => GAMES[k].path === pg.url)]?.name || ""); if (name) t.textContent = `${name} · המשחקים של נועם`; else untitled.push(pg.url); } }
    const md = doc.querySelector('meta[name="description"]');
    if (md) { const o = FIXED[pg.url]?.desc || tr(md.getAttribute("content")) || (pg.desc && tr(pg.desc)); if (o) md.setAttribute("content", o); }
    // internal links to pages that have a Hebrew copy
    doc.querySelectorAll("a[href^='/']").forEach((a) => { const h = a.getAttribute("href"), m = h.match(/^([^?#]*)(.*)$/); if (HE_URLS.has(m[1])) a.setAttribute("href", heUrl(m[1]) + m[2]); });
    const head = doc.head;
    head.insertAdjacentHTML("afterbegin", `<script>try{localStorage.setItem("gh_lang","he")}catch(e){}</script>`);
    const title = doc.querySelector("title");
    (title || head.lastChild).insertAdjacentHTML("afterend", `<link rel="canonical" href="${SITE}${heUrl(pg.url)}">${alt(pg.url)}`);
    const out = pg.home ? "he/index.html" : "he" + pg.url + ".html";
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, dom.serialize());
    made++;
}

// 3) sitemap: add the Hebrew addresses
let sm = fs.readFileSync("sitemap.xml", "utf8").replace(/\s*<url><loc>https:\/\/noamtoder\.com\/he\/[^<]*<\/loc>.*?<\/url>/g, "");
const today = new Date().toISOString().slice(0, 10);
const add = pages.map((p) => `  <url><loc>${SITE}${heUrl(p.url)}</loc><lastmod>${today}</lastmod></url>`).join("\n");
sm = sm.replace("</urlset>", add + "\n</urlset>");
fs.writeFileSync("sitemap.xml", sm);
console.log(`Hebrew pages: ${made}` + (untitled.length ? ` · no Hebrew title for: ${untitled.join(", ")}` : ""));
