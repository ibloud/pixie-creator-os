const {test}=require('node:test'),assert=require('node:assert/strict');
const M=require('../sample-picker-model.js'), source=require('../data/citizen-dj-fma.json');
const catalog=M.readCatalog(source);
test('bounded public FMA snapshot contains unique sources, and searches title, contributor or subject',()=>{
  assert.equal(catalog.length,132); assert.equal(new Set(catalog.map(r=>r.id)).size,132);
  assert.equal(M.find(catalog,'A Good Start')[0].title,'A Good Start');
  assert.ok(M.find(catalog,'Monplaisir').every(x=>x.contributors.includes('Monplaisir')));
  assert.ok(M.find(catalog,'hip-hop beats').some(x=>x.title==='Standing'));
  assert.deepEqual(M.find(catalog,'no matching source xyz'),[]);
});
test('records preserve item credit and source without audio or inferred rights',()=>{
  const result=M.record(catalog,'fma-182157');
  assert.equal(result.itemUrl,'https://citizen-dj.labs.loc.gov/items/loc-fma/fma-182157/');
  assert.equal(result.selection.title,'A Good Start');
  assert.deepEqual(result.selection.contributors,['Monplaisir']);
  assert.equal(result.itemReviewedByUser,false);
  assert.equal(M.record(catalog,'fma-182157',true).itemReviewedByUser,true);
  assert.equal(result.clearance,'not determined by PIXIE');
  assert.match(result.suggestedCredit,/Monplaisir.*Citizen DJ/);
  for(const value of ['audio/items','stream_url','.mp3','localStorage','token'])assert.ok(!JSON.stringify(result).includes(value));
  assert.throws(()=>M.record(catalog,'unlisted',true));
  assert.throws(()=>M.itemUrl('https://example.org'));
});
test('snapshot validation rejects external identities, duplicate IDs, altered provenance and unknown data',()=>{
  const clone=()=>JSON.parse(JSON.stringify(source));
  let invalid=clone();invalid.upstreamCommit='unverified';assert.throws(()=>M.readCatalog(invalid));
  invalid=clone();invalid.items[0].id='../../audio';assert.throws(()=>M.readCatalog(invalid));
  invalid=clone();invalid.items[1].id=invalid.items[0].id;assert.throws(()=>M.readCatalog(invalid));
  invalid=clone();invalid.items[0].contributors=[''];assert.throws(()=>M.readCatalog(invalid));
  let extra=clone();extra.items[0].externalUrl='https://example.org';assert.equal(M.readCatalog(extra)[0].externalUrl,undefined);
});
