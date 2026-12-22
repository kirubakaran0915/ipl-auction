/* ============================================================
   TRADE WINDOW + DASHBOARD DATA LAYER
   All data lives in localStorage so both solo and room games work.
   ============================================================ */

/* ---- History ---- */
const HIST_KEY = 'ipl_history';
function historyLoad() { try { return JSON.parse(localStorage.getItem(HIST_KEY)) || []; } catch { return []; } }
function historySave(h) { try { localStorage.setItem(HIST_KEY, JSON.stringify(h.slice(0, 50))); } catch {} }

/* Call this when auction ends (status → done).
   Serialises the minimal data needed to show the dashboard card + run the trade window. */
function saveAuctionToHistory(s) {
  if (!s || !s.meta) return;
  const id = s.meta.code + '_' + (s.meta.startedAt || Date.now());
  const h = historyLoad();
  if (h.some(e => e.id === id)) return id;

  const st = s.meta.settings;
  // Flatten squads: { teamId: { playerId: priceLakh } }
  const squads = {};
  TEAMS.forEach(t => {
    const ts = s.teams[t.id] || {};
    if (ts.on) squads[t.id] = { ...ts.sq };
  });

  h.unshift({
    id,
    code:       s.meta.code,
    solo:       s.meta.solo,
    mode:       s.meta.mode,
    year:       s.meta.year,
    createdAt:  s.meta.startedAt || Date.now(),
    myTeam:     _histMyTeam(s),
    squads,
    owners:     _histOwners(s),
    purses:     Object.fromEntries(TEAMS.map(t => [t.id, (s.teams[t.id] || {}).purse || 0])),
    tradeOpen:  true,
    tradeExpiry: Date.now() + 30 * 60 * 1000,     // 30 min window
    trades:     [],                                // completed trades
    proposals:  []                                 // pending proposals
  });
  historySave(h);
  return id;
}
function _histMyTeam(s) {
  // detect the human's team from members
  const uid = typeof me !== 'undefined' ? me.uid : null;
  if (!uid) return null;
  const t = TEAMS.find(t => { const ts = (s.teams || {})[t.id]; return ts && ts.owner === uid; });
  return t ? t.id : null;
}
function _histOwners(s) {
  // record which teamIds had a real human owner (uid → teamId mapping, stored as teamId → true)
  const owners = {};
  TEAMS.forEach(t => {
    const ts = (s.teams || {})[t.id];
    if (ts && ts.owner) owners[t.id] = true;
  });
  return owners;
}

function historyGet(id) { return historyLoad().find(e => e.id === id) || null; }
function historyUpdate(id, patch) {
  const h = historyLoad();
  const idx = h.findIndex(e => e.id === id);
  if (idx < 0) return;
  Object.assign(h[idx], patch);
  historySave(h);
  return h[idx];
}
function isTradeOpen(entry) {
  if (!entry) return false;
  if (!entry.tradeOpen) return false;
  return Date.now() < entry.tradeExpiry;
}

/* ---- Proposals ---- */
/* A proposal: { id, fromTeam, toTeam, offeredPlayerIds[], requestedPlayerIds[], status, createdAt, resolvedAt } */
function proposalCreate(histId, fromTeam, toTeam, offered, requested) {
  const entry = historyGet(histId); if (!entry) return null;
  const prop = {
    id: Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    fromTeam, toTeam,
    offered,       // array of player ids fromTeam offers
    requested,     // array of player ids fromTeam wants from toTeam
    status: 'pending',
    createdAt: Date.now()
  };
  entry.proposals = [...(entry.proposals || []), prop];
  historyUpdate(histId, { proposals: entry.proposals });
  return prop;
}
function proposalResolve(histId, propId, accept) {
  const entry = historyGet(histId); if (!entry) return false;
  const props = entry.proposals || [];
  const prop = props.find(p => p.id === propId);
  if (!prop || prop.status !== 'pending') return false;

  prop.status = accept ? 'accepted' : 'declined';
  prop.resolvedAt = Date.now();

  if (accept) {
    // Swap players between squads
    const squads = entry.squads;
    prop.offered.forEach(pid => {
      const price = squads[prop.fromTeam]?.[pid];
      delete squads[prop.fromTeam][pid];
      if (!squads[prop.toTeam]) squads[prop.toTeam] = {};
      squads[prop.toTeam][pid] = price || 0;
    });
    prop.requested.forEach(pid => {
      const price = squads[prop.toTeam]?.[pid];
      delete squads[prop.toTeam][pid];
      if (!squads[prop.fromTeam]) squads[prop.fromTeam] = {};
      squads[prop.fromTeam][pid] = price || 0;
    });
    entry.trades = [...(entry.trades || []), { ...prop, type: 'trade', at: Date.now() }];
    historyUpdate(histId, { proposals: props, squads, trades: entry.trades });
  } else {
    historyUpdate(histId, { proposals: props });
  }
  return true;
}
function proposalRelease(histId, teamId, playerIds) {
  // Release player(s) — no swap, just drop them from squad
  const entry = historyGet(histId); if (!entry) return;
  const squads = entry.squads;
  playerIds.forEach(pid => { if (squads[teamId]) delete squads[teamId][pid]; });
  entry.trades = [...(entry.trades || []), { id: Date.now() + '_rel', type: 'release', team: teamId, players: playerIds, at: Date.now() }];
  historyUpdate(histId, { squads, trades: entry.trades });
}

/* Close the trade window early */
function closeTradeWindow(histId) { historyUpdate(histId, { tradeOpen: false }); }

/* Auto-expire: call on page load / screen-trade open */
function maybeExpireTrade(histId) {
  const e = historyGet(histId);
  if (e && e.tradeOpen && Date.now() >= e.tradeExpiry) {
    historyUpdate(histId, { tradeOpen: false });
    return true;
  }
  return false;
}
