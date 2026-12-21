/* Auction formats & seasons (2008-2027), driven by the real data in js/seasons.js
   (generated from assets/*.csv).  Mega = 2008, 2011, 2014, 2018, 2022, 2025. Everything else was a mini auction.
   Retained = the squad each franchise took into that auction; pool = players who actually went under the hammer. */
const MEGA_YEARS = [2025, 2022, 2018, 2014, 2011, 2008];
const MINI_YEARS = [2027, 2026, 2024, 2023, 2021, 2020, 2019, 2017, 2016, 2015, 2013, 2012, 2010, 2009];
const seasonPurse = y => (SEASONS[y] || SEASONS[2025]).purse;
const teamPlays = (id, year) => !SEASONS[year] || SEASONS[year].teams.includes(id);

/* Resolve a (mode, year) into: lists {teamId:[{id,price}]}, excl (retained ids), pool (ids auctioned),
   deduct (mega retention prices come out of the purse; in minis the squad is already paid for). */
function resolveRetentions(mode, year) {
  applySeason(year);
  const S = SEASONS[year], lists = {}, excl = new Set();
  for (const t of TEAMS.filter(t => teamPlays(t.id, year))) {
    lists[t.id] = (S.ret[t.id] || []).filter(x => PMAP[x[0]]).map(x => ({ id: x[0], price: x[1] }));
    lists[t.id].forEach(x => excl.add(x.id));
  }
  return { lists, excl, pool: S.pool.filter(id => PMAP[id] && !excl.has(id)), missing: [], deduct: S.mode === 'mega' };
}
