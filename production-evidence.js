/* Local file review only: no writes to project, network or browser storage. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else { root.PixieProductionEvidence = api; api.bind(document); }
})(globalThis, function () {
  'use strict';
  const LIMIT = 5 * 1024 * 1024;
  const isObject = x => x !== null && typeof x === 'object' && !Array.isArray(x);
  const nonempty = x => typeof x === 'string' && x.trim().length > 0;
  const require = (ok, message) => { if (!ok) throw Error(message); };
  const locked = ['name','power','secondary','limit','identity','origin','alter','visual'];
  const mandatory = ['name','inspiration','issue','power','limit','identity','origin','alter','visual','source','foil','choice','beats','medium','deliverables','excluded','acceptance','access','rights','reviewer'];
  function inspect(text) {
    require(typeof text === 'string' && text.length <= LIMIT, 'File exceeds review size limit.');
    let r; try { r = JSON.parse(text); } catch (_) { throw Error('Invalid JSON.'); }
    require(isObject(r), 'Expected a production record.');
    let lines, filename;
    if (r.schema === 'loptr-character-sketchpad-v1') {
      require(isObject(r.fields) && isObject(r.baseline) && isObject(r.assessment), 'Sketchpad fields, baseline and assessment required.');
      require(Object.values(r.fields).concat(Object.values(r.baseline)).every(v => typeof v === 'string' && v.length <= 16000), 'Invalid Sketchpad field or baseline.');
      require(isObject(r.budget) && ['hours','rate','external','cap'].every(k => r.budget[k] === null || (typeof r.budget[k] === 'number' && Number.isFinite(r.budget[k]) && r.budget[k] >= 0 && r.budget[k] <= 100000000)), 'Invalid budget.');
      require(nonempty(r.assessment.status) && ['missing','changes','flags'].every(k => Array.isArray(r.assessment[k])) && r.assessment.human_approval === false, 'Expected a review-only assessment, not approval.');
      const missing = mandatory.filter(k => !nonempty(r.fields[k]));
      const changes = locked.filter(k => nonempty(r.baseline[k]) && r.baseline[k].trim() !== (r.fields[k] || '').trim());
      lines = ['Character Sketchpad · REVIEW REQUIRED', 'Source ledger and rights entries: ' + (nonempty(r.fields.source) && nonempty(r.fields.rights) ? 'present, not independently verified' : 'incomplete'), 'Required fields missing: ' + missing.length, 'Baseline differences: ' + changes.length, 'Reported assessment flags: ' + r.assessment.flags.length, 'Production approval is not granted by this review.'];
      filename = 'review-character-sketchpad.json';
    } else if (r.schema === 'open-story-atlas-club-cotton-v1') {
      require(r.production_gate === 'REVIEW_REQUIRED' && r.evidence_consistency === 'pass', 'Expected Atlas consistency evidence with production review still required.');
      require(isObject(r.source) && nonempty(r.source.collected_utc) && nonempty(r.source.source_type) && isObject(r.source.fingerprints_sha256) && Object.keys(r.source.fingerprints_sha256).length > 0 && Object.values(r.source.fingerprints_sha256).every(v=>typeof v === 'string' && /^[a-f0-9]{64}$/i.test(v)), 'Atlas provenance or fingerprints missing.');
      require(isObject(r.historical_atlas_review) && isObject(r.original_screenplay_outline) && Array.isArray(r.original_screenplay_outline.episodes) && isObject(r.club_cotton_draft) && Array.isArray(r.club_cotton_draft.rooms) && isObject(r.spatial) && Array.isArray(r.spatial.routes) && isObject(r.spatial.negative_control), 'Atlas narrative or spatial review evidence missing.');
      require(Array.isArray(r.gates) && r.gates.length > 0 && r.gates.every(g=>isObject(g)&&nonempty(g.id)&&nonempty(g.detail)&&['review_required','unverified'].includes(g.state)) && Array.isArray(r.limitations) && r.limitations.every(nonempty), 'Atlas review gates or limitations missing.');
      lines = ['Story Atlas · REVIEW REQUIRED', 'Imported report claims consistency pass; fingerprints are not independently verified.', 'Spatial routes reported: ' + r.spatial.routes.length, 'Unresolved review gates: ' + r.gates.length, 'Live export, engine replay, rights, native accessibility and production clearance are not verified by file import.'];
      filename = 'review-story-atlas.json';
    } else throw Error('Unsupported production record schema.');
    return { lines, filename, original: text };
  }
  function bind(doc) {
    const input = doc.getElementById('production-evidence-file');
    if (!input) return;
    const status = doc.getElementById('production-evidence-status'), save = doc.getElementById('production-evidence-download'), clear = doc.getElementById('production-evidence-clear');
    let review = null, revision = 0;
    function reset(message) { revision++; review = null; input.value = ''; save.disabled = true; clear.disabled = true; status.textContent = message; }
    input.addEventListener('change', async () => {
      const file = input.files[0], token = ++revision;
      review = null; save.disabled = true; clear.disabled = false;
      status.textContent = 'Reviewing locally…';
      if (!file) { reset('No file selected.'); return; }
      try {
        require(file.size <= LIMIT, 'File exceeds 5 MiB review limit.');
        const next = inspect(await file.text());
        if (token !== revision) return;
        review = next; status.textContent = next.lines.join('\n'); save.disabled = false;
      } catch (e) { if (token === revision) status.textContent = e.message; }
    });
    clear.addEventListener('click', ()=>reset('Local review cleared.'));
    doc.getElementById('creator-disconnect')?.addEventListener('click', ()=>reset('Local review cleared.'));
    doc.getElementById('reset-yes')?.addEventListener('click', ()=>reset('Local review cleared.'));
    save.addEventListener('click', () => {
      if (!review) return;
      const url = URL.createObjectURL(new Blob([review.original], {type:'application/json'}));
      const link = doc.createElement('a'); link.href = url; link.download = review.filename; link.click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
      status.textContent = review.lines.join('\n') + '\nDownload requested; check Files. No server save.';
    });
  }
  return { inspect, bind };
});
