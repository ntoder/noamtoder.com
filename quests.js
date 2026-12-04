// quests.js — Game of the Week + Weekly Quests (stored in this browser, reset every Monday)
// hub.js calls track(game) whenever a game is finished. Rewards go to the Hub pet (coins + XP).
import { GAMES, PLAY_ONLY, DEFAULT_PREMIUM } from "./games.js";
import { weekKey } from "./progress.js";
import { NAMES } from "./i18n.js";
const heName = (id) => NAMES[GAMES[id].name] || GAMES[id].name;

const KEY = "gh_quests";
const TAGS = { puzzle: ["puzzle", "פאזל"], arcade: ["arcade", "ארקייד"], sports: ["sports", "ספורט"], brain: ["brain", "חשיבה"], runner: ["runner", "ריצה"] };
export const REWARD = { coins: 60, xp: 40 }, ALL_BONUS = 100;

// small seeded random so everyone gets the same picks each week
function rng(seed) { let h = 2166136261; for (const c of seed) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; }; }
const pool = () => Object.keys(GAMES).filter((id) => !PLAY_ONLY.includes(id) && !DEFAULT_PREMIUM.includes(id) && GAMES[id].path);

export function gameOfWeek(wk = weekKey()) { const ids = pool(), r = rng("gotw" + wk); return ids[Math.floor(r() * ids.length)]; }

export function questsFor(wk = weekKey()) {
    const r = rng("q" + wk), gotw = gameOfWeek(wk), ids = pool();
    const fresh = Object.keys(GAMES).filter((id) => GAMES[id].isNew && id !== gotw);
    const tagKeys = Object.keys(TAGS), tag = tagKeys[Math.floor(r() * tagKeys.length)];
    const newGame = fresh.length ? fresh[Math.floor(r() * fresh.length)] : ids[Math.floor(r() * ids.length)];
    const options = [
        { id: "variety", need: 5, en: "Play 5 different games", he: "שחקו 5 משחקים שונים", e: "🎲" },
        { id: "tag", tag, need: 4, en: `Finish 4 ${TAGS[tag][0]} games`, he: `סיימו 4 משחקי ${TAGS[tag][1]}`, e: "🏷️" },
        { id: "new", game: newGame, need: 1, en: `Try ${GAMES[newGame].name}`, he: `נסו את ${heName(newGame)}`, e: "✨", gameName: GAMES[newGame].name },
        { id: "total", need: 12, en: "Finish 12 games", he: "סיימו 12 משחקים", e: "🔥" },
    ];
    // shuffle and pick two, plus the Game of the Week quest
    for (let i = options.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [options[i], options[j]] = [options[j], options[i]]; }
    return [{ id: "gotw", game: gotw, need: 3, en: `Play ${GAMES[gotw].name} 3 times`, he: `שחקו ${heName(gotw)} 3 פעמים`, e: "⭐", gameName: GAMES[gotw].name }, ...options.slice(0, 2)];
}

function load() {
    let s; try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    const wk = weekKey();
    if (!s || s.wk !== wk) s = { wk, plays: {}, total: 0, claimed: [], done: [], bonus: false };
    return s;
}
function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

function have(q, s) {
    if (q.id === "gotw" || q.id === "new") return s.plays[q.game] || 0;
    if (q.id === "variety") return Object.keys(s.plays).length;
    if (q.id === "total") return s.total;
    if (q.id === "tag") return Object.entries(s.plays).reduce((n, [g, c]) => n + ((GAMES[g] && GAMES[g].tags || []).includes(q.tag) ? c : 0), 0);
    return 0;
}
export function progress() {
    const s = load();
    return questsFor(s.wk).map((q) => ({ ...q, have: Math.min(q.need, have(q, s)), done: have(q, s) >= q.need, claimed: s.claimed.includes(q.id) }));
}
export const allClaimed = () => { const p = progress(); return p.every((q) => q.claimed); };
export const bonusClaimed = () => load().bonus;

const lastTrack = {};
// returns the quests that were completed by this play (for a toast)
export function track(game) {
    if (!game || !GAMES[game]) return [];
    if (Date.now() - (lastTrack[game] || 0) < 15000) return [];
    lastTrack[game] = Date.now();
    const s = load(), before = progress().filter((q) => q.done).map((q) => q.id);
    s.plays[game] = (s.plays[game] || 0) + 1; s.total++; save(s);
    return progress().filter((q) => q.done && !before.includes(q.id));
}

export async function claim(id) {
    const s = load(); if (s.claimed.includes(id)) return false;
    const q = progress().find((x) => x.id === id); if (!q || !q.done) return false;
    s.claimed.push(id); save(s);
    const P = await import("./pet.js"); P.earn(REWARD.coins); P.bonus(REWARD.xp);
    return true;
}
export async function claimBonus() {
    const s = load(); if (s.bonus || !progress().every((q) => q.claimed)) return false;
    s.bonus = true; save(s); const P = await import("./pet.js"); P.earn(ALL_BONUS); return true;
}
// time left this week, for "resets in 3 days"
export function resetsIn() { const d = new Date(), day = d.getDay() || 7, next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + (8 - day)); return next - d; }
