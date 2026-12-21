/* Pure game logic: teams, players, pricing, rules, team rating, season simulation. */
const TEAMS = [
  { id: 'CSK', name: 'Chennai Super Kings', c1: '#f9cd05', c2: '#0b6fc0', ink: '#1a1a1a' },
  { id: 'MI', name: 'Mumbai Indians', c1: '#0a57a8', c2: '#d1ab3e', ink: '#fff' },
  { id: 'RCB', name: 'Royal Challengers Bengaluru', c1: '#d1001f', c2: '#1b1b1b', ink: '#fff' },
  { id: 'KKR', name: 'Kolkata Knight Riders', c1: '#3a225d', c2: '#d4b52c', ink: '#fff' },
  { id: 'SRH', name: 'Sunrisers Hyderabad', c1: '#f7761f', c2: '#222', ink: '#fff' },
  { id: 'DC', name: 'Delhi Capitals', c1: '#1b4fb0', c2: '#ef1c25', ink: '#fff' },
  { id: 'RR', name: 'Rajasthan Royals', c1: '#ea1a85', c2: '#254aa5', ink: '#fff' },
  { id: 'PBKS', name: 'Punjab Kings', c1: '#d71920', c2: '#b9bcc0', ink: '#fff' },
  { id: 'LSG', name: 'Lucknow Super Giants', c1: '#2fb4e8', c2: '#f2c500', ink: '#06202e' },
  { id: 'GT', name: 'Gujarat Titans', c1: '#16295f', c2: '#c8a24a', ink: '#fff' },
  { id: 'DCH', name: 'Deccan Chargers', c1: '#1f4e9c', c2: '#c9c9c9', ink: '#fff' },
  { id: 'PWI', name: 'Pune Warriors India', c1: '#00a0e3', c2: '#13264d', ink: '#fff' },
  { id: 'KTK', name: 'Kochi Tuskers Kerala', c1: '#7a2c8f', c2: '#f39c12', ink: '#fff' },
  { id: 'GL', name: 'Gujarat Lions', c1: '#e8501f', c2: '#f4a900', ink: '#fff' },
  { id: 'RPS', name: 'Rising Pune Supergiant', c1: '#c2185b', c2: '#4a148c', ink: '#fff' },
];
const TEAM_BY_ID = Object.fromEntries(TEAMS.map(t => [t.id, t]));
const ROLE_NAME = { B: 'Batter', W: 'Wicketkeeper', A: 'All-rounder', P: 'Fast Bowler', S: 'Spinner' };
const ROLE_ICON = { B: 'BAT', W: 'WK', A: 'AR', P: 'PACE', S: 'SPIN' };
const SETS = ['Marquee', 'Batters', 'Wicketkeepers', 'All-rounders', 'Fast Bowlers', 'Spinners', 'Uncapped'];
const TRAITS = {
  B: ['Powerplay Basher', 'Anchor', 'Finisher', 'Chase Master', 'Spin Hunter', 'Six Machine'],
  W: ['Keeper-Finisher', 'Power Hitter', 'Top-order Ace', 'Lightning Hands'],
  A: ['Genuine All-rounder', 'Bat-first AR', 'Bowling AR', 'Impact Player', 'Game Changer'],
  P: ['Death Specialist', 'New-ball Swing', 'Yorker King', 'Hit-the-deck', 'Pace Ace'],
  S: ['Mystery Spinner', 'Middle-over Squeeze', 'Wicket-taker', 'Economical', 'Turn Merchant'],
};

function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---- players: the roster is fixed, ratings/base prices/sets are per season (applySeason) ---- */
const PLAYERS = Object.entries(ROSTER).map(([id, [n, role, nat]]) => {
  const p = { id: +id, n, role, nat, os: nat !== 'IN', r: 0, base: 30, last: '', u: false, set: '', real: 0 };
  const h = hash('t' + p.id), tr = TRAITS[role];
  p.traits = [tr[h % tr.length], tr[(h >> 5) % tr.length]].filter((v, k, a) => a.indexOf(v) === k);
  return p;
});
const PMAP = Object.fromEntries(PLAYERS.map(p => [p.id, p]));
const CUR_SEASON = { year: 0, ref: 12000 };
const ROLE_SET = { B: 'Batters', W: 'Wicketkeepers', A: 'All-rounders', P: 'Fast Bowlers', S: 'Spinners' };
function applySeason(year) {
  const S = SEASONS[year]; if (!S || CUR_SEASON.year === year) return;
  PLAYERS.forEach(p => { p.r = 0; p.real = 0; p.last = ''; p.set = ROLE_SET[p.role]; });
  S.pl.forEach(([id, r, base, real, last]) => { const p = PMAP[id]; if (p) { p.r = r; p.base = base; p.real = real; p.last = last; } });
  S.pool.map(id => PMAP[id]).filter(Boolean).sort((a, b) => b.r - a.r).slice(0, 6).forEach(p => p.set = 'Marquee');
  CUR_SEASON.year = year; CUR_SEASON.ref = S.purse;
}

function buildQueue(seed, poolIds) {
  const R = rng(seed), out = [], pool = poolIds.map(id => PMAP[id]).filter(Boolean);
  for (const set of SETS) {
    const list = pool.filter(p => p.set === set).map(p => ({ id: p.id, k: p.r + (R() * 12 - 6) }));
    list.sort((a, b) => b.k - a.k); out.push(...list.map(x => x.id));
  }
  return out;
}

/* ---- money (all values in lakh) ---- */
function fmt(l) {
  if (l >= 100) { const c = l / 100; return '₹' + (Number.isInteger(c) ? c : c.toFixed(2).replace(/0+$/, '').replace(/\.$/, '')) + ' Cr'; }
  return '₹' + l + ' L';
}
/* Real IPL bid increment slabs (source: Sportstar/The Hindu, IPL 2025 auction rules)
   ₹5 L   → up to ₹1 Cr
   ₹10 L  → ₹1 Cr to ₹2 Cr
   ₹20 L  → ₹2 Cr to ₹5 Cr
   ₹25 L  → above ₹5 Cr */
const incr = b => b < 100 ? 5 : b < 200 ? 10 : b < 500 ? 20 : 25;
const nextBid = (c, p) => c && c.bidder ? c.bid + incr(c.bid) : p.base;
function fairValue(p, purse) {
  const sc = purse || 12000, curve = (30 + Math.pow(Math.max(0, (p.r - 60) / 37), 2.2) * 2200) * sc / 12000;
  const v = p.real ? 0.3 * curve + 0.7 * p.real * sc / CUR_SEASON.ref : curve;   // anchor on what he really sold for
  return Math.round(v / 5) * 5;
}

/* ---- team helpers (s = room state) ---- */
function tInfo(s, tid) {
  const t = (s.teams || {})[tid] || {};
  const sq = Object.keys(t.sq || {}).map(Number).filter(i => PMAP[i]);
  const pl = sq.map(i => PMAP[i]);
  const roles = { B: 0, W: 0, A: 0, P: 0, S: 0 }; pl.forEach(p => roles[p.role]++);
  return { t, sq, pl, n: sq.length, os: pl.filter(p => p.os).length, roles, purse: t.purse ?? 0 };
}
function canBid(s, tid, p, amount) {
  const st = s.meta.settings, i = tInfo(s, tid);
  if (!i.t.on) return 'Not in this auction';
  if (i.n >= st.maxSquad) return 'Squad full (' + st.maxSquad + ')';
  if (p.os && i.os >= st.maxOS) return 'Overseas limit reached (' + st.maxOS + ')';
  if (i.purse < amount) return 'Not enough purse';
  const need = Math.max(0, st.minSquad - i.n - 1);
  if (i.purse - amount < need * 20) return 'Must keep ₹20L for each remaining min-squad slot';
  return null;
}
const NEED = { B: [5, 7], W: [2, 3], A: [4, 6], P: [5, 7], S: [3, 4] };

/* AI valuation: how much a bot is willing to pay for a player */
function botMax(s, tid, p) {
  const st = s.meta.settings, i = tInfo(s, tid);
  const noise = 0.5 + (hash(tid + ':' + p.id + ':' + s.meta.seed) % 1000) / 1000 * 0.58;       // per bot / per player
  const aggr = 0.9 + (hash(tid + 'a' + s.meta.seed) % 1000) / 1000 * 0.25;                       // bot personality
  const [lo, hi] = NEED[p.role];
  const have = i.roles[p.role];
  const need = have < lo ? 1 + 0.07 * Math.min(3, lo - have) : have >= hi ? 0.55 : 1;
  const slots = Math.max(1, st.minSquad - i.n);
  const cap = Math.min(i.purse - (slots - 1) * 20, (i.purse / slots) * (p.r >= 88 ? 3.4 : 2.6));
  const v = fairValue(p, st.purse) * noise * aggr * need * (st.botLevel || 1);
  return Math.max(p.base, Math.min(cap, v));
}

/* ---- best XI & team rating ---- */
function bestXI(list) {
  const sorted = [...list].sort((a, b) => b.r - a.r), xi = []; let os = 0;
  for (const p of sorted) { if (xi.length >= 11) break; if (p.os && os >= 4) continue; xi.push(p); if (p.os) os++; }
  const out = () => sorted.filter(p => !xi.includes(p));
  const swap = (cand, canRemove) => {
    const osNow = xi.filter(y => y.os).length;
    const rm = [...xi].sort((a, b) => a.r - b.r).find(x => canRemove(x) && (!cand.os || x.os || osNow < 4));
    if (rm) { xi.splice(xi.indexOf(rm), 1, cand); }
  };
  if (xi.length === 11 && !xi.some(p => p.role === 'W')) { const w = out().find(p => p.role === 'W'); if (w) swap(w, x => x.role !== 'W'); }
  const bowl = () => xi.filter(p => 'PSA'.includes(p.role)).length;
  let guard = 0;
  while (xi.length === 11 && bowl() < 5 && guard++ < 4) { const b = out().find(p => 'PSA'.includes(p.role)); if (!b) break; const before = xi.join(); swap(b, x => !'PSA'.includes(x.role) && x.role !== 'W'); if (xi.join() === before) break; }
  return xi.sort((a, b) => b.r - a.r);
}
function teamScore(list, minSquad) {
  const xi = bestXI(list);
  const avg = xi.reduce((a, p) => a + p.r, 0) / 11;
  const rest = list.filter(p => !xi.includes(p)).sort((a, b) => b.r - a.r).slice(0, 5);
  const depth = rest.length ? rest.reduce((a, p) => a + p.r, 0) / rest.length : 0;
  const wk = xi.some(p => p.role === 'W') ? 2.5 : 0, bw = xi.filter(p => 'PSA'.includes(p.role)).length;
  const bal = wk + (bw >= 5 ? 3 : bw >= 4 ? 1.5 : 0) + (xi.some(p => p.role === 'S') ? 1 : 0) + (xi.some(p => p.role === 'P') ? 1 : 0);
  const pen = Math.max(0, minSquad - list.length) * 2;
  return { score: Math.max(0, avg * 0.85 + depth * 0.08 + bal - pen), xi, avg, depth };
}
function verdict(score) {
  return score >= 80 ? 'Dream Team' : score >= 75 ? 'Title Contenders' : score >= 70 ? 'Playoff Material' : score >= 64 ? 'Mid-table Mix' : 'Rebuilding Year';
}

/* ---- season simulation (deterministic from seed so everyone sees the same season) ---- */
function simulateSeason(teams, seed) {
  const R = rng(seed ^ 0x9e3779b9), ids = teams.map(t => t.id), sc = Object.fromEntries(teams.map(t => [t.id, t.score]));
  const pts = Object.fromEntries(ids.map(i => [i, { id: i, w: 0, l: 0, pts: 0, nrr: 0 }]));
  const play = (a, b) => { const pa = 1 / (1 + Math.exp(-(sc[a] - sc[b]) / 5)); return R() < pa ? a : b; };
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) for (let k = 0; k < 2; k++) {
    const w = play(ids[i], ids[j]), l = w === ids[i] ? ids[j] : ids[i];
    pts[w].w++; pts[w].pts += 2; pts[l].l++; const m = R() * 0.5; pts[w].nrr += m; pts[l].nrr -= m;
  }
  const table = Object.values(pts).sort((a, b) => b.pts - a.pts || b.nrr - a.nrr);
  const po = { q1: null, elim: null, q2: null, final: null, champion: null };
  if (table.length >= 4) {
    const [t1, t2, t3, t4] = table.map(x => x.id);
    const q1w = play(t1, t2), q1l = q1w === t1 ? t2 : t1, elw = play(t3, t4), q2w = play(q1l, elw), fw = play(q1w, q2w);
    po.q1 = [t1, t2, q1w]; po.elim = [t3, t4, elw]; po.q2 = [q1l, elw, q2w]; po.final = [q1w, q2w, fw]; po.champion = fw;
  } else if (table.length >= 2) { const [a, b] = table.map(x => x.id); po.final = [a, b, play(a, b)]; po.champion = po.final[2]; }
  return { table, po };
}
