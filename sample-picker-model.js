/* Citizen DJ metadata, not audio or a live rights determination. */
(function(root) {
  'use strict';
  const SOURCE = 'https://citizen-dj.labs.loc.gov';
  const COLLECTION = SOURCE + '/loc-fma/use/';
  const COMMIT = '216bda2dc80b4ec53b3d279d67923eea020dcce7';
  const BLOB = 'ba442a8a541ba987a399b64baf9df1dd5c84cd73';
  const METADATA = 'https://github.com/LibraryOfCongress/citizen-dj/blob/' + COMMIT + '/data/metadata/loc-fma.json';
  const RIGHTS = 'Citizen DJ identifies the selected Free Music Archive subset as public-domain-dedicated by the creators; attribution is recommended. Verify the item and actual use separately.';
  const string = (v, max) => typeof v === 'string' && v.length > 0 && v.length <= max;
  const idValid = id => /^fma-\d{1,12}$/.test(id);
  function readCatalog(source) {
    if (!source || source.schema !== 'pixie-citizen-dj-catalog/v1' || source.collection !== 'loc-fma' ||
      source.upstreamCommit !== COMMIT || source.upstreamBlob !== BLOB || !Array.isArray(source.items) ||
      source.items.length !== 132) throw Error('Unrecognized Citizen DJ metadata snapshot');
    const ids = new Set();
    return source.items.map(row => {
      if (!row || typeof row.id !== 'string' || !idValid(row.id) || ids.has(row.id) ||
        !string(row.title, 160) || !Array.isArray(row.contributors) || row.contributors.length < 1 ||
        row.contributors.length > 10 || row.contributors.some(v => !string(v, 160)) ||
        !Array.isArray(row.subjects) || row.subjects.length > 20 || row.subjects.some(v => !string(v, 80))) {
        throw Error('Invalid Citizen DJ metadata row');
      }
      ids.add(row.id);
      return Object.freeze({ id: row.id, title: row.title, contributors: Object.freeze([...row.contributors]),
        subjects: Object.freeze([...row.subjects]) });
    });
  }
  const fold = value => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().trim();
  function find(catalog, query='') {
    const terms = fold(String(query).slice(0,160)).split(/\s+/).filter(Boolean);
    return catalog.filter(item => {
      const fields = fold([item.title, ...item.contributors, ...item.subjects].join(' '));
      return terms.every(term => fields.includes(term));
    }).sort((a,b) => a.title.localeCompare(b.title) || a.id.localeCompare(b.id));
  }
  function itemUrl(id) {
    if (typeof id !== 'string' || !idValid(id)) throw Error('Invalid source identity');
    return SOURCE + '/items/loc-fma/' + id + '/';
  }
  function credit(item) {
    return item.title + ' — ' + item.contributors.join(', ') + '. Source: Citizen DJ, Free Music Archive archived website, Library of Congress, Web Archives Division.';
  }
  function record(catalog, id, reviewed=false) {
    const item = catalog.find(row => row.id === id);
    if (!item) throw Error('Choose a source from this catalogue');
    return {
      schema:'pixie-sample-provenance/v1',
      selection: { id:item.id, title:item.title, contributors:[...item.contributors], subjects:[...item.subjects] },
      itemUrl:itemUrl(item.id), collectionRightsUrl:COLLECTION,
      metadataSource:METADATA, metadataBlob:BLOB, rightsStatement:RIGHTS, suggestedCredit:credit(item),
      itemReviewedByUser:reviewed === true, clearance:'not determined by PIXIE'
    };
  }
  const api = { readCatalog, find, itemUrl, credit, record };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.PixieSamplePicker = api;
})(typeof window !== 'undefined' ? window : globalThis);
