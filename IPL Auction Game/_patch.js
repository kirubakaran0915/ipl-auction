// One-off patcher: sync js/app.js changes into script.js
// Run with: node _patch.js  then delete this file.
const fs = require('fs');
const path = require('path');

let bundle = fs.readFileSync('script.js', 'utf8');
const app   = fs.readFileSync(path.join('js','app.js'), 'utf8');

// ── Helper: splice a function out of `src` by name ────────────────────────
// Finds "function NAME(" (or "NAME: (" for actions), returns the full body.
function extractFn(src, startStr) {
  const idx = src.indexOf(startStr);
  if (idx < 0) throw new Error('Not found in source: ' + startStr);
  // walk forward counting braces to find end of function/block
  let depth = 0, i = idx, started = false;
  while (i < src.length) {
    if (src[i] === '{') { depth++; started = true; }
    else if (src[i] === '}') { depth--; if (started && depth === 0) { return src.substring(idx, i + 1); } }
    i++;
  }
  throw new Error('Could not find closing brace for: ' + startStr);
}

// ── 1. Functions: retentionsHtml, renderRetFilterRow, applyRetFilter,
//       renderRetentionScreen ─────────────────────────────────────────────

// Find the old block in bundle: from "function retentionsHtml(" to end of "function renderRetentionScreen(...}"
const bundleRetStart = bundle.indexOf('function retentionsHtml(res)');
const bundleRetEnd   = bundle.indexOf('function showRetentions(');
if (bundleRetStart < 0 || bundleRetEnd < 0) throw new Error('Could not locate retentionsHtml block in bundle');
const bundleOldBlock = bundle.substring(bundleRetStart, bundleRetEnd);

// Extract the new versions from js/app.js
const retHtmlFn        = extractFn(app, 'function retentionsHtml(');
const retFilterRowFn   = extractFn(app, 'function renderRetFilterRow(');
const applyRetFilterFn = extractFn(app, 'function applyRetFilter(');
const renderRetFn      = extractFn(app, 'function renderRetentionScreen(');

const newBlock = retHtmlFn + '\n' + retFilterRowFn + '\n' + applyRetFilterFn + '\n' + renderRetFn + '\n';
bundle = bundle.substring(0, bundleRetStart) + newBlock + bundle.substring(bundleRetEnd);
console.log('Block 1 (retentionsHtml + renderRetentionScreen) replaced OK');

// ── 2. pickyear action line ──────────────────────────────────────────────
const OLD_PICKYEAR = "pickyear: d => { ui.year = +d.year; renderRetentionScreen(); show('retention'); },";
const NEW_PICKYEAR = "pickyear: d => { ui.year = +d.year; ui.retFilter = ''; renderRetentionScreen(); show('retention'); },";
if (bundle.includes(OLD_PICKYEAR)) {
  bundle = bundle.replace(OLD_PICKYEAR, NEW_PICKYEAR);
  console.log('pickyear action updated OK');
} else {
  console.warn('pickyear line not found — may already be patched');
}

// ── 3. backmode/filterRetTeam action block ───────────────────────────────
const OLD_BACKMODE = "backmode: () => show('mode'), backyears: () => show('years'), cancelmode: () => show('home'),";
const NEW_BACKMODE = `backmode: () => show('mode'), backyears: () => show('years'), cancelmode: () => show('home'),
  filterRetTeam: d => {
    ui.retFilter = d.tid || '';
    const res = resolveRetentions(ui.mode, ui.year);
    renderRetFilterRow(res, ui.retFilter);
    applyRetFilter(res, ui.retFilter);
  },`;
if (bundle.includes(OLD_BACKMODE)) {
  bundle = bundle.replace(OLD_BACKMODE, NEW_BACKMODE);
  console.log('filterRetTeam action injected OK');
} else {
  console.warn('backmode line not found — may already be patched');
}

fs.writeFileSync('script.js', bundle, 'utf8');
console.log('script.js written successfully.');
