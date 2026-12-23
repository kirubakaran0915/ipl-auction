/* IPL Auction Arena — UI, networking and host-side auction loop. */
(() => {
'use strict';
const $ = (q, e = document) => e.querySelector(q);
const $$ = (q, e = document) => [...e.querySelectorAll(q)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = { get(k, d) { try { const v = localStorage.getItem('ipl_' + k); return v == null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem('ipl_' + k, JSON.stringify(v)); } catch {} } };
const setHTML = (el, h) => { if (el && el._h !== h) { el._h = h; el.innerHTML = h; } };
const rand = (a, b) => a + Math.random() * (b - a);

/* ============================================================ STORES */
let store = null, state = null;
const now = () => Date.now();
let me = { uid: LS.get('uid', null), name: LS.get('name', '') };
if (!me.uid) { me.uid = 'u' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); LS.set('uid', me.uid); }

const getPath = (o, p) => p.split('/').reduce((a, k) => a == null ? undefined : a[k], o);
function setPath(o, p, v) {
  const ks = p.split('/'); let a = o;
  for (let i = 0; i < ks.length - 1; i++) { if (a[ks[i]] == null || typeof a[ks[i]] !== 'object') a[ks[i]] = {}; a = a[ks[i]]; }
  const k = ks[ks.length - 1];
  if (v === null || v === undefined) delete a[k]; else a[k] = JSON.parse(JSON.stringify(v));
}
class LocalStore {
  constructor(init) { this.s = init; this.cbs = []; }
  on(cb) { this.cbs.push(cb); this._emit(); }
  _emit() { if (this._q) return; this._q = 1; setTimeout(() => { this._q = 0; this.cbs.forEach(f => f(this.s)); }, 0); }
  update(m) { for (const k in m) setPath(this.s, k, m[k]); this._emit(); return Promise.resolve(); }
  tx(path, fn) {
    const cur = getPath(this.s, path), r = fn(cur == null ? null : JSON.parse(JSON.stringify(cur)));
    if (r === undefined) return Promise.resolve({ ok: false });
    setPath(this.s, path, r); this._emit(); return Promise.resolve({ ok: true, val: r });
  }
  off() { this.cbs = []; }
}
/* Rooms live in localStorage and sync between tabs/windows of the same browser via the "storage" event. */
const ROOM_KEY = c => 'ipl_room_' + c;
class LsStore extends LocalStore {
  constructor(code) {
    super(null); this.k = ROOM_KEY(code); this.s = this._load();
    this.h = e => { if (e.key === this.k) { this.s = this._load(); this._emit(); } };
    addEventListener('storage', this.h);
  }
  _load() { try { return JSON.parse(localStorage.getItem(this.k)); } catch { return null; } }
  _save() { try { localStorage.setItem(this.k, JSON.stringify(this.s)); } catch (e) { console.warn('save failed', e); } }
  update(m) { const l = this._load(); if (!l) return Promise.resolve(); this.s = l; const r = super.update(m); this._save(); return r; }
  tx(path, fn) { const l = this._load(); if (!l) return Promise.resolve({ ok: false }); this.s = l; const r = super.tx(path, fn); this._save(); return r; }
  off() { removeEventListener('storage', this.h); this.cbs = []; }
}
const roomExists = code => { try { return !!JSON.parse(localStorage.getItem(ROOM_KEY(code)))?.meta; } catch { return false; } };
function cleanOldRooms() {   // drop rooms untouched for 24h
  try { for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (k && k.startsWith('ipl_room_')) { const r = JSON.parse(localStorage.getItem(k)); if (!r || !r.meta || Date.now() - (r.meta.beat || 0) > 864e5) localStorage.removeItem(k); } } } catch {}
}

/* ============================================================ SMALL UTILS */
const orderOf = s => Array.isArray(s.order) ? s.order : Object.values(s.order || {});
const isHost = () => state && state.meta.host === me.uid;
const myTeam = s => { s = s || state; if (!s) return null; const t = TEAMS.find(t => (s.teams || {})[t.id]?.owner === me.uid); return t ? t.id : null; };
const fresh = (s, uid, ms = 20000) => { const m = (s.members || {})[uid]; return !!m && now() - (m.seen || 0) < ms; };
const botControlled = (s, ts) => ts.bot || (ts.owner && s.meta.status === 'live' && !fresh(s, ts.owner, 25000));
const logKey = () => now() + '_' + Math.random().toString(36).slice(2, 6);
const badge = (id, sz = '') => { const t = TEAM_BY_ID[id]; return t ? `<span class="tb ${sz}" style="--c1:${t.c1};--c2:${t.c2};--ink:${t.ink}">${t.id}</span>` : ''; };
function toast(msg, type = '') { const d = document.createElement('div'); d.className = 'toast ' + type; d.innerHTML = msg; $('#toasts').appendChild(d); setTimeout(() => d.classList.add('out'), 3200); setTimeout(() => d.remove(), 3700); }
function openModal(html) { $('#modalBody').innerHTML = html; $('#modal').hidden = false; }
const closeModal = () => { $('#modal').hidden = true; };
function show(name) { document.body.dataset.screen = name; $$('.screen').forEach(s => s.classList.toggle('active', s.id === 'screen-' + name)); window.scrollTo(0, 0); }

/* ---- sound ---- */
let AC = null, muted = LS.get('mute', false);
function tone(f, d = .12, type = 'sine', v = .07, delay = 0) {
  if (muted) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + delay;
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d);
  } catch {}
}
const sfx = {
  bid: () => tone(620, .07, 'triangle'),
  mine: () => { tone(880, .09, 'triangle'); tone(1175, .12, 'triangle', .07, .08); },
  sold: () => { tone(196, .3, 'square', .09); tone(147, .5, 'square', .09, .2); },
  unsold: () => tone(140, .45, 'sawtooth', .05),
  tick: () => {
    // Sharp beep: short high-pitched burst with a quick fade
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const t = AC.currentTime;
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = 'square'; o.frequency.value = 1200;
      g.gain.setValueAtTime(0.18, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      o.connect(g).connect(AC.destination);
      o.start(t); o.stop(t + 0.13);
    } catch {}
  },
  next: () => { tone(523, .1); tone(784, .16, 'sine', .07, .1); },
  star: () => { tone(988, .1); tone(1319, .1, 'sine', .07, .1); tone(1568, .16, 'sine', .07, .2); },
};

/* ---- confetti ---- */
const fx = $('#fx'), fctx = fx.getContext('2d'); let parts = [], fxOn = false;
function resizeFx() { fx.width = innerWidth; fx.height = innerHeight; }
addEventListener('resize', resizeFx); resizeFx();
function confetti(colors = ['#ffd166', '#ef476f', '#06d6a0', '#118ab2', '#fff'], n = 160) {
  for (let i = 0; i < n; i++) parts.push({ x: innerWidth / 2 + rand(-120, 120), y: innerHeight * .35, vx: rand(-9, 9), vy: rand(-14, -3), g: .35, s: rand(5, 11), c: colors[i % colors.length], r: rand(0, 6), vr: rand(-.3, .3), life: rand(90, 170) });
  if (!fxOn) { fxOn = true; requestAnimationFrame(stepFx); }
}
function stepFx() {
  fctx.clearRect(0, 0, fx.width, fx.height);
  parts = parts.filter(p => p.life-- > 0 && p.y < fx.height + 30);
  for (const p of parts) { p.vy += p.g; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += p.vr; fctx.save(); fctx.translate(p.x, p.y); fctx.rotate(p.r); fctx.globalAlpha = Math.min(1, p.life / 40); fctx.fillStyle = p.c; fctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .6); fctx.restore(); }
  if (parts.length) requestAnimationFrame(stepFx); else { fxOn = false; fctx.clearRect(0, 0, fx.width, fx.height); }
}
function floatEmoji(e, who) {
  const d = document.createElement('div'); d.className = 'floater'; d.style.left = rand(10, 85) + '%';
  d.innerHTML = `<span>${esc(e)}</span><small>${esc(who || '')}</small>`; $('#floaters').appendChild(d); setTimeout(() => d.remove(), 2600);
}

/* ============================================================ ROOM LIFECYCLE */
function newRoom(code, solo) {
  const mode = ui.mode || 'mega', year = ui.year || (mode === 'mini' ? MINI_YEARS[0] : MEGA_YEARS[0]), purse = seasonPurse(year);
  const teams = {}; TEAMS.forEach(t => teams[t.id] = teamPlays(t.id, year) ? { on: false, purse } : { on: false, off: true, absent: true, purse: 0 });
  return {
    meta: { code, host: me.uid, beat: now(), status: 'lobby', solo: !!solo, mode, year, seed: Math.floor(Math.random() * 2 ** 31), created: now(),
      settings: { purse, timer: 15, minSquad: (SEASONS[year] || {}).minSquad || 15, maxSquad: 25, maxOS: 8, botLevel: 1, autofill: true } },
    members: { [me.uid]: { name: me.name, seen: now() } }, teams,
  };
}
function readName() {
  const n = $('#nameInput').value.trim().slice(0, 16);
  if (!n) { toast('Enter your name first', 'warn'); $('#nameInput').focus(); return null; }
  me.name = n; LS.set('name', n); return n;
}
const genCode = () => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let c = ''; for (let i = 0; i < 5; i++) c += a[Math.floor(Math.random() * a.length)]; return c; };

async function startSolo() {
  if (!readName()) return;
  enterRoom(new LocalStore(newRoom('SOLO', true)), 'SOLO');
}
function createRoom() {
  if (!readName()) return;
  let code, tries = 0;
  do { code = genCode(); } while (roomExists(code) && ++tries < 20);
  try { localStorage.setItem(ROOM_KEY(code), JSON.stringify(newRoom(code))); } catch (e) { return toast('Could not create room: ' + esc(e.message), 'bad'); }
  enterRoom(new LsStore(code), code);
}
function joinRoom(code) {
  if (!readName()) return;
  code = (code || $('#codeInput').value).trim().toUpperCase();
  if (code.length < 4) return toast('Enter the room code', 'warn');
  if (!roomExists(code)) return toast('Room ' + esc(code) + ' not found in this browser', 'bad');
  const st = new LsStore(code);
  st.update({ ['members/' + me.uid]: { name: me.name, seen: now() } });
  enterRoom(st, code);
}
let timers = [];
function enterRoom(st, code) {
  leaveCleanup(); store = st; state = null; resetUi();
  LS.set('last', { code, solo: code === 'SOLO' });
  store.on(onState);
  timers = [setInterval(hostTick, 250), setInterval(uiTick, 100), setInterval(heartbeat, 4000)];
  heartbeat();
}
function leaveCleanup() { timers.forEach(clearInterval); timers = []; if (store) store.off(); store = null; }
async function leaveRoom() {
  if (store && state) {
    const s = state, upd = {};
    upd['members/' + me.uid] = null;
    if (s.meta.status === 'lobby') { const t = myTeam(s); if (t) upd[`teams/${t}/owner`] = null; }
    try { await store.update(upd); } catch {}
  }
  leaveCleanup(); state = null; LS.set('last', null); show('home'); refreshHome();
}
function heartbeat() {
  if (!store || !state) return;
  const upd = { ['members/' + me.uid + '/seen']: now(), ['members/' + me.uid + '/name']: me.name };
  if (isHost()) upd['meta/beat'] = now();
  store.update(upd);
  // host failover
  if (!isHost() && !state.meta.solo && now() - (state.meta.beat || 0) > 14000) {
    const alive = Object.keys(state.members || {}).filter(u => fresh(state, u, 14000)).sort();
    if (alive[0] === me.uid) store.tx('meta/host', h => h === state.meta.host ? me.uid : undefined).then(r => { if (r.ok) { store.update({ 'meta/beat': now() }); toast('You are now the host'); } });
  }
}

/* ============================================================ STATE ROUTER */
const ui = { tab: 'activity', pid: null, n: 0, st: null, feed: [], auto: 0, autoAt: 0, tickSec: -1, joinedAt: 0, reactSeen: {}, status: null, watch: new Set(LS.get('watch', [])), resultsFor: null };
function resetUi() { Object.assign(ui, { pid: null, n: 0, st: null, feed: [], auto: 0, autoAt: 0, tickSec: -1, joinedAt: now(), reactSeen: {}, status: null, resultsFor: null, _actSeeded: false, chatSeen: null, _histSaved: false, _lastHistId: null }); actCount = 0; }

function onState(s) {
  if (!s || !s.meta) { if (state) { toast('Room closed', 'warn'); leaveCleanup(); state = null; show('home'); } return; }
  if (s.meta.year) applySeason(s.meta.year);
  const first = !state; state = s;
  const auctionEnded = s.meta.status === 'done' && (first || ui.status !== s.meta.status);
  if (first || ui.status !== s.meta.status) {
    ui.status = s.meta.status;
    show(s.meta.status === 'lobby' ? 'lobby' : s.meta.status === 'live' ? 'auction' : 'results');
    if (s.meta.status === 'live') { ui.pid = null; ui.feed = []; ui._actSeeded = false; ui._histSaved = false; ui._lastHistId = null; actCount = 0; const af = $('#activityFeed'); if (af) af.innerHTML = ''; liveTrade.myTeam = null; ltReset(); }
    if (s.meta.status === 'done') { ui.resultsFor = null; }
    // show/hide mid-auction trade button
    const abt = $('#btnAuctionTrade'); if (abt) abt.style.display = s.meta.status === 'done' && ui._lastHistId ? '' : 'none';
  }
  if (!first) {} else (s.react ? Object.entries(s.react) : []).forEach(([u, r]) => ui.reactSeen[u] = r.t);
  if (s.meta.status === 'lobby') renderLobby(s);
  else if (s.meta.status === 'live') renderAuction(s);
  else renderResults(s);
  if (auctionEnded && ui._lastHistId) openTradeScreen(ui._lastHistId);
  processReactions(s);
}

/* ============================================================ PICK FLOW: format → season → retentions */
const modeLabel = m => m === 'mini' ? 'Mini' : 'Mega';
function openModeFlow(flow) {
  ui.flow = flow;
  const nm = $('#nameInput').value.trim() || me.name || 'there';
  $('#pickWho').textContent = `Hi ${nm} — pick the auction format for your ${flow === 'create' ? 'online room' : 'solo game'}.`;
  show('mode');
}
function renderYears() {
  const mini = ui.mode === 'mini';
  $('#yearsTitle').textContent = mini ? 'Mini auctions' : 'Mega auctions';
  $('#yearsHint').textContent = mini
    ? 'These seasons were held as mini auctions. Teams keep most of their squad — released players go under the hammer with a smaller purse.'
    : 'These seasons were held as mega auctions. Each franchise kept only its retained stars — everyone else entered the pool.';
  setHTML($('#yearsBody'), (mini ? MINI_YEARS : MEGA_YEARS).map(y =>
    `<button class="ycard" data-act="pickyear" data-year="${y}">${y}<small>${mini ? 'Mini auction' : 'Mega auction'}</small></button>`).join(''));
}
function retentionsHtml(res, filterTid) {
  const teams = TEAMS.filter(t => res.lists[t.id] && (!filterTid || t.id === filterTid));
  if (!teams.length) return '<div class="empty" style="padding:24px 0;text-align:center">No retained players for this team.</div>';
  return teams.map(t => {
    const list = res.lists[t.id] || [];
    const spent = list.reduce((a, x) => a + x.price, 0);
    const rows = list.map(x => {
      const p = PMAP[x.id];
      return p ? `<div class="rp"><span><i class="ra">${ROLE_ICON[p.role]}</i> ${esc(p.n)}</span><b>${fmt(x.price)}</b></div>` : '';
    }).join('');
    return `<div class="retcard" style="--c1:${t.c1};--c2:${t.c2}">
      <div class="rthead">${badge(t.id)}<div><b>${t.name}</b><small>${list.length} retained · ${fmt(spent)}</small></div></div>
      ${rows || '<div class="empty">No retentions</div>'}
    </div>`;
  }).join('');
}

function renderRetFilterRow(res, filterTid) {
  const activeTids = TEAMS.filter(t => res.lists[t.id] && (res.lists[t.id] || []).length > 0);
  const pills = [`<button class="ret-filter-pill${!filterTid ? ' active' : ''}" data-act="filterRetTeam" data-tid="">All teams</button>`]
    .concat(activeTids.map(t =>
      `<button class="ret-filter-pill${filterTid === t.id ? ' active' : ''}" data-act="filterRetTeam" data-tid="${t.id}" style="--c1:${t.c1};--c2:${t.c2}">${badge(t.id)} <span>${esc(t.name)}</span></button>`
    )).join('');
  setHTML($('#retFilterRow'), pills);
}

function applyRetFilter(res, filterTid) {
  const grid = $('#retentionBody');
  if (!grid) return;
  grid.classList.toggle('single', !!filterTid);
  setHTML(grid, retentionsHtml(res, filterTid));
}

function renderRetentionScreen() {
  if (ui.retFilter === undefined) ui.retFilter = '';
  const res = resolveRetentions(ui.mode, ui.year);
  $('#retTitle').textContent = `${modeLabel(ui.mode)} Auction ${ui.year}`;
  $('#retSummary').innerHTML = `<b>${res.excl.size}</b> players retained across the franchises · <b>${res.pool.length}</b> players go under the hammer` + (res.missing.length ? ` · not in this game's pool: ${res.missing.map(esc).join(', ')}` : '');
  renderRetFilterRow(res, ui.retFilter);
  applyRetFilter(res, ui.retFilter);
  const pool = res.pool.map(id => PMAP[id]).sort((x, y) => y.r - x.r);
  $('#poolTitle').textContent = `Players in the auction (${pool.length})`;
  setHTML($('#poolBody'), pool.map(p => `<div class="rp"><span><i class="ra">${ROLE_ICON[p.role]}</i> ${esc(p.n)}${p.os ? ' <small>' + p.nat + '</small>' : ''}</span><b>${p.r} · ${fmt(p.base)}</b></div>`).join(''));
  $('#btnGoLobby').textContent = ui.flow === 'create' ? 'Create room with this auction →' : 'Start solo auction vs AI →';
}

function showRetentions() {
  const s = state; if (!s) return;
  const res = resolveRetentions(s.meta.mode, s.meta.year);
  openModal(`<h2>${modeLabel(s.meta.mode)} Auction ${s.meta.year} — retentions</h2><div class="hint" style="margin-bottom:10px">${res.excl.size} players retained · ${res.pool.length} in the auction pool</div><div class="ret-grid inmodal">${retentionsHtml(res)}</div>`);
}

/* ============================================================ LOBBY */
function renderLobby(s) {
  const st = s.meta.settings, host = isHost(), mine = myTeam(s);
  $('#lobbyCode').textContent = s.meta.solo ? 'SOLO' : s.meta.code;
  $('#lobbyMode').textContent = `${modeLabel(s.meta.mode || 'mega')} Auction ${s.meta.year || ''}`;
  const cards = TEAMS.filter(t => !(s.teams[t.id] || {}).absent).map(t => {
    const ts = s.teams[t.id] || {}, owner = ts.owner && (s.members || {})[ts.owner];
    let cls = 'open', status = 'Click to claim', btns = '';
    if (ts.owner === me.uid) { cls = 'mine'; status = 'You'; }
    else if (ts.owner) { cls = 'taken'; status = esc(owner ? owner.name : 'Player'); }
    else if (ts.bot) { cls = 'bot'; status = 'AI franchise'; if (host) btns = `<button class="mini-btn" data-act="botoff" data-t="${t.id}">Remove</button>`; }
    else if (ts.off) { cls = 'off'; status = 'Sitting out'; if (host) btns = `<button class="mini-btn" data-act="teamon" data-t="${t.id}">Enable</button>`; }
    else if (host) btns = `<button class="mini-btn" data-act="addbot" data-t="${t.id}">+ AI</button><button class="mini-btn" data-act="teamoff" data-t="${t.id}">Skip</button>`;
    return `<div class="tcard ${cls}" style="--c1:${t.c1};--c2:${t.c2};--ink:${t.ink}" ${cls === 'open' ? `data-act="claim" data-t="${t.id}"` : ''}>
      <div class="tcb">${t.id}</div><div class="tcn">${t.name}</div><div class="tcs">${status}</div><div class="tcbtn">${btns}</div></div>`;
  }).join('');
  setHTML($('#lobbyTeams'), cards);
  setHTML($('#lobbyHostBar'), host ? `<button class="btn sm" data-act="fillbots">Fill open slots with AI</button><button class="btn sm" data-act="clearbots">Clear AI</button>` : `<div class="hint">Waiting for the host to start…</div>`);

  const dis = host ? '' : 'disabled';
  const opt = (arr, cur) => (arr.some(v => +v[0] === +cur) ? arr : [...arr, [cur, '₹' + (cur / 100) + ' Cr']].sort((a, b) => a[0] - b[0])).map(v => `<option value="${v[0]}" ${+v[0] === +cur ? 'selected' : ''}>${v[1]}</option>`).join('');
  setHTML($('#lobbySettings'), `
    <label>Purse<select ${dis} data-set="purse" data-num="1">${opt([[2000, '₹20 Cr'], [3000, '₹30 Cr'], [4000, '₹40 Cr'], [6000, '₹60 Cr'], [8000, '₹80 Cr'], [9000, '₹90 Cr'], [10000, '₹100 Cr'], [12000, '₹120 Cr'], [15000, '₹150 Cr'], [20000, '₹200 Cr']], st.purse)}</select></label>
    <label>Bid timer<select ${dis} data-set="timer" data-num="1">${opt([[10, '10 s'], [15, '15 s'], [20, '20 s'], [30, '30 s']], st.timer)}</select></label>
    <label>Min squad<select ${dis} data-set="minSquad" data-num="1">${opt([[11, '11'], [15, '15'], [18, '18']], st.minSquad)}</select></label>
    <label>Max squad<select ${dis} data-set="maxSquad" data-num="1">${opt([[18, '18'], [20, '20'], [25, '25']], st.maxSquad)}</select></label>
    <label>Max overseas<select ${dis} data-set="maxOS" data-num="1">${opt([[4, '4'], [6, '6'], [8, '8'], [10, '10']], st.maxOS)}</select></label>
    <label>AI aggression<select ${dis} data-set="botLevel" data-num="1">${opt([[0.85, 'Chill'], [1, 'Normal'], [1.2, 'Savage']], st.botLevel)}</select></label>
    <label class="chk"><input type="checkbox" ${dis} data-set="autofill" ${st.autofill ? 'checked' : ''}> Auto-fill empty slots with AI at start</label>`);

  const mem = Object.entries(s.members || {}).map(([u, m]) => {
    const t = TEAMS.find(t => (s.teams[t.id] || {}).owner === u);
    return `<div class="mem"><i class="dot ${fresh(s, u) ? 'on' : ''}"></i>${esc(m.name)}${u === s.meta.host ? ' <small>host</small>' : ''}${u === me.uid ? ' <em>(you)</em>' : ''}<span>${t ? badge(t.id) : '<small>spectator</small>'}</span></div>`;
  }).join('');
  setHTML($('#lobbyMembers'), mem);
  renderChat(s, $('#chatLobby'));

  const active = TEAMS.filter(t => { const x = s.teams[t.id] || {}; return x.owner || x.bot || (st.autofill && !x.off); }).length;
  const btn = $('#btnStart'); btn.hidden = !host; btn.disabled = active < 2;
  $('#startHint').textContent = host ? (active < 2 ? 'Need at least 2 franchises in the auction.' : `${active} franchises will take part. ${mine ? '' : 'Tip: claim a team first, or you will spectate!'}`) : '';
}

/* ============================================================ HOST ACTIONS */
function claimTeam(tid) {
  const prev = myTeam();
  store.tx('teams/' + tid, t => { if (!t || t.owner || t.bot || t.absent) return; t.owner = me.uid; t.off = null; return t; }).then(r => {
    if (!r.ok) return toast('Team already taken', 'warn');
    if (prev) store.update({ [`teams/${prev}/owner`]: null });
  });
}
function startGame() {
  const s = state, st = s.meta.settings, upd = {};
  const act = TEAMS.filter(t => { const x = s.teams[t.id] || {}; return x.owner || x.bot || (st.autofill && !x.off); });
  if (act.length < 2) return toast('Need at least 2 franchises', 'warn');
  const ret = resolveRetentions(s.meta.mode, s.meta.year);
  upd.idx = 0; upd.round = 1; upd.cur = null; upd.unsold = null; upd.sold = null; upd.log = null;
  upd.order = buildQueue(s.meta.seed, ret.pool);
  upd['meta/status'] = 'live'; upd['meta/startedAt'] = now();
  upd['log/' + logKey()] = { t: now(), k: 'sys', m: `${ret.excl.size} players retained · ${ret.pool.length} in the auction pool (${modeLabel(s.meta.mode)} Auction ${s.meta.year})` };
  TEAMS.forEach(t => {
    const x = s.teams[t.id] || {}, on = act.includes(t);
    upd[`teams/${t.id}/on`] = on; upd[`teams/${t.id}/sq`] = null; upd[`teams/${t.id}/purse`] = st.purse;
    if (on && !x.owner && !x.bot) upd[`teams/${t.id}/bot`] = true;
    let spend = 0;
    (ret.lists[t.id] || []).forEach(r => {
      upd[`teams/${t.id}/sq/${r.id}`] = r.price; upd[`sold/${r.id}`] = { team: t.id, price: r.price, ret: true };
      spend += r.price;
    });
    upd[`teams/${t.id}/purse`] = st.purse - (ret.deduct ? spend : 0);
  });
  store.update(upd);
}

/* ---- the auction loop (runs on the host only) ---- */
let busy = false; const botSched = {};
async function hostTick() {
  const s = state; if (!store || !s || busy || !isHost() || s.meta.status !== 'live') return;
  busy = true;
  try {
    const c = s.cur;
    if (!c) { advanceTo(s, 0, false); return; }
    if (c.state === 'bidding') {
      if (now() >= c.endsAt) await resolveCur(s); else botsAct(s);
    } else if ((c.state === 'sold' || c.state === 'unsold') && now() >= c.until) advance(s);
  } finally { busy = false; }
}
function mkCur(s, pid) {
  const p = PMAP[pid], t = now(), st = s.meta.settings;
  const eligible = TEAMS.some(tm => (s.teams[tm.id] || {}).on && !canBid(s, tm.id, p, p.base));
  if (!eligible) return { pid, bid: p.base, n: 0, state: 'unsold', until: t + 900, openAt: t, endsAt: t, note: 'No eligible bidder' };
  return { pid, bid: p.base, bidder: null, n: 0, state: 'bidding', openAt: t + 3500, endsAt: t + 3500 + st.timer * 1000 };
}
function advanceTo(s, idx, markPrev) {
  const order = orderOf(s), upd = { idx };
  const cur = mkCur(s, order[idx]); upd.cur = cur;
  if (cur.note) upd[`unsold/${cur.pid}`] = true;
  store.update(upd);
}
function advance(s) {
  let idx = (s.idx || 0) + 1, order = orderOf(s); const upd = {};
  const full = TEAMS.filter(t => (s.teams[t.id] || {}).on).every(t => tInfo(s, t.id).n >= s.meta.settings.maxSquad);
  if (idx >= order.length || full) {
    const un = Object.keys(s.unsold || {}).map(Number);
    if ((s.round || 1) === 1 && un.length && !full) {
      order = un.sort((a, b) => PMAP[b].r - PMAP[a].r); idx = 0;
      Object.assign(upd, { order, round: 2, unsold: null }); upd[`log/${logKey()}`] = { t: now(), k: 'sys', m: `Accelerated round — ${un.length} unsold players return!` };
    } else { upd['meta/status'] = 'done'; store.update(upd); return; }
  }
  const s2 = Object.assign({}, s, { order }); const cur = mkCur(s2, order[idx]);
  upd.idx = idx; upd.cur = cur; if (cur.note) upd[`unsold/${cur.pid}`] = true;
  store.update(upd);
}
async function resolveCur(s) {
  const r = await store.tx('cur', c => {
    if (!c || c.state !== 'bidding' || now() < c.endsAt) return;
    c.state = c.bidder ? 'sold' : 'unsold'; c.until = now() + (c.bidder ? 4200 : 2400); return c;
  });
  if (!r.ok) return;
  const c = r.val, p = PMAP[c.pid], upd = {};
  if (c.bidder) {
    const ts = (state.teams || {})[c.bidder] || {};
    upd[`teams/${c.bidder}/purse`] = (ts.purse ?? 0) - c.bid; upd[`teams/${c.bidder}/sq/${c.pid}`] = c.bid;
    upd[`sold/${c.pid}`] = { team: c.bidder, price: c.bid };
    upd[`log/${logKey()}`] = { t: now(), k: 'sold', m: `${p.n}|${c.bidder}|${c.bid}` };
  } else { upd[`unsold/${c.pid}`] = true; upd[`log/${logKey()}`] = { t: now(), k: 'unsold', m: p.n }; }
  store.update(upd);
}
async function placeBid(tid, amount) {
  const s = state, c = s.cur, p = PMAP[c.pid], fullTimer = s.meta.settings.timer * 1000;
  const r = await store.tx('cur', cc => {
    if (!cc || cc.state !== 'bidding' || cc.pid !== p.id) return;
    const t = now(); if (t < cc.openAt || t >= cc.endsAt || cc.bidder === tid) return;
    if (amount < nextBid(cc, p)) return;
    cc.bid = amount; cc.bidder = tid; cc.n = (cc.n || 0) + 1; cc.endsAt = t + fullTimer; return cc;
  });
  return r.ok;
}
function botsAct(s) {
  const c = s.cur, t = now(); if (t < c.openAt) return;
  const p = PMAP[c.pid], key = c.pid + ':' + (c.n || 0);
  for (const tm of TEAMS) {
    const ts = (s.teams || {})[tm.id]; if (!ts || !ts.on || !botControlled(s, ts) || c.bidder === tm.id) continue;
    let sc = botSched[tm.id];
    if (!sc || sc.key !== key) sc = botSched[tm.id] = { key, at: t + (c.n ? rand(350, 1700) : rand(600, 3000)) };
    if (t < sc.at || sc.done) continue; sc.done = true;
    const req = nextBid(c, p), max = botMax(s, tm.id, p);
    if (req > max || canBid(s, tm.id, p, req)) continue;
    let amt = req; const step = incr(req);
    if (c.bidder && max - req >= step * 4 && Math.random() < Math.min(0.5, 0.15 + (max - req) / step / 40)) amt = Math.min(max, req + step * (1 + Math.floor(Math.random() * Math.min(6, (max - req) / step / 3 + 1))));
    if (canBid(s, tm.id, p, amt)) amt = req;
    placeBid(tm.id, amt); break;           // one bot acts per tick keeps it human-paced
  }
}

/* ============================================================ AUCTION RENDER */
function barsFor(p) {
  const h = hash('b' + p.id), j = k => ((h >> k) & 15) - 7, cl = v => Math.max(6, Math.min(99, Math.round(v)));
  const bowler = p.role === 'P' || p.role === 'S';
  const bat = bowler ? cl(p.r - 48 + j(0)) : p.role === 'A' ? cl(p.r - 5 + j(0)) : cl(p.r + Math.min(3, j(0)));
  const bowl = bowler ? cl(p.r + Math.min(3, j(4))) : p.role === 'A' ? cl(p.r - 8 + j(4)) : cl(10 + ((h >> 8) & 7));
  return [['Batting', bat], ['Bowling', bowl], ['Fielding', cl(72 + j(8) * 2 + (p.r - 75) / 3)], ['Form', cl(p.r - 6 + j(12) * 2)]];
}
const ROLE_TAG_CLASS = { B: 'bat', W: 'wk', A: 'ar', P: 'bowl', S: 'bowl' };
function fillPlayer(p) {
  const tm = TEAM_BY_ID[p.last];
  $('#pName').textContent = p.n;
  $('#pTags').innerHTML =
    `<span class="tag ${ROLE_TAG_CLASS[p.role]}">${ROLE_NAME[p.role]}</span>` +
    `<span class="tag ${p.os ? 'os' : 'ind'}">${p.os ? p.nat + ' · Overseas' : 'India'}</span>` +
    (p.u ? '<span class="tag unc">Uncapped</span>' : '') +
    (tm ? `<span class="tag last">Last: ${tm.id}</span>` : '');
  $('#pBase').textContent = fmt(p.base);
  $('#setPill').textContent = (SETS.indexOf(p.set) + 1) + '. ' + p.set;
  // progress bar
  const order = state ? orderOf(state) : [];
  const idx = state ? (state.idx || 0) : 0;
  const pct = order.length ? Math.round((idx / order.length) * 100) : 0;
  const fill = $('#auctionProgressFill'); if (fill) fill.style.width = pct + '%';
}
function renderAuction(s) {
  const c = s.cur, st = s.meta.settings, order = orderOf(s), mt = myTeam(s);
  // keep liveTrade in sync with the user's actual team
  if (mt && !liveTrade.myTeam) liveTrade.myTeam = mt;
  $('#roomCode').textContent = s.meta.solo ? 'SOLO' : s.meta.code;
  $('#progress').textContent = `Player ${Math.min((s.idx || 0) + 1, order.length)} of ${order.length}${s.round === 2 ? ' · Accelerated' : ''}`;
  renderSquadTab(s); renderUpNext(s); renderTradeTab(s); renderChat(s, $('#chatAuction')); renderHostCtl(s);
  // seed activity feed from log if first render
  if (!ui._actSeeded && s.log) {
    ui._actSeeded = true;
    const lines = Object.values(s.log).sort((a,b) => a.t - b.t);
    lines.forEach(e => {
      if (e.k === 'sold') { const [n, t2, pr] = e.m.split('|'); addActivityLine(s, {type:'sold', team:t2, amt:+pr, name:n}); }
      else if (e.k === 'unsold') addActivityLine(s, {type:'unsold', name:e.m});
      else addActivityLine(s, {type:'sys', msg:e.m});
    });
  }
  // chat messages show up in the activity feed too
  const chats = Object.entries(s.chat || {}).sort((a, b) => a[1].t - b[1].t);
  if (!ui.chatSeen) { ui.chatSeen = new Set(chats.map(c => c[0])); }
  chats.forEach(([k, m]) => { if (!ui.chatSeen.has(k)) { ui.chatSeen.add(k); addActivityLine(s, { type: 'chat', name: m.n, msg: m.m, tm: m.tm }); } });
  // my purse chip
  if (mt) { const pi = tInfo(s, mt); const pc = $('#myPurseChip'); if (pc) pc.textContent = fmt(pi.purse); }
  // in-auction settings (chat tab)
  renderInAuctionSettings(s);
  if (!c) return;
  const p = PMAP[c.pid]; if (!p) return;
  if (ui.pid !== c.pid) {
    ui.pid = c.pid; ui.n = 0; ui.st = null; ui.feed = []; ui.auto = 0; ui.tickSec = -1; $('#autoMax').value = '';
    fillPlayer(p);
    const stamp = $('#stamp'); stamp.className = 'stamp-overlay'; stamp.innerHTML = '';
    sfx.next();
    if (ui.watch.has(p.id)) { toast(`<b>${esc(p.n)}</b> from your watchlist is up`, 'good'); sfx.star(); }
  }
  renderBidPanel(s, c, p, mt);
  if ((c.n || 0) > ui.n) {
    ui.n = c.n; ui.feed.unshift({ team: c.bidder, amt: c.bid, pid: c.pid });
    if (c.bidder === mt) sfx.mine(); else sfx.bid();
    addActivityLine(s, { type: 'bid', team: c.bidder, amt: c.bid, name: p.n });
  }
  if (ui.st !== c.state) {
    ui.st = c.state;
    const stamp = $('#stamp');
    if (c.state === 'sold') {
      stamp.className = 'stamp-overlay sold show';
      stamp.innerHTML = `SOLD!<small>${esc(TEAM_BY_ID[c.bidder].name)} · ${fmt(c.bid)}</small>`;
      sfx.sold();
      addActivityLine(s, { type: 'sold', team: c.bidder, amt: c.bid, name: p.n });
      const tm = TEAM_BY_ID[c.bidder];
      if (c.bidder === mt) { confetti([tm.c1, tm.c2, '#fff', '#ffd166']); toast(`You bought <b>${esc(p.n)}</b> for ${fmt(c.bid)}`, 'good'); }
    } else if (c.state === 'unsold') {
      stamp.className = 'stamp-overlay unsold show';
      stamp.innerHTML = `UNSOLD<small>${esc(c.note || 'No takers')}</small>`;
      sfx.unsold();
      addActivityLine(s, { type: 'unsold', name: p.n });
    } else { stamp.className = 'stamp-overlay'; stamp.innerHTML = ''; }
  }
  renderActions(s);
}
const teamLabel = (s, tid) => { const t = (s.teams || {})[tid] || {}; const m = t.owner && (s.members || {})[t.owner]; return TEAM_BY_ID[tid].name + (m ? ' — ' + m.name : ''); };

/* activity feed */
let actCount = 0;
function addActivityLine(s, ev) {
  const el = $('#activityFeed'); if (!el) return;
  let icon = '', cls = '', text = '';
  const mt = myTeam(s);
  if (ev.type === 'bid') {
    const isMe = ev.team === mt;
    icon = badge(ev.team);
    cls = 'al-bid';
    text = `<span class="al-team" style="color:${isMe ? 'var(--gold)' : 'var(--blue)'}">${esc(teamLabel(s, ev.team))}</span> bid <span class="al-price">${fmt(ev.amt)}</span> on <b>${esc(ev.name)}</b>`;
  } else if (ev.type === 'sold') {
    icon = badge(ev.team); cls = 'al-sold';
    text = `<b>${esc(ev.name)}</b> SOLD to <span class="al-team">${esc(teamLabel(s, ev.team))}</span> for <span class="al-price">${fmt(ev.amt)}</span>`;
  } else if (ev.type === 'unsold') {
    icon = '<span class="x">✕</span>'; cls = 'al-unsold'; text = `<b>${esc(ev.name)}</b> went unsold`;
  } else if (ev.type === 'sys') {
    icon = '<span class="x">•</span>'; cls = 'al-sys'; text = esc(ev.msg);
  } else if (ev.type === 'chat') {
    icon = ev.tm ? badge(ev.tm) : '<span class="x">•</span>'; cls = 'al-chat';
    text = `<span class="al-team">${esc(ev.name)}</span>: ${esc(ev.msg)}`;
  } else if (ev.type === 'join') {
    icon = '<span class="x">+</span>'; cls = 'al-join'; text = `<b>${esc(ev.name)}</b> joined the room`;
  }
  const div = document.createElement('div');
  div.className = `activity-line ${cls}`;
  div.innerHTML = `<span class="al-icon">${icon}</span><span class="al-text">${text}</span>`;
  el.insertBefore(div, el.firstChild);
  while (el.children.length > 60) el.removeChild(el.lastChild);
  if (ui.tab !== 'activity') actCount++; const badge2 = $('#actBadge'); if (badge2) badge2.textContent = actCount > 99 ? '99+' : actCount;
}
function renderInAuctionSettings(s) {
  const st = s.meta.settings, host = isHost(), dis = host ? '' : 'disabled';
  const opt = (arr, cur) => (arr.some(v => +v[0] === +cur) ? arr : [...arr, [cur, '₹' + (cur / 100) + ' Cr']].sort((a, b) => a[0] - b[0])).map(v => `<option value="${v[0]}" ${+v[0] === +cur ? 'selected' : ''}>${v[1]}</option>`).join('');
  setHTML($('#inAuctionSettings'), `<div style="display:grid;gap:8px">
    <label style="display:flex;justify-content:space-between;align-items:center;font-size:12px">Purse <select ${dis} data-set="purse" data-num="1">${opt([[4000,'₹40Cr'],[6000,'₹60Cr'],[8000,'₹80Cr'],[9000,'₹90Cr'],[10000,'₹100Cr'],[12000,'₹120Cr'],[15000,'₹150Cr'],[20000,'₹200Cr']],st.purse)}</select></label>
    <label style="display:flex;justify-content:space-between;align-items:center;font-size:12px">AI level <select ${dis} data-set="botLevel" data-num="1">${opt([[0.85,'Chill'],[1,'Normal'],[1.2,'Savage']],st.botLevel)}</select></label>
  </div>`);
}

function renderBidPanel(s, c, p, mt) {
  const lead = c.bidder;
  $('#curBid').textContent = fmt(c.bid);
  $('#curLeader').innerHTML = lead ? `${badge(lead)} <span>${esc(teamLabel(s, lead))}${lead === mt ? ' (you)' : ''}</span>` : (c.state === 'unsold' ? 'No bids' : 'Opening at base price');
  $('#bidPanel').classList.toggle('mine', !!lead && lead === mt);
  $('#fairHint').textContent = 'Fair value ≈ ' + fmt(fairValue(p, s.meta.settings.purse));
  const w = ui.watch.has(p.id), b = $('#btnStar'); b.textContent = w ? '★ Watching' : '☆ Watch'; b.classList.toggle('on', w);
}
function renderActions(s) {
  const c = s.cur, p = PMAP[c.pid], mt = myTeam(s), st = s.meta.settings;
  const bidding = c.state === 'bidding', open = now() >= c.openAt, req = nextBid(c, p);
  let reason = !mt ? 'Spectating' : c.bidder === mt ? 'You are the highest bidder' : (canBid(s, mt, p, req) || '');
  if (c.state === 'paused') reason = 'Auction paused';
  const can = bidding && open && mt && c.bidder !== mt && !canBid(s, mt, p, req);
  const b = $('#btnBid'); b.disabled = !can; b.dataset.amt = req;
  b.textContent = c.bidder === mt ? 'YOU LEAD' : c.state === 'sold' || c.state === 'unsold' ? 'NEXT PLAYER…' : `BID ${fmt(req)}`;
  b.classList.toggle('leading', c.bidder === mt);
  $('#reasonMsg').textContent = reason;
  const ai = $('#autoMax'); ai.disabled = !mt;
  $('#autoState').textContent = ui.auto > 0 ? (c.bidder === mt ? `max ${fmt(ui.auto)}` : req > ui.auto ? 'limit reached' : `up to ${fmt(ui.auto)}`) : '';
}
function renderSquadTab(s) {
  const mt = myTeam(s), el = $('#tab-squad');
  if (!mt) return setHTML(el, '<div class="empty">You are spectating — no squad.</div>');
  const i = tInfo(s, mt), st = s.meta.settings, bowl = i.pl.filter(p => 'PSA'.includes(p.role)).length;
  const chk = (ok, txt) => `<li class="${ok ? 'ok' : ''}">${ok ? '✓' : '○'} ${txt}</li>`;
  const sold = s.sold || {};
  const groups = Object.keys(ROLE_NAME).map(r => {
    const l = i.pl.filter(p => p.role === r).sort((a, b) => b.r - a.r); if (!l.length) return '';
    return `<div class="role-group"><h4>${ROLE_NAME[r]}s <small>(${l.length})</small></h4>${l.map(p => `<div class="squad-player"><span>${esc(p.n)}${p.os ? ' <em>OS</em>' : ''}</span><b>${fmt((sold[p.id] || {}).price || 0)}</b></div>`).join('')}</div>`;
  }).join('');
  const spent = st.purse - i.purse;
  setHTML(el, `<div class="squad-stat-row"><div><small>Purse left</small><b>${fmt(i.purse)}</b></div><div><small>Spent</small><b>${fmt(spent)}</b></div><div><small>Squad</small><b>${i.n}/${st.maxSquad}</b></div></div>
    <ul class="squad-checks">${chk(i.n >= st.minSquad, `Min ${i.n}/${st.minSquad}`)}${chk(i.roles.W >= 1, '1+ keeper')}${chk(bowl >= 5, `5+ bowlers (${bowl})`)}${chk(i.os <= st.maxOS, `Overseas ${i.os}/${st.maxOS}`)}</ul>
    ${groups || '<div class="empty">No players yet. Bid to build your squad!</div>'}`);
}
function renderUpNext(s) {
  const order = orderOf(s), idx = s.idx || 0, rows = []; let prev = (PMAP[order[idx]] || {}).set;
  for (let k = idx + 1; k < Math.min(order.length, idx + 16); k++) {
    const p = PMAP[order[k]]; if (p.set !== prev) { rows.push(`<div class="set-sep">— ${p.set} Set —</div>`); prev = p.set; }
    rows.push(`<div class="upnext-row"><span class="rnum">${p.r}</span><div><b>${esc(p.n)}</b><small>${ROLE_NAME[p.role]} · ${p.os ? p.nat : 'IND'} · base ${fmt(p.base)}</small></div><button class="watch-btn ${ui.watch.has(p.id) ? 'on' : ''}" data-act="watch" data-p="${p.id}">${ui.watch.has(p.id) ? '★' : '☆'}</button></div>`);
  }
  const w = [...ui.watch].filter(id => PMAP[id] && !(s.sold || {})[id] && order.indexOf(id) > idx).length;
  setHTML($('#tab-upnext'), `<div class="hint">Watchlist: ${w} upcoming target${w === 1 ? '' : 's'}</div>` + (rows.join('') || '<div class="empty">That’s the last player!</div>'));
}
/* ============================================================
   LIVE IN-AUCTION TRADE SYSTEM
   Works directly off the live `state` object (no localStorage snapshot).
   Proposals are stored under state.trades / state.tradeProposals so every
   participant sees them in real-time via the existing store subscription.
   ============================================================ */
const liveTrade = {
  myTeam:       null,   // tid the user is acting as (auto-filled from myTeam(s))
  selectedTeam: null,   // counterparty team selected in step 2
  offerIds:     [],     // player ids (numbers) the user is offering
  requestIds:   [],     // player ids the user wants back
  releaseIds:   [],     // player ids to release (no return)
};

function ltReset() {
  liveTrade.selectedTeam = null;
  liveTrade.offerIds     = [];
  liveTrade.requestIds   = [];
  liveTrade.releaseIds   = [];
}

/* Get a team's current players from live state */
function ltPlayersOf(s, tid) {
  const sq = (s.teams[tid] || {}).sq || {};
  return Object.entries(sq)
    .map(([pid, price]) => ({ p: PMAP[+pid], price: +price }))
    .filter(x => x.p)
    .sort((a, b) => b.p.r - a.p.r);
}

/* Is a team AI-controlled in live state? */
function ltIsAi(s, tid) {
  const ts = s.teams[tid] || {};
  return !ts.owner || ts.bot === true;
}

/* AI auto-evaluates and responds to a live trade proposal */
function ltAiRespond(s, prop) {
  const aiTid     = prop.toTeam;
  const offered   = prop.offered.map(id => PMAP[id]).filter(Boolean);
  const requested = prop.requested.map(id => PMAP[id]).filter(Boolean);
  if (!offered.length || !requested.length) {
    store.update({ [`tradeProposals/${prop.id}/status`]: 'declined', [`tradeProposals/${prop.id}/resolvedAt`]: now() });
    return;
  }
  const sum = arr => arr.reduce((a, p) => a + (p.r || 0), 0);
  const ratio    = sum(offered) / Math.max(1, sum(requested));
  const starLock = requested.some(p => (p.r || 0) >= 88) && sum(offered) < sum(requested);
  const aiSquad  = ltPlayersOf(s, aiTid);
  const roles    = { B:0,W:0,A:0,P:0,S:0 };
  aiSquad.forEach(x => { if (roles[x.p.role] !== undefined) roles[x.p.role]++; });
  const needBonus = offered.some(p => (roles[p.role]||0) < ({B:5,W:2,A:4,P:5,S:3}[p.role]||4)) ? 0.06 : 0;
  const accept = !starLock && ratio >= 0.90 - needBonus;

  setTimeout(() => {
    if (accept) {
      // Build the squad updates: swap players between teams
      const upd = {};
      prop.offered.forEach(pid => {
        upd[`teams/${prop.fromTeam}/sq/${pid}`] = null;
        upd[`teams/${aiTid}/sq/${pid}`] = prop.offeredPrices[pid] || 0;
      });
      prop.requested.forEach(pid => {
        upd[`teams/${aiTid}/sq/${pid}`] = null;
        upd[`teams/${prop.fromTeam}/sq/${pid}`] = prop.requestedPrices[pid] || 0;
      });
      upd[`tradeProposals/${prop.id}/status`]     = 'accepted';
      upd[`tradeProposals/${prop.id}/resolvedAt`] = now();
      upd[`tradeDone/${prop.id}`] = { ...prop, status:'accepted', at: now() };
      store.update(upd);
      toast(`🤖 <b>${esc((TEAM_BY_ID[aiTid]||{}).name||aiTid)}</b> accepted your trade! ✓`, 'good');
    } else {
      store.update({
        [`tradeProposals/${prop.id}/status`]:     'declined',
        [`tradeProposals/${prop.id}/resolvedAt`]: now(),
      });
      const reason = starLock ? 'protecting a star player' : 'the offer wasn\'t valuable enough';
      toast(`🤖 <b>${esc((TEAM_BY_ID[aiTid]||{}).name||aiTid)}</b> declined — ${reason}.`, 'warn');
    }
  }, 800 + Math.floor(Math.random() * 1200));
}

function renderTradeTab(s) {
  const mt     = liveTrade.myTeam || myTeam(s);
  liveTrade.myTeam = mt;   // keep in sync when squad changes

  const activeTids   = TEAMS.filter(t => (s.teams[t.id] || {}).on && Object.keys((s.teams[t.id].sq)||{}).length > 0).map(t => t.id);
  const proposals    = Object.values(s.tradeProposals || {});
  const doneList     = Object.values(s.tradeDone      || {}).sort((a,b) => b.at - a.at);
  const sold         = s.sold || {};
  const noPlayers    = activeTids.every(tid => ltPlayersOf(s, tid).length === 0);

  // ── squads column ────────────────────────────────────────────────────
  const squadsHtml = activeTids.length
    ? activeTids.map(tid => {
        const t = TEAM_BY_ID[tid]; if (!t) return '';
        const players = ltPlayersOf(s, tid);
        const isMe    = tid === mt;
        const isAi    = ltIsAi(s, tid);
        return `<div class="trade-squad-card${isMe ? ' open controlled' : ''}" id="ltscard-${tid}">
          <div class="trade-squad-header" data-act="ltToggleSquad" data-tid="${tid}">
            ${badge(tid)}
            <span class="tsh-name">${esc(t.name)}${isMe ? ' <em style="font-size:11px;font-weight:400">(you)</em>' : isAi ? ' <em style="font-size:11px;font-weight:400">🤖 AI</em>' : ''}</span>
            <span class="tsh-count">${players.length}p</span>
            <span class="tsh-chevron">▶</span>
          </div>
          <div class="trade-squad-body">
            ${players.length
              ? players.map(x => `<div class="ts-player">
                  <span class="ts-player-name">${esc(x.p.n)}</span>
                  <span class="ts-player-role">${ROLE_NAME[x.p.role]}${x.p.os?' · OS':''}</span>
                  <span class="ts-player-price">${x.price ? fmt(x.price) : '—'}</span>
                </div>`).join('')
              : '<div class="empty" style="padding:6px 0">No players bought yet</div>'}
          </div>
        </div>`;
      }).join('')
    : '<div class="empty">No players have been bought yet. Trades open once squads are filled.</div>';

  // ── propose form ─────────────────────────────────────────────────────
  let proposeHtml = '';
  if (!mt) {
    // No team — show team picker
    proposeHtml = `
      <div class="card trade-propose-card">
        <div class="h-label">📤 Propose a Trade</div>
        <p class="hint" style="margin-bottom:8px">Pick a team to trade as:</p>
        <div class="trade-team-pick">
          ${activeTids.map(tid => {
            const t = TEAM_BY_ID[tid]; if (!t) return '';
            const ai = ltIsAi(s, tid);
            return `<button class="tt-btn${ai ? ' ai-team' : ''}" data-act="ltControlTeam" data-tid="${tid}">${badge(tid)} ${esc(t.name)}${ai ? ' 🤖' : ''}</button>`;
          }).join('')}
        </div>
      </div>`;
  } else {
    const myPlayers   = ltPlayersOf(s, mt);
    const otherTids   = activeTids.filter(t => t !== mt);
    const theirPlayers = liveTrade.selectedTeam ? ltPlayersOf(s, liveTrade.selectedTeam) : [];
    const aiTarget    = liveTrade.selectedTeam && ltIsAi(s, liveTrade.selectedTeam);
    const canSend     = liveTrade.offerIds.length > 0 && liveTrade.selectedTeam && liveTrade.requestIds.length > 0;
    const activeT     = TEAM_BY_ID[mt];

    proposeHtml = `
      <div class="card trade-propose-card">
        <div class="h-label">📤 Propose a Trade &nbsp;<small style="font-weight:400;font-size:12px">${badge(mt)} ${esc(activeT.name)} <button class="btn ghost" style="font-size:11px;padding:1px 7px;border:1px solid var(--line2)" data-act="ltControlTeam" data-tid="">Change team</button></small></div>

        <div class="trade-step">
          <label class="lbl">1 · Players you offer</label>
          <div class="trade-player-pick">
            ${myPlayers.length
              ? myPlayers.map(x => `<span class="tp-chip${liveTrade.offerIds.includes(x.p.id) ? ' selected' : ''}" data-act="ltToggleOffer" data-pid="${x.p.id}">${esc(x.p.n)} <span class="rm">×</span></span>`).join('')
              : '<span style="font-size:12px;color:var(--dim)">No players in your squad yet</span>'}
          </div>
        </div>

        <div class="trade-step">
          <label class="lbl">2 · Team to trade with</label>
          <div class="trade-team-pick">
            ${otherTids.map(tid => {
              const t = TEAM_BY_ID[tid]; if (!t) return '';
              const ai = ltIsAi(s, tid);
              return `<button class="tt-btn${liveTrade.selectedTeam === tid ? ' selected' : ''}${ai ? ' ai-team' : ''}" data-act="ltSelectTeam" data-tid="${tid}">${badge(tid)} ${esc(t.name)}${ai ? ' 🤖' : ''}</button>`;
            }).join('')}
          </div>
          ${aiTarget ? `<div class="ai-trade-note">🤖 AI team — proposal will be evaluated and answered instantly.</div>` : ''}
        </div>

        <div class="trade-step">
          <label class="lbl">3 · Players you want from them</label>
          <div class="trade-player-pick">
            ${liveTrade.selectedTeam
              ? (theirPlayers.length
                  ? theirPlayers.map(x => `<span class="tp-chip${liveTrade.requestIds.includes(x.p.id) ? ' selected' : ''}" data-act="ltToggleRequest" data-pid="${x.p.id}">${esc(x.p.n)} <span class="rm">×</span></span>`).join('')
                  : '<span style="font-size:12px;color:var(--dim)">No players in that squad yet</span>')
              : '<span style="font-size:12px;color:var(--dim)">Select a team first</span>'}
          </div>
        </div>

        <button class="btn big primary" data-act="ltSendTrade" ${canSend ? '' : 'disabled'}>Send Proposal</button>
        <div class="hint" style="margin-top:6px;text-align:center">
          ${canSend
            ? `${liveTrade.offerIds.length} player${liveTrade.offerIds.length>1?'s':''} → ${liveTrade.requestIds.length} player${liveTrade.requestIds.length>1?'s':''}${aiTarget ? ' (AI responds instantly)' : ''}`
            : 'Select players to offer, pick a team, then pick what you want.'}
        </div>
      </div>`;
  }

  // ── release section ──────────────────────────────────────────────────
  let releaseHtml = '';
  if (mt) {
    const myPlayers = ltPlayersOf(s, mt);
    releaseHtml = `
      <div class="card" style="margin-top:10px">
        <div class="h-label">🗑 Release Players</div>
        <p class="hint" style="margin-bottom:8px">Drop players — no return, no compensation.</p>
        <div class="trade-player-pick">
          ${myPlayers.length
            ? myPlayers.map(x => `<span class="tp-chip${liveTrade.releaseIds.includes(x.p.id)?' selected':''}" data-act="ltToggleRelease" data-pid="${x.p.id}">${esc(x.p.n)} <span class="rm">×</span></span>`).join('')
            : '<span style="font-size:12px;color:var(--dim)">No players to release</span>'}
        </div>
        <button class="btn big danger" data-act="ltRelease" ${liveTrade.releaseIds.length ? '' : 'disabled'} style="margin-top:8px;width:100%">
          Release Selected
        </button>
      </div>`;
  }

  // ── proposals list ───────────────────────────────────────────────────
  const pendingProps = proposals.filter(p => p.status === 'pending');
  const histProps    = proposals.filter(p => p.status !== 'pending').sort((a,b) => (b.resolvedAt||0)-(a.resolvedAt||0)).slice(0,10);

  const propCard = (prop) => {
    const isSender   = prop.fromTeam === mt;
    const isReceiver = prop.toTeam   === mt;
    const canAct     = isReceiver && prop.status === 'pending';
    const canCancel  = isSender   && prop.status === 'pending';
    const offNames = prop.offered.map(id => PMAP[id]?.n || id).join(', ');
    const reqNames = prop.requested.map(id => PMAP[id]?.n || id).join(', ');
    const time = new Date(prop.createdAt).toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
    return `<div class="prop-card">
      <div class="prop-header">
        ${badge(prop.fromTeam)} <span style="font-size:12px">→</span> ${badge(prop.toTeam)}
        <span class="prop-status ${prop.status}">${prop.status}</span>
        <span style="margin-left:auto;font-size:11px;color:var(--dim)">${esc(time)}</span>
      </div>
      <div class="prop-players">
        <div>Offering: <b>${esc(offNames)}</b></div>
        <div>Wants: <b>${esc(reqNames)}</b></div>
      </div>
      ${canAct ? `<div class="prop-actions">
        <button class="btn sm primary" data-act="ltAccept" data-pid="${prop.id}">✓ Accept</button>
        <button class="btn sm danger"  data-act="ltDecline" data-pid="${prop.id}">✕ Decline</button>
      </div>` : ''}
      ${canCancel ? `<div class="prop-actions">
        <button class="btn sm danger" data-act="ltCancel" data-pid="${prop.id}">Cancel</button>
      </div>` : ''}
    </div>`;
  };

  const proposalsHtml = `
    <div class="card" style="margin-top:10px">
      <div class="h-label">📋 Proposals${pendingProps.length ? ` <span class="tab-badge" style="font-size:11px">${pendingProps.length}</span>` : ''}</div>
      ${pendingProps.length
        ? pendingProps.map(propCard).join('')
        : '<div class="prop-empty">No pending proposals.</div>'}
      ${histProps.length ? `<details style="margin-top:8px"><summary style="font-size:12px;color:var(--dim);cursor:pointer">Past proposals (${histProps.length})</summary><div style="margin-top:6px">${histProps.map(propCard).join('')}</div></details>` : ''}
    </div>`;

  // ── trade log ────────────────────────────────────────────────────────
  const logHtml = `
    <div class="card" style="margin-top:10px">
      <div class="h-label">📜 Trade Log</div>
      ${doneList.length
        ? doneList.map(t => {
            const time = new Date(t.at).toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
            const off  = (t.offered   || []).map(id => PMAP[id]?.n || id).join(', ');
            const req  = (t.requested || []).map(id => PMAP[id]?.n || id).join(', ');
            const icon = t.type === 'release' ? '🗑' : '🔄';
            const text = t.type === 'release'
              ? `${badge(t.team)} released <b>${esc((t.players||[]).map(id=>PMAP[id]?.n||id).join(', '))}</b>`
              : `${badge(t.fromTeam)} traded <b>${esc(off)}</b> → ${badge(t.toTeam)} for <b>${esc(req)}</b>`;
            return `<div class="tlog-row"><span class="tlog-icon">${icon}</span><span class="tlog-text">${text}</span><span class="tlog-time">${esc(time)}</span></div>`;
          }).join('')
        : '<div class="tlog-empty">No trades completed yet.</div>'}
    </div>`;

  // ── Complete Auction button (host only) ──────────────────────────────
  const endBtn = isHost()
    ? `<div class="card auction-trade-card" style="margin-top:10px">
        <div class="h-label">Post-auction trade window</div>
        <p>When you complete the auction a 30-minute trade window opens for all teams.</p>
        <button class="btn primary" data-act="endauction"><span class="complete-auction-full">Complete Auction &amp; Open Trade</span><span class="complete-auction-short">Complete &amp; Trade</span></button>
      </div>`
    : '';

  // ── Assemble layout ──────────────────────────────────────────────────
  setHTML($('#tab-trade'), `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start">
      <div>
        <div class="h-label" style="margin-bottom:8px">All Squads</div>
        ${squadsHtml}
      </div>
      <div>
        ${proposeHtml}
        ${releaseHtml}
        ${proposalsHtml}
        ${logHtml}
        ${endBtn}
      </div>
    </div>
  `);
}
function renderSold(s) {
  const l = Object.values(s.log || {}).sort((a, b) => b.t - a.t).slice(0, 40).map(e => {
    if (e.k === 'sold') { const [n, t, pr] = e.m.split('|'); return `<div class="sold-row">${badge(t)} <span><b>${esc(n)}</b></span><em>${fmt(+pr)}</em></div>`; }
    if (e.k === 'unsold') return `<div class="sold-row unsold-row"><span class="x-mark">✕</span> <span>${esc(e.m)}</span><em>Unsold</em></div>`;
    return `<div class="sold-row sys-row">${esc(e.m)}</div>`;
  }).join('');
  setHTML($('#tab-sold'), l || '<div class="empty">Nothing sold yet.</div>');
}
function renderChat(s, el) {
  const l = Object.values(s.chat || {}).sort((a, b) => a.t - b.t).slice(-60);
  const html = l.map(m => `<div class="msg ${m.u === me.uid ? 'me' : ''}"><b>${esc(m.n)}${m.tm ? ' ' + badge(m.tm) : ''}</b> ${esc(m.m)}</div>`).join('') || '<div class="empty">No messages yet.</div>';
  if (el._h !== html) { const atEnd = el.scrollTop + el.clientHeight >= el.scrollHeight - 30; setHTML(el, html); if (atEnd || !el._seen) el.scrollTop = el.scrollHeight; el._seen = 1; }
}
function renderHostCtl(s) {
  const st = s.meta.settings;
  // Timer buttons — visible to everyone, only host clicks work
  const host = isHost();
  const timerBtns = [5, 10, 15, 20, 30].map(v =>
    `<button class="tbtn ${st.timer === v ? 'on' : ''}" ${host ? `data-act="settimer" data-v="${v}"` : 'disabled'} title="${v}s per bid">${v}s</button>`
  ).join('');
  setHTML($('#timerBtns'), timerBtns);

  if (!host) return setHTML($('#hostCtl'), '');
  const paused = s.cur && s.cur.state === 'paused';
  const solo = s.meta.solo, pa = `<button class="btn sm" data-act="${paused ? 'resume' : 'pause'}">${paused ? 'Resume' : 'Pause'}</button>`;
  setHTML($('#hostCtl'), (solo ? '' : '<span class="crown">Host</span>') + pa + (solo ? '' : '<button class="btn sm" data-act="hammer">Sell now</button><button class="btn sm" data-act="skip">Skip</button>') + '<button class="btn sm danger complete-auction-btn" data-act="endauction" title="Complete auction" aria-label="Complete Auction"><span class="complete-auction-full">Complete Auction</span><span class="complete-auction-short">Complete</span></button>');
}
function processReactions(s) {
  Object.entries(s.react || {}).forEach(([u, r]) => { if ((ui.reactSeen[u] || 0) < r.t) { ui.reactSeen[u] = r.t; if (u !== me.uid || true) floatEmoji(r.e, r.n); } });
}

/* ---- 100ms UI ticker: countdown + auto-bid ---- */
function uiTick() {
  const s = state; if (!s || s.meta.status !== 'live' || !s.cur) return;
  const c = s.cur, st = s.meta.settings, t = now(), num = $('#timerNum'), bar = $('#timerBar');
  let rem = 0, total = st.timer * 1000, txt = '--';
  if (c.state === 'bidding') {
    if (t < c.openAt) { rem = total; txt = 'RDY'; }
    else { rem = Math.max(0, c.endsAt - t); txt = Math.ceil(rem / 1000).toString(); }
  } else if (c.state === 'paused') { rem = c.rem || 0; txt = 'II'; }
  else { txt = c.state === 'sold' ? '✓' : '✕'; }
  if (num) num.textContent = txt;
  if (bar) bar.style.width = Math.min(100, rem / total * 100) + '%';
  const urgent = c.state === 'bidding' && t >= c.openAt && rem < 5000;
  if (num) num.classList.toggle('urgent', urgent);
  const tb = document.getElementById('timerBox'); if (tb) tb.classList.toggle('urgent', urgent);
  if (bar) bar.style.background = urgent ? 'var(--red)' : 'var(--orange)';
  if (urgent) { const sec = Math.ceil(rem / 1000); if (sec !== ui.tickSec) { ui.tickSec = sec; sfx.tick(); } } else ui.tickSec = -1;
  const mt = myTeam(s);
  if (ui.auto > 0 && mt && c.state === 'bidding' && t >= c.openAt && c.bidder !== mt && t - ui.autoAt > 350) {
    const p = PMAP[c.pid], req = nextBid(c, p);
    if (req <= ui.auto && !canBid(s, mt, p, req)) { ui.autoAt = t; placeBid(mt, req); }
  }
}

/* ============================================================ RESULTS */
function computeResults(s) {
  const st = s.meta.settings, sold = s.sold || {};
  const teams = TEAMS.filter(t => (s.teams[t.id] || {}).on).map(t => {
    const i = tInfo(s, t.id), r = teamScore(i.pl, st.minSquad);
    return { id: t.id, owner: i.t.owner, bot: !i.t.owner, n: i.n, os: i.os, spent: st.purse - i.purse, purse: i.purse, score: r.score, xi: r.xi, pl: i.pl };
  }).sort((a, b) => b.score - a.score);
  const buys = Object.entries(sold).filter(([, v]) => !v.ret).map(([pid, v]) => ({ p: PMAP[pid], ...v, val: fairValue(PMAP[pid], st.purse) }));
  const sim = simulateSeason(teams, s.meta.seed);
  return { teams, buys, sim };
}
function renderResults(s) {
  if (ui.resultsFor === s.meta.seed + ':' + Object.keys(s.sold || {}).length && $('#resultsBody')._h) return;
  ui.resultsFor = s.meta.seed + ':' + Object.keys(s.sold || {}).length;
  // Save to history once
  if (!ui._histSaved) { ui._histSaved = true; ui._lastHistId = saveAuctionToHistory(s); }
  // Show trade-window button on results topbar
  const tw = $('#btnTradeWindow'); if (tw) { tw.style.display = ''; const e = historyGet(ui._lastHistId); tw.textContent = e && isTradeOpen(e) ? '🔄 Trade Window (Open)' : '🔄 Trade Window'; }
  const { teams, buys, sim } = computeResults(s), mt = myTeam(s), st = s.meta.settings;
  $('#btnAgain').hidden = !isHost();
  const champ = sim.po.champion, me_ = teams.find(t => t.id === mt);
  const rank = teams.findIndex(t => t.id === mt) + 1;
  const top = [...buys].sort((a, b) => b.price - a.price).slice(0, 5);
  const bargains = [...buys].sort((a, b) => (b.val - b.price) - (a.val - a.price)).slice(0, 4);
  const overpays = [...buys].sort((a, b) => (a.val - a.price) - (b.val - b.price)).slice(0, 4);
  const row = (b, x) => `<div class="result-row"><span class="rnum">${b.p.r}</span><div><b>${esc(b.p.n)}</b><small>${ROLE_NAME[b.p.role]}</small></div>${badge(b.team)}<em>${fmt(b.price)}</em>${x || ''}</div>`;
  const po = sim.po, m = x => x ? `${badge(x[0])} vs ${badge(x[1])} → <b>${x[2]}</b>` : '—';
  const html = `
  ${mt && me_ ? `<div class="your-team-banner" style="--c1:${TEAM_BY_ID[mt].c1};--c2:${TEAM_BY_ID[mt].c2}"><div><small>YOUR FRANCHISE</small><h2>${TEAM_BY_ID[mt].name}</h2><p>${verdict(me_.score)} · ranked <b>#${rank}</b> of ${teams.length} · Team rating <b>${me_.score.toFixed(1)}</b></p></div><div class="rank-num">#${rank}</div></div>` : ''}
  <div class="champ-banner"><div class="trophy-icon">№1</div><div><small>SIMULATED SEASON CHAMPIONS</small><h2>${champ ? TEAM_BY_ID[champ].name : '—'}</h2><p>Based on squad strength — ${champ === mt ? 'that’s you!' : 'could your squad have done better?'}</p></div></div>
  <div class="results-grid">
    <div class="card"><h3>Squad leaderboard</h3>${teams.map((t, i) => `<div class="lb-row ${t.id === mt ? 'me' : ''}" data-act="teaminfo" data-t="${t.id}"><span class="lb-pos">${i + 1}</span>${badge(t.id)}<div class="lb-info"><b>${TEAM_BY_ID[t.id].name}</b><small>${t.owner ? esc(((s.members || {})[t.owner] || {}).name || 'Player') : '🤖 AI'} · ${t.n} players · spent ${fmt(t.spent)} · left ${fmt(t.purse)}</small></div><div class="lb-score"><b>${t.score.toFixed(1)}</b><small>${verdict(t.score)}</small></div></div>`).join('')}</div>
    <div class="card"><h3>Season simulation</h3>
      <table class="season-table"><tr><th>#</th><th>Team</th><th>W</th><th>L</th><th>Pts</th></tr>${sim.table.map((r, i) => `<tr class="${i < 4 ? 'q' : ''} ${r.id === mt ? 'me' : ''}"><td>${i + 1}</td><td>${badge(r.id)}</td><td>${r.w}</td><td>${r.l}</td><td><b>${r.pts}</b></td></tr>`).join('')}</table>
      <div class="bracket-box"><div>Qualifier 1: ${m(po.q1)}</div><div>Eliminator: ${m(po.elim)}</div><div>Qualifier 2: ${m(po.q2)}</div><div class="final-match">FINAL: ${m(po.final)}</div></div></div>
    <div class="card"><h3>Most expensive buys</h3>${top.map(b => row(b)).join('') || '—'}
      <h3 style="margin-top:16px">Best bargains</h3>${bargains.map(b => row(b, `<small class="g">+${fmt(Math.max(0, b.val - b.price))}</small>`)).join('') || '—'}
      <h3 style="margin-top:16px">Biggest overpays</h3>${overpays.map(b => row(b, `<small class="r">−${fmt(Math.max(0, b.price - b.val))}</small>`)).join('') || '—'}</div>
    ${me_ ? `<div class="card"><h3>Your best XI</h3>${me_.xi.map((p, i) => `<div class="result-row"><span class="rnum">${p.r}</span><div><b>${esc(p.n)}</b><small>${ROLE_NAME[p.role]}${p.os ? ' · overseas' : ''}</small></div><em>${fmt((s.sold[p.id] || {}).price || 0)}</em></div>`).join('') || '<div class="empty">Not enough players.</div>'}</div>` : ''}
  </div>`;
  setHTML($('#resultsBody'), html);
  if (champ === mt && mt) setTimeout(() => confetti(undefined, 260), 300); else if (rank === 1) setTimeout(() => confetti(), 300);
}
function resultsText(s) {
  const { teams, sim } = computeResults(s);
  return 'IPL Auction results\n' + teams.map((t, i) => `${i + 1}. ${t.id} — ${t.score.toFixed(1)} (${t.n} players, spent ${fmt(t.spent)})`).join('\n') + `\nSimulated champions: ${sim.po.champion || '-'}`;
}

/* ============================================================ DASHBOARD */
const HIST_KEY = 'ipl_history'; // mirrors trade.js — same key
function renderDashboard() {
  const h = historyLoad();
  const el = $('#dashList');
  if (!h.length) {
    setHTML(el, `<div class="dash-empty"><h3>No auctions yet</h3><p class="hint">Play a solo or room auction to see your history here.</p></div>`);
    return;
  }
  setHTML(el, h.map(e => {
    maybeExpireTrade(e.id);
    const entry = historyGet(e.id) || e;
    const open = isTradeOpen(entry);
    const expired = !entry.tradeOpen && entry.tradeExpiry < Date.now();
    const badgeCls = open ? 'open' : expired ? 'expired' : 'closed';
    const badgeTxt = open ? '🟢 Trade Open' : expired ? '🔴 Expired' : '⚫ Closed';
    const mt = entry.myTeam ? TEAM_BY_ID[entry.myTeam] : null;
    const squads = entry.squads || {};
    const myCount = mt ? Object.keys(squads[mt.id] || {}).length : 0;
    const trades = (entry.trades || []).length;
    const date = new Date(entry.createdAt).toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
    return `<div class="dash-card">
      <div class="dash-card-left">
        <div class="dash-card-title">${esc(entry.mode === 'mini' ? 'Mini' : 'Mega')} Auction ${esc(String(entry.year))}${entry.solo ? ' <small>· Solo</small>' : ' <small>· Room ' + esc(entry.code) + '</small>'}</div>
        <div class="dash-card-meta">
          <span>📅 ${esc(date)}</span>
          ${mt ? `<span>${badge(mt.id)} ${esc(mt.name)}</span>` : ''}
          ${mt ? `<span>🏏 ${myCount} players</span>` : ''}
          ${trades ? `<span>🔄 ${trades} trade${trades > 1 ? 's' : ''}</span>` : ''}
        </div>
        <div class="dash-card-badges">
          <span class="trade-badge ${badgeCls}">${badgeTxt}</span>
          ${(entry.proposals || []).filter(p => p.status === 'pending').length ? `<span class="trade-badge open">⏳ ${(entry.proposals || []).filter(p => p.status === 'pending').length} pending</span>` : ''}
        </div>
      </div>
      <div class="dash-actions">
        <button class="btn sm primary" data-act="openTrade" data-hid="${esc(entry.id)}">Trade Window →</button>
        <button class="btn sm danger" data-act="deleteHistory" data-hid="${esc(entry.id)}">Delete</button>
      </div>
    </div>`;
  }).join(''));
}

/* ============================================================ TRADE WINDOW */
let tradeState = { histId: null, myTeam: null, selectedTeam: null, offerIds: [], requestIds: [], releaseIds: [], timerInterval: null };

function openTradeScreen(histId) {
  maybeExpireTrade(histId);
  const entry = historyGet(histId);
  if (!entry) return toast('Auction not found', 'warn');
  tradeState.histId = histId;
  tradeState.myTeam = entry.myTeam;
  tradeState.selectedTeam = null;
  tradeState.offerIds = [];
  tradeState.requestIds = [];
  tradeState.releaseIds = [];
  $('#tradeSeasonPill').textContent = `${entry.mode === 'mini' ? 'Mini' : 'Mega'} ${entry.year}`;
  renderTradeScreen();
  show('trade');
  startTradeTimer(histId);
}

function startTradeTimer(histId) {
  if (tradeState.timerInterval) clearInterval(tradeState.timerInterval);
  function tick() {
    const entry = historyGet(histId); if (!entry) return;
    const rem = Math.max(0, entry.tradeExpiry - Date.now());
    const el = $('#tradeTimer'); if (!el) return;
    if (rem <= 0) {
      el.textContent = '00:00'; el.className = 'trade-timer';
      maybeExpireTrade(histId); renderTradeScreen(); clearInterval(tradeState.timerInterval); return;
    }
    const m = Math.floor(rem / 60000), s = Math.floor((rem % 60000) / 1000);
    el.textContent = String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
    el.className = 'trade-timer' + (rem < 300000 ? '' : ' safe');
  }
  tick();
  tradeState.timerInterval = setInterval(tick, 1000);
}

function renderTradeScreen() {
  const histId = tradeState.histId;
  const entry = historyGet(histId); if (!entry) return;
  const open = isTradeOpen(entry);
  const myTid = tradeState.myTeam;

  // Status bar
  const sb = $('#tradeStatusBar');
  if (open) {
    const rem = Math.max(0, entry.tradeExpiry - Date.now());
    const mins = Math.ceil(rem / 60000);
    sb.className = 'trade-status-bar' + (rem < 300000 ? ' warning' : ' open');
    sb.innerHTML = open ? `✅ Trade window is <b>OPEN</b> — closes in ~${mins} min${mins !== 1 ? 's' : ''}. <button class="btn sm danger" data-act="closeTradeNow" style="margin-left:10px">Close window now</button>` : '';
  } else {
    sb.className = 'trade-status-bar closed';
    sb.innerHTML = '🔒 Trade window is <b>CLOSED</b>. No more trades can be proposed.';
  }

  // Squads
  renderTradeSquads(entry, myTid, open);
  // Propose form
  renderProposeForm(entry, myTid, open);
  // Release picker
  renderReleasePicker(entry, myTid, open);
  // Proposals list
  renderProposalsList(entry, myTid, open);
  // Log
  renderTradeLog(entry);
}

function squadPlayersOf(entry, tid) {
  return Object.entries(entry.squads[tid] || {}).map(([pid, price]) => ({ p: PMAP[+pid], price: +price })).filter(x => x.p).sort((a, b) => b.p.r - a.p.r);
}

function isAiTeam(entry, tid) {
  // A team is AI if it has no human owner recorded in the history entry
  const owners = entry.owners || {};
  return !owners[tid];
}

function renderTradeSquads(entry, myTid, open) {
  const activeTids = Object.keys(entry.squads);
  setHTML($('#tradeSquadsList'), activeTids.map(tid => {
    const t = TEAM_BY_ID[tid]; if (!t) return '';
    const players = squadPlayersOf(entry, tid);
    const isMe = tid === myTid;
    const isAi = isAiTeam(entry, tid) && !isMe;
    return `<div class="trade-squad-card${isMe ? ' open controlled' : ''}" id="tscard-${tid}">
      <div class="trade-squad-header" data-act="toggleSquad" data-tid="${tid}">
        ${badge(tid)}<span class="tsh-name">${esc(t.name)}${isMe ? ' <em style="font-size:11px;font-weight:400">(you)</em>' : isAi ? ' <em style="font-size:11px;font-weight:400">🤖 AI</em>' : ''}</span>
        <span class="tsh-count">${players.length}p</span>
        <span class="tsh-chevron">▶</span>
      </div>
      <div class="trade-squad-body">
        ${players.length ? players.map(x => `
          <div class="ts-player">
            <span class="ts-player-name">${esc(x.p.n)}</span>
            <span class="ts-player-role">${ROLE_NAME[x.p.role]}${x.p.os ? ' · OS' : ''}</span>
            <span class="ts-player-price">${x.price ? fmt(x.price) : '—'}</span>
          </div>`).join('') : '<div class="empty" style="padding:8px 0">No players</div>'}
      </div>
    </div>`;
  }).join(''));
}

function renderProposeForm(entry, myTid, open) {
  const card = $('#tradeProposeCard'); if (!card) return;
  const banner  = $('#tradeControlBanner');
  const inner   = $('#tradeProposeInner');

  // If trade window is closed → grey everything out
  if (!open) {
    card.style.opacity = '0.45';
    card.style.pointerEvents = 'none';
    if (banner)  banner.style.display  = 'none';
    if (inner)   inner.style.display   = '';
    $('#tradeProposeHint').textContent = 'Trade window is closed.';
    return;
  }

  card.style.opacity = '';
  card.style.pointerEvents = '';

  // No team assigned (spectator or no-team-selected) → show team-control picker
  if (!myTid) {
    if (banner) banner.style.display = '';
    if (inner)  inner.style.display  = 'none';
    const allTids = Object.keys(entry.squads);
    setHTML($('#tradeControlPick'), allTids.map(tid => {
      const t = TEAM_BY_ID[tid]; if (!t) return '';
      const ai = isAiTeam(entry, tid);
      return `<button class="tt-btn${ai ? ' ai-team' : ''}" data-act="controlTeam" data-tid="${tid}">${badge(tid)} ${esc(t.name)}${ai ? ' 🤖' : ''}</button>`;
    }).join(''));
    return;
  }

  // Normal flow — team is set
  if (banner) banner.style.display = 'none';
  if (inner)  inner.style.display  = '';

  // Active-team indicator with change button
  const activeT = TEAM_BY_ID[myTid];
  if (activeT) {
    const hLabel = card.querySelector('.h-label');
    if (hLabel) hLabel.innerHTML = `📤 Propose a Trade &nbsp;<small style="font-weight:400;font-size:12px">${badge(myTid)} ${esc(activeT.name)} <button class="btn ghost" style="font-size:11px;padding:1px 7px;border:1px solid var(--line2)" data-act="controlTeam" data-tid="">Change team</button></small>`;
  }

  // Offer picker chips (my players)
  const myPlayers = squadPlayersOf(entry, myTid);
  setHTML($('#tradeOfferPick'), myPlayers.length
    ? myPlayers.map(x => `<span class="tp-chip${tradeState.offerIds.includes(x.p.id) ? ' selected' : ''}" data-act="toggleOffer" data-pid="${x.p.id}">${esc(x.p.n)} <span class="rm">×</span></span>`).join('')
    : '<span style="font-size:12px;color:var(--dim)">No players in your squad</span>');

  // Team picker
  const otherTeams = Object.keys(entry.squads).filter(t => t !== myTid);
  setHTML($('#tradeTeamPick'), otherTeams.map(tid => {
    const t = TEAM_BY_ID[tid]; if (!t) return '';
    const ai = isAiTeam(entry, tid);
    return `<button class="tt-btn${tradeState.selectedTeam === tid ? ' selected' : ''}${ai ? ' ai-team' : ''}" data-act="selectTradeTeam" data-tid="${tid}">${badge(tid)} ${esc(t.name)}${ai ? ' 🤖' : ''}</button>`;
  }).join(''));

  // AI note when an AI team is selected
  const aiSelected = tradeState.selectedTeam && isAiTeam(entry, tradeState.selectedTeam);
  const aiNoteEl = $('#tradeAiNote');
  if (aiNoteEl) {
    if (aiSelected) {
      aiNoteEl.style.display = '';
      aiNoteEl.textContent = '🤖 This is an AI team — your proposal will be auto-evaluated and responded to instantly based on player ratings and team needs.';
    } else {
      aiNoteEl.style.display = 'none';
    }
  }

  // Request picker (selected team's players)
  if (tradeState.selectedTeam) {
    const theirPlayers = squadPlayersOf(entry, tradeState.selectedTeam);
    setHTML($('#tradeRequestPick'), theirPlayers.length
      ? theirPlayers.map(x => `<span class="tp-chip${tradeState.requestIds.includes(x.p.id) ? ' selected' : ''}" data-act="toggleRequest" data-pid="${x.p.id}">${esc(x.p.n)} <span class="rm">×</span></span>`).join('')
      : '<span style="font-size:12px;color:var(--dim)">No players to request</span>');
  } else {
    setHTML($('#tradeRequestPick'), '<span style="font-size:12px;color:var(--dim)">Select a team first</span>');
  }

  // Hint
  const canSend = tradeState.offerIds.length > 0 && tradeState.selectedTeam && tradeState.requestIds.length > 0;
  const aiTarget = tradeState.selectedTeam && isAiTeam(entry, tradeState.selectedTeam);
  $('#tradeProposeHint').textContent = canSend
    ? `Ready to propose: ${tradeState.offerIds.length} player${tradeState.offerIds.length > 1 ? 's' : ''} → ${tradeState.requestIds.length} player${tradeState.requestIds.length > 1 ? 's' : ''}${aiTarget ? ' (AI will respond instantly)' : ''}`
    : 'Select players to offer, pick a team, then pick what you want.';
  const btn = $('#btnSendTrade'); if (btn) btn.disabled = !canSend;
}

/* AI evaluates a trade proposal and auto-accepts or declines it.
   Decision logic: accept if the total rating of received players >= offered players × threshold,
   also weighing role diversity and overseas balance. */
function aiRespondToProposal(histId, propId) {
  const entry = historyGet(histId);
  if (!entry) return;
  const prop = (entry.proposals || []).find(p => p.id === propId);
  if (!prop || prop.status !== 'pending') return;

  const aiTid = prop.toTeam;   // AI is the receiver
  const offered   = prop.offered.map(id => PMAP[id]).filter(Boolean);   // what human gives AI
  const requested = prop.requested.map(id => PMAP[id]).filter(Boolean); // what human wants from AI

  if (!offered.length || !requested.length) {
    proposalResolve(histId, propId, false);
    return;
  }

  // Sum of ratings
  const sumRating = arr => arr.reduce((a, p) => a + (p.r || 0), 0);
  const offeredRating   = sumRating(offered);
  const requestedRating = sumRating(requested);

  // AI accepts if the trade is fair (what it receives ≥ 90% of what it gives away)
  // AND it's not dumping a highly rated player (>88) for a lesser one
  const fairnessRatio = requestedRating > 0 ? offeredRating / requestedRating : 0;
  const starProtection = requested.some(p => (p.r || 0) >= 88) && offeredRating < requestedRating;

  // Role-need bonus: AI slightly favours accepting if it needs the offered role
  const aiSquad = Object.keys(entry.squads[aiTid] || {}).map(id => PMAP[+id]).filter(Boolean);
  const roleCounts = { B: 0, W: 0, A: 0, P: 0, S: 0 };
  aiSquad.forEach(p => { if (roleCounts[p.role] !== undefined) roleCounts[p.role]++; });
  const needBonus = offered.some(p => {
    const lo = { B: 5, W: 2, A: 4, P: 5, S: 3 }[p.role] || 4;
    return (roleCounts[p.role] || 0) < lo;
  }) ? 0.06 : 0;

  // Threshold: AI requires at least 90% value back (plus need bonus can nudge it)
  const threshold = 0.90 - needBonus;
  const accept = !starProtection && fairnessRatio >= threshold;

  // Small delay so it feels like the AI is "thinking"
  const delay = 800 + Math.floor(Math.random() * 1200);
  setTimeout(() => {
    const ok = proposalResolve(histId, propId, accept);
    if (!ok) return;
    const aiTeamName = (TEAM_BY_ID[aiTid] || {}).name || aiTid;
    if (accept) {
      toast(`🤖 <b>${esc(aiTeamName)}</b> accepted your trade! ✓`, 'good');
    } else {
      const reason = starProtection
        ? `protecting a star player`
        : `the offer wasn't valuable enough`;
      toast(`🤖 <b>${esc(aiTeamName)}</b> declined — ${reason}.`, 'warn');
    }
    renderTradeScreen();
  }, delay);
}

function renderReleasePicker(entry, myTid, open) {
  const wrap = $('#tradeReleasePick'); if (!wrap) return;
  const btn  = $('#btnRelease');
  if (!open) {
    setHTML(wrap, '<span style="font-size:12px;color:var(--dim)">Trade window is closed.</span>');
    if (btn) btn.disabled = true;
    return;
  }
  if (!myTid) {
    setHTML(wrap, '<span style="font-size:12px;color:var(--dim)">Select a team above first.</span>');
    if (btn) btn.disabled = true;
    return;
  }
  const myPlayers = squadPlayersOf(entry, myTid);
  setHTML(wrap, myPlayers.length
    ? myPlayers.map(x => `<span class="tp-chip${tradeState.releaseIds.includes(x.p.id) ? ' selected' : ''}" data-act="toggleRelease" data-pid="${x.p.id}">${esc(x.p.n)} <span class="rm">×</span></span>`).join('')
    : '<span style="font-size:12px;color:var(--dim)">No players</span>');
  if (btn) btn.disabled = tradeState.releaseIds.length === 0;
}

function renderProposalsList(entry, myTid, open) {
  const props = (entry.proposals || []).slice().reverse();
  if (!props.length) {
    setHTML($('#tradeProposalsList'), '<div class="prop-empty">No proposals yet.</div>');
    return;
  }
  setHTML($('#tradeProposalsList'), props.map(prop => {
    const fromT = TEAM_BY_ID[prop.fromTeam], toT = TEAM_BY_ID[prop.toTeam];
    const offNames = prop.offered.map(id => PMAP[id]?.n || id).join(', ');
    const reqNames = prop.requested.map(id => PMAP[id]?.n || id).join(', ');
    const isMeSender   = prop.fromTeam === myTid;
    const isMeReceiver = prop.toTeam   === myTid;
    const canAct    = prop.status === 'pending' && isMeReceiver && open;
    const canCancel = prop.status === 'pending' && isMeSender   && open;
    const time = new Date(prop.createdAt).toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
    return `<div class="prop-card">
      <div class="prop-header">
        ${badge(prop.fromTeam)} <span style="font-size:12px">→</span> ${badge(prop.toTeam)}
        <span class="prop-status ${prop.status}">${prop.status}</span>
        <span class="prop-direction" style="margin-left:auto">${esc(time)}</span>
      </div>
      <div class="prop-players">
        <div>Offering: <b>${esc(offNames)}</b></div>
        <div>Wants: <b>${esc(reqNames)}</b></div>
      </div>
      ${canAct ? `<div class="prop-actions">
        <button class="btn sm primary" data-act="acceptProp" data-pid="${prop.id}">✓ Accept</button>
        <button class="btn sm danger" data-act="declineProp" data-pid="${prop.id}">✕ Decline</button>
      </div>` : ''}
      ${canCancel ? `<div class="prop-actions"><button class="btn sm danger" data-act="cancelProp" data-pid="${prop.id}">Cancel proposal</button></div>` : ''}
    </div>`;
  }).join(''));
}

function renderTradeLog(entry) {
  const trades = (entry.trades || []).slice().reverse();
  if (!trades.length) { setHTML($('#tradeLog'), '<div class="tlog-empty">No trades completed yet.</div>'); return; }
  setHTML($('#tradeLog'), trades.map(t => {
    const time = new Date(t.at).toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
    let icon = '🔄', text = '';
    if (t.type === 'release') {
      const names = (t.players || []).map(id => PMAP[id]?.n || id).join(', ');
      icon = '🗑';
      text = `${badge(t.team)} released <b>${esc(names)}</b>`;
    } else {
      const off = (t.offered || []).map(id => PMAP[id]?.n || id).join(', ');
      const req = (t.requested || []).map(id => PMAP[id]?.n || id).join(', ');
      text = `${badge(t.fromTeam)} traded <b>${esc(off)}</b> → ${badge(t.toTeam)} for <b>${esc(req)}</b>`;
    }
    return `<div class="tlog-row"><span class="tlog-icon">${icon}</span><span class="tlog-text">${text}</span><span class="tlog-time">${esc(time)}</span></div>`;
  }).join(''));
}
function teamModal(tid) {
  const s = state, st = s.meta.settings, i = tInfo(s, tid), t = TEAM_BY_ID[tid], sold = s.sold || {};
  const rows = i.pl.sort((a, b) => b.r - a.r).map(p => `<div class="result-row"><span class="rnum">${p.r}</span><div><b>${esc(p.n)}</b><small>${ROLE_NAME[p.role]}${p.os ? ' · ' + p.nat : ''}</small></div><em>${fmt((sold[p.id] || {}).price || 0)}</em></div>`).join('');
  openModal(`<div class="modal-team-head" style="--c1:${t.c1};--c2:${t.c2}">${badge(tid, 'lg')}<div><h2>${t.name}</h2><small>${esc(teamLabel(s, tid).split('—')[1] || (i.t.bot ? 'AI franchise' : ''))}</small></div></div>
    <div class="squad-stat-row"><div><small>Purse left</small><b>${fmt(i.purse)}</b></div><div><small>Squad</small><b>${i.n}/${st.maxSquad}</b></div><div><small>Overseas</small><b>${i.os}/${st.maxOS}</b></div></div>
    <div class="modal-list">${rows || '<div class="empty">No players bought yet.</div>'}</div>`);
}
function rulesModal() {
  openModal(`<h2>How it works</h2><ul class="modal-rules">
  <li><b>Goal:</b> build the strongest squad within your purse. Each franchise starts with the purse set by the host (default ₹120 Cr).</li>
  <li><b>Bidding:</b> press <b>BID</b> to raise by the official IPL increment — ₹5 L (up to ₹1 Cr) · ₹10 L (₹1–2 Cr) · ₹20 L (₹2–5 Cr) · ₹25 L (above ₹5 Cr). Every bid resets the clock.</li>
  <li><b>Squad rules:</b> min/max squad size and an overseas cap apply. You must always keep ₹20L for each slot you still need to reach the minimum.</li>
  <li><b>Auto-bid:</b> set a limit in lakh and the game bids for you each time you’re outbid, up to that limit.</li>
  <li><b>Watchlist:</b> star players in “Up Next” to get an alert when they’re on the block.</li>
  <li><b>Sets:</b> Marquee → Batters → Keepers → All-rounders → Pacers → Spinners → Uncapped. Unsold players return in an <b>accelerated round</b>.</li>
  <li><b>AI franchises</b> value players by rating, squad needs and budget — and each has its own personality.</li>
  <li><b>Result:</b> each squad gets a rating from its best XI, depth and balance, then a full season is simulated.</li>
  <li><b>Host powers:</b> pause, sell-now, skip, end. If the host disconnects, another player takes over automatically.</li></ul>`);
}

/* ============================================================ EVENTS */
const actions = {
  solo: () => openModeFlow('solo'), create: () => openModeFlow('create'),
  pickmode: d => { ui.mode = d.mode; renderYears(); show('years'); },
  pickyear: d => { ui.year = +d.year; ui.retFilter = ''; renderRetentionScreen(); show('retention'); },
  backmode: () => show('mode'), backyears: () => show('years'), cancelmode: () => show('home'),
  filterRetTeam: d => {
    ui.retFilter = d.tid || '';
    const res = resolveRetentions(ui.mode, ui.year);
    renderRetFilterRow(res, ui.retFilter);
    applyRetFilter(res, ui.retFilter);
  },
  golobby: () => ui.flow === 'create' ? createRoom() : startSolo(),
  showret: showRetentions,
  join: () => joinRoom(), leave: () => { if (confirm('Leave this room?')) leaveRoom(); },
  rejoin: () => { const l = LS.get('last'); if (!l) return; if (l.solo) return toast('Solo games cannot be resumed after leaving', 'warn'); $('#nameInput').value = $('#nameInput').value || me.name; joinRoom(l.code); },
  rules: rulesModal, closemodal: closeModal,
  copylink: () => { const u = location.origin + location.pathname + '?room=' + state.meta.code; navigator.clipboard?.writeText(state.meta.solo ? 'Solo game' : u).then(() => toast('Invite link copied — code ' + state.meta.code), () => prompt('Copy this link', u)); },
  claim: d => claimTeam(d.t),
  addbot: d => store.update({ [`teams/${d.t}/bot`]: true, [`teams/${d.t}/off`]: null }),
  botoff: d => store.update({ [`teams/${d.t}/bot`]: null }),
  teamoff: d => store.update({ [`teams/${d.t}/off`]: true }),
  teamon: d => store.update({ [`teams/${d.t}/off`]: null }),
  fillbots: () => { const u = {}; TEAMS.forEach(t => { const x = state.teams[t.id] || {}; if (!x.owner && !x.off) u[`teams/${t.id}/bot`] = true; }); store.update(u); },
  clearbots: () => { const u = {}; TEAMS.forEach(t => u[`teams/${t.id}/bot`] = null); store.update(u); },
  start: startGame,
  settimer: d => { if (!isHost()) return; store.update({ 'meta/settings/timer': +d.v }); },
  bid: async (d) => {
    const s = state, c = s.cur, mt = myTeam(s); if (!c || !mt) return;
    const amt = +d.amt, p = PMAP[c.pid], err = canBid(s, mt, p, amt);
    if (err) return toast(err, 'warn');
    sfx.bid(); const ok = await placeBid(mt, amt); if (!ok) toast('Too late — you were outbid or time ran out', 'warn');
  },
  watch: d => toggleWatch(+d.p), watchcur: () => state.cur && toggleWatch(state.cur.pid),
  mview: d => { document.body.dataset.mview = d.v; $$('.mnav button').forEach(b => b.classList.toggle('on', b.dataset.v === d.v)); window.scrollTo(0, 0); },
  tab: d => {
    ui.tab = d.tab;
    $$('.auction-tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === d.tab));
    $$('[id^="tab-"]').forEach(b => b.classList.toggle('on', b.id === 'tab-' + d.tab));
    if (d.tab === 'activity') { actCount = 0; const ab = $('#actBadge'); if (ab) ab.textContent = '0'; }
    if (d.tab === 'settings') { const el = $('#chatAuction'); if (el) el.scrollTop = el.scrollHeight; }
  },
  teaminfo: d => teamModal(d.t),
  mute: () => { muted = !muted; LS.set('mute', muted); $('#btnMute').textContent = muted ? 'Sound off' : 'Sound on'; },
  react: d => { store.update({ ['react/' + me.uid]: { e: d.e, t: now(), n: me.name } }); },
  pause: () => store.tx('cur', c => { if (!c || c.state !== 'bidding') return; c.rem = Math.max(0, c.endsAt - now()); c.state = 'paused'; return c; }),
  resume: () => store.tx('cur', c => { if (!c || c.state !== 'paused') return; c.state = 'bidding'; c.endsAt = now() + (c.rem || 5000); c.openAt = Math.min(c.openAt, now()); return c; }),
  hammer: () => store.tx('cur', c => { if (!c || c.state !== 'bidding' || !c.bidder) return; c.endsAt = now(); return c; }),
  skip: () => store.tx('cur', c => { if (!c || (c.state !== 'bidding' && c.state !== 'paused')) return; c.bidder = null; c.endsAt = now(); c.state = 'bidding'; return c; }),
  endauction: () => { if (!isHost()) return; if (confirm('Complete the auction now and open the trade window?')) store.update({ 'meta/status': 'done' }); },
  share: () => navigator.clipboard?.writeText(resultsText(state)).then(() => toast('Results copied', 'good')),
  again: () => { const u = { 'meta/status': 'lobby', cur: null, unsold: null, sold: null, log: null, order: null, idx: 0, 'meta/seed': Math.floor(Math.random() * 2 ** 31) }; TEAMS.forEach(t => { u[`teams/${t.id}/on`] = false; u[`teams/${t.id}/sq`] = null; u[`teams/${t.id}/purse`] = state.meta.settings.purse; }); store.update(u); },
  // Dashboard
  dashboard: () => { renderDashboard(); show('dashboard'); },
  goHome:    () => show('home'),
  clearHistory: () => { if (confirm('Delete all auction history?')) { try { const h = historyLoad(); h.forEach(e => {}); localStorage.setItem(HIST_KEY, JSON.stringify([])); } catch {} renderDashboard(); } },
  deleteHistory: d => { if (!confirm('Delete this auction from history?')) return; const h = historyLoad().filter(e => e.id !== d.hid); historySave(h); renderDashboard(); },
  // Trade from results screen
  openTradeWindow: () => {
    const hid = ui._lastHistId;
    if (!hid) return toast('No auction history found', 'warn');
    openTradeScreen(hid);
  },
  // Trade from auction screen (post-auction)
  openTradeFromAuction: () => {
    const hid = ui._lastHistId;
    if (!hid) return toast('Finish the auction first', 'warn');
    openTradeScreen(hid);
  },
  backToDash: () => { if (tradeState.timerInterval) clearInterval(tradeState.timerInterval); renderDashboard(); show('dashboard'); },
  // Squad accordion toggle
  toggleSquad: d => {
    const card = document.getElementById('tscard-' + d.tid);
    if (card) card.classList.toggle('open');
  },
  // Trade propose
  toggleOffer: d => {
    const pid = +d.pid;
    tradeState.offerIds = tradeState.offerIds.includes(pid) ? tradeState.offerIds.filter(x => x !== pid) : [...tradeState.offerIds, pid];
    renderProposeForm(historyGet(tradeState.histId), tradeState.myTeam, isTradeOpen(historyGet(tradeState.histId)));
  },
  selectTradeTeam: d => {
    tradeState.selectedTeam = d.tid; tradeState.requestIds = [];
    renderProposeForm(historyGet(tradeState.histId), tradeState.myTeam, isTradeOpen(historyGet(tradeState.histId)));
  },
  controlTeam: d => {
    // Let spectator (or anyone) take control of a team for trading
    // d.tid === '' means "change team" (go back to picker)
    tradeState.myTeam = d.tid || null;
    tradeState.offerIds = [];
    tradeState.requestIds = [];
    tradeState.releaseIds = [];
    tradeState.selectedTeam = null;
    renderTradeScreen();
  },
  toggleRequest: d => {
    const pid = +d.pid;
    tradeState.requestIds = tradeState.requestIds.includes(pid) ? tradeState.requestIds.filter(x => x !== pid) : [...tradeState.requestIds, pid];
    renderProposeForm(historyGet(tradeState.histId), tradeState.myTeam, isTradeOpen(historyGet(tradeState.histId)));
  },
  sendTrade: () => {
    const { histId, myTeam, selectedTeam, offerIds, requestIds } = tradeState;
    if (!offerIds.length || !selectedTeam || !requestIds.length) return toast('Select players and a team first', 'warn');
    const prop = proposalCreate(histId, myTeam, selectedTeam, [...offerIds], [...requestIds]);
    if (!prop) return toast('Could not create proposal', 'bad');
    tradeState.offerIds = []; tradeState.requestIds = []; tradeState.selectedTeam = null;
    // If the target team is AI, auto-respond
    const entry = historyGet(histId);
    if (entry && isAiTeam(entry, selectedTeam)) {
      toast('📨 Proposal sent to AI team — waiting for response…', '');
      aiRespondToProposal(histId, prop.id);
    } else {
      toast('Proposal sent!', 'good');
    }
    renderTradeScreen();
  },
  acceptProp: d => {
    const ok = proposalResolve(tradeState.histId, d.pid, true);
    if (ok) toast('Trade accepted! ✓', 'good'); else toast('Could not accept', 'warn');
    renderTradeScreen();
  },
  declineProp: d => {
    proposalResolve(tradeState.histId, d.pid, false);
    toast('Proposal declined.', '');
    renderTradeScreen();
  },
  cancelProp: d => {
    proposalResolve(tradeState.histId, d.pid, false);
    toast('Proposal cancelled.', '');
    renderTradeScreen();
  },
  // Release
  toggleRelease: d => {
    const pid = +d.pid;
    tradeState.releaseIds = tradeState.releaseIds.includes(pid) ? tradeState.releaseIds.filter(x => x !== pid) : [...tradeState.releaseIds, pid];
    renderReleasePicker(historyGet(tradeState.histId), tradeState.myTeam, isTradeOpen(historyGet(tradeState.histId)));
  },
  releasePlayers: () => {
    if (!tradeState.releaseIds.length) return toast('Select players to release first', 'warn');
    const names = tradeState.releaseIds.map(id => PMAP[id]?.n || id).join(', ');
    if (!confirm(`Release ${names} from your squad? This cannot be undone.`)) return;
    proposalRelease(tradeState.histId, tradeState.myTeam, [...tradeState.releaseIds]);
    tradeState.releaseIds = [];
    toast('Players released.', 'good');
    renderTradeScreen();
  },
  closeTradeNow: () => {
    if (!confirm('Close the trade window early? No more trades can be proposed.')) return;
    closeTradeWindow(tradeState.histId);
    renderTradeScreen();
    if (tradeState.timerInterval) clearInterval(tradeState.timerInterval);
    $('#tradeTimer').textContent = 'CLOSED';
  },

  // ── Live in-auction trade actions ──────────────────────────────────
  ltControlTeam: d => {
    liveTrade.myTeam = d.tid || null;
    ltReset();
    if (state) renderTradeTab(state);
  },
  ltToggleSquad: d => {
    const card = document.getElementById('ltscard-' + d.tid);
    if (card) card.classList.toggle('open');
  },
  ltToggleOffer: d => {
    const pid = +d.pid;
    liveTrade.offerIds = liveTrade.offerIds.includes(pid)
      ? liveTrade.offerIds.filter(x => x !== pid)
      : [...liveTrade.offerIds, pid];
    if (state) renderTradeTab(state);
  },
  ltSelectTeam: d => {
    liveTrade.selectedTeam = d.tid;
    liveTrade.requestIds   = [];
    if (state) renderTradeTab(state);
  },
  ltToggleRequest: d => {
    const pid = +d.pid;
    liveTrade.requestIds = liveTrade.requestIds.includes(pid)
      ? liveTrade.requestIds.filter(x => x !== pid)
      : [...liveTrade.requestIds, pid];
    if (state) renderTradeTab(state);
  },
  ltToggleRelease: d => {
    const pid = +d.pid;
    liveTrade.releaseIds = liveTrade.releaseIds.includes(pid)
      ? liveTrade.releaseIds.filter(x => x !== pid)
      : [...liveTrade.releaseIds, pid];
    if (state) renderTradeTab(state);
  },
  ltSendTrade: () => {
    const s = state; if (!s) return;
    const { myTeam, selectedTeam, offerIds, requestIds } = liveTrade;
    if (!offerIds.length || !selectedTeam || !requestIds.length)
      return toast('Select players and a team first', 'warn');

    // Collect the prices so AI responder (and log) can see them
    const offeredPrices   = {};
    const requestedPrices = {};
    offerIds.forEach(pid   => { offeredPrices[pid]   = (s.teams[myTeam]?.sq||{})[pid]   || 0; });
    requestIds.forEach(pid => { requestedPrices[pid] = (s.teams[selectedTeam]?.sq||{})[pid] || 0; });

    const propId = now() + '_' + Math.random().toString(36).slice(2, 6);
    const prop = {
      id: propId, fromTeam: myTeam, toTeam: selectedTeam,
      offered: [...offerIds], requested: [...requestIds],
      offeredPrices, requestedPrices,
      status: 'pending', createdAt: now(),
    };

    store.update({ [`tradeProposals/${propId}`]: prop });
    ltReset();

    if (ltIsAi(s, selectedTeam)) {
      toast('📨 Proposal sent to AI team — waiting for response…', '');
      ltAiRespond(s, prop);
    } else {
      toast('Proposal sent!', 'good');
    }
    renderTradeTab(s);
  },
  ltAccept: d => {
    const s = state; if (!s) return;
    const prop = (s.tradeProposals || {})[d.pid];
    if (!prop || prop.status !== 'pending') return toast('Proposal no longer active', 'warn');
    // Swap squads in live state
    const upd = {};
    prop.offered.forEach(pid => {
      upd[`teams/${prop.fromTeam}/sq/${pid}`] = null;
      upd[`teams/${prop.toTeam}/sq/${pid}`]   = prop.offeredPrices?.[pid] || 0;
    });
    prop.requested.forEach(pid => {
      upd[`teams/${prop.toTeam}/sq/${pid}`]   = null;
      upd[`teams/${prop.fromTeam}/sq/${pid}`] = prop.requestedPrices?.[pid] || 0;
    });
    upd[`tradeProposals/${d.pid}/status`]     = 'accepted';
    upd[`tradeProposals/${d.pid}/resolvedAt`] = now();
    upd[`tradeDone/${d.pid}`] = { ...prop, status:'accepted', at: now() };
    store.update(upd);
    toast('Trade accepted! ✓', 'good');
  },
  ltDecline: d => {
    store.update({
      [`tradeProposals/${d.pid}/status`]:     'declined',
      [`tradeProposals/${d.pid}/resolvedAt`]: now(),
    });
    toast('Proposal declined.', '');
  },
  ltCancel: d => {
    store.update({
      [`tradeProposals/${d.pid}/status`]:     'declined',
      [`tradeProposals/${d.pid}/resolvedAt`]: now(),
    });
    toast('Proposal cancelled.', '');
  },
  ltRelease: () => {
    const s = state; if (!s) return;
    const { myTeam, releaseIds } = liveTrade;
    if (!releaseIds.length) return toast('Select players to release first', 'warn');
    const names = releaseIds.map(id => PMAP[id]?.n || id).join(', ');
    if (!confirm(`Release ${names}? This cannot be undone.`)) return;
    const upd = {};
    releaseIds.forEach(pid => { upd[`teams/${myTeam}/sq/${pid}`] = null; });
    const relId = now() + '_rel';
    upd[`tradeDone/${relId}`] = { id: relId, type:'release', team: myTeam, players:[...releaseIds], at: now() };
    store.update(upd);
    liveTrade.releaseIds = [];
    toast('Players released.', 'good');
  },
};
function toggleWatch(id) { ui.watch.has(id) ? ui.watch.delete(id) : ui.watch.add(id); LS.set('watch', [...ui.watch]); if (state) onState(state); }

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) { if (e.target.id === 'modal') closeModal(); return; }
  e.stopPropagation(); const fn = actions[el.dataset.act]; if (fn) fn(el.dataset, e);
});
document.addEventListener('change', e => {
  const el = e.target.closest('[data-set]'); if (!el || !isHost()) return;
  let v = el.type === 'checkbox' ? el.checked : el.value; if (el.dataset.num) v = Number(v);
  const upd = { ['meta/settings/' + el.dataset.set]: v };
  if (el.dataset.set === 'minSquad' && v > state.meta.settings.maxSquad) upd['meta/settings/maxSquad'] = v;
  if (el.dataset.set === 'maxSquad' && v < state.meta.settings.minSquad) upd['meta/settings/minSquad'] = v;
  store.update(upd);
});
document.addEventListener('submit', e => {
  const f = e.target.closest('[data-chat]'); if (!f) return; e.preventDefault();
  const inp = f.querySelector('input'), m = inp.value.trim().slice(0, 140); if (!m || !state) return; inp.value = '';
  store.update({ ['chat/' + logKey()]: { t: now(), u: me.uid, n: me.name, tm: myTeam(state) || null, m } });
});
$('#autoMax').addEventListener('input', e => { ui.auto = Math.max(0, Number(e.target.value) || 0); if (state && state.cur) renderActions(state); });
$('#codeInput').addEventListener('input', e => e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''));
$('#codeInput').addEventListener('keydown', e => { if (e.key === 'Enter') joinRoom(); });
$('#nameInput').addEventListener('keydown', e => { if (e.key === 'Enter') openModeFlow('solo'); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  if (e.code === 'Space' && state && state.meta.status === 'live' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); const b = $('#btnBid'); if (!b.disabled) b.click(); }
});

/* ============================================================ BOOT */
function refreshHome() {
  $('#nameInput').value = me.name;
  const last = LS.get('last'); $('#btnRejoin').hidden = !(last && !last.solo && roomExists(last.code));
  $('#fbStatus').innerHTML = 'Rooms are stored in this browser. Open a second tab or window to play against a friend on the same device.';
  $('#btnMute').textContent = muted ? 'Sound off' : 'Sound on';
}
document.body.dataset.mview = 'auction';
cleanOldRooms(); refreshHome();
const qs = new URLSearchParams(location.search).get('room');
if (qs) { $('#codeInput').value = qs.toUpperCase().slice(0, 5); if (me.name) setTimeout(() => joinRoom(qs), 300); else toast('Enter your name and press Join', 'good'); }
window.__ipl = { get state() { return state; }, actions, PLAYERS };   // handy for debugging in the console
})();