(() => {
  'use strict';
  const M = window.PixieSamplePicker, $ = id => document.getElementById(id);
  const panel = $('sample-picker');
  if (!M || !panel) return;
  const q = $('sample-query'), select = $('sample-select'), status = $('sample-status'), retry = $('sample-retry');
  const detail = $('sample-detail'), reviewed = $('sample-reviewed'), preview = $('sample-record'), save = $('sample-save');
  let catalog = null, loading = false, selected = '';
  const baseOption = () => new Option('Choose a result','');
  function clearDetail() {
    selected = ''; detail.hidden = true; reviewed.checked = false; preview.value = '';
    save.disabled = true; $('sample-source').removeAttribute('href');
  }
  function renderMatches() {
    const results = M.find(catalog, q.value);
    const prior = selected;
    select.replaceChildren(baseOption(), ...results.map(row => new Option(row.title + ' — ' + row.contributors.join(', '), row.id)));
    select.disabled = results.length === 0;
    if (results.some(row => row.id === prior)) select.value = prior;
    else clearDetail();
    status.textContent = results.length
      ? results.length + ' recordings match. Choose one to view the source and credits.'
      : 'No matching recordings. Try a different title, creator or subject.';
  }
  function updateRecord() {
    if (!selected) return;
    preview.value = JSON.stringify(M.record(catalog, selected, reviewed.checked), null, 2);
    save.disabled = !reviewed.checked;
  }
  async function loadCatalog() {
    if (loading || catalog) return;
    loading = true; retry.hidden = true; status.textContent = 'Loading the local metadata snapshot…';
    try {
      const response = await fetch('./data/citizen-dj-fma.json', { credentials:'omit' });
      if (!response.ok) throw Error('Catalogue unavailable');
      catalog = M.readCatalog(await response.json()); q.disabled = false; renderMatches();
    } catch {
      catalog = null; status.textContent = 'The local snapshot is unavailable. Retry or browse the official Citizen DJ collection below.';
      retry.hidden = false; q.disabled = true; select.disabled = true; clearDetail();
    } finally { loading = false; }
  }
  panel.addEventListener('toggle', () => { if (panel.open) loadCatalog(); });
  retry.addEventListener('click', loadCatalog);
  q.addEventListener('input', () => { if (catalog) renderMatches(); });
  select.addEventListener('change', () => {
    clearDetail();
    const row = catalog?.find(item => item.id === select.value);
    if (!row) return;
    selected = row.id; detail.hidden = false;
    $('sample-title').textContent = row.title;
    $('sample-credit').textContent = M.credit(row);
    $('sample-subjects').textContent = row.subjects.length ? 'Subjects: ' + row.subjects.join(', ') : 'No subjects supplied.';
    $('sample-source').href = M.itemUrl(row.id);
    updateRecord();
  });
  reviewed.addEventListener('change', updateRecord);
  $('sample-clear').addEventListener('click', () => { clearDetail(); select.value = ''; select.focus(); });
  save.addEventListener('click', () => {
    if (!selected || !reviewed.checked) return;
    const url = URL.createObjectURL(new Blob([preview.value + '\n'], { type:'application/json' }));
    const link = document.createElement('a'); link.href = url; link.download = selected + '-source.json';
    document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url),1000);
    status.textContent = 'Source record download requested. Confirm the file is in Files.';
  });
  $('reset-yes')?.addEventListener('click', () => {
    clearDetail(); q.value = ''; if (catalog) renderMatches();
    panel.open = false;
  });
  // If restored by browser history while open, do not require an extra toggle.
  if (panel.open) loadCatalog();
})();
