const { test } = require('node:test')
const assert = require('node:assert/strict')
const { mkdtempSync, rmSync } = require('node:fs')
const { join } = require('node:path')
const { tmpdir } = require('node:os')
const root = join(__dirname, '..')
const tmp = mkdtempSync(join(tmpdir(), 'ma-choices-'))
const output = join(tmp, 'catalogue.cjs')
try {
  // This Node test exercises the price gate outside a React server render.
  const cache=join(tmp,'react-cache.cjs')
  require('node:fs').writeFileSync(cache,'exports.cache = (fn) => fn')
  require('esbuild').buildSync({
    alias:{react:cache},
    absWorkingDir: root,
    stdin: {
      contents: "export {pairs,pairFor} from './lib/collectie/duos';export {shelves} from './lib/collectie/themas';export {searchPages,searchTerms} from './lib/page-search';",
      resolveDir: root,
    },
    bundle: true, format: 'cjs', platform: 'node', outfile: output,
    define: { 'process.env.MAUYI_COLLECTION_PREVIEW': '"1"' },
  })
  const { pairs, pairFor, shelves, searchPages, searchTerms } = require(output)
  const preview = require('../lib/collectie/keuzeprijzen.json')
  const prices = Object.fromEntries(Object.entries(preview).map(([id,row])=>[id,row.price]))
  const live = {ok:true,preview,prices}
  const products = require('../lib/collectie/artikelen.json')
  const path = s => '/products/' + s
  test('Comparison pages always refer to real products and exact sizes', () => {
    assert.equal(shelves.length,21)
    assert.equal(new Set(shelves.map(s=>s.title)).size,shelves.length)
    const pages = shelves.map(s=>({path:s.path,label:s.heading}))
    for (const s of shelves) {
      assert.equal(s.choices.length,new Set(s.choices).size)
      for (const key of s.choices) assert.ok(s.items.some(i=>i.slug===key),key)
      for (const item of s.items) assert.ok(item.options.some(o=>!o.incomplete && preview[o.id]),item.slug)
      assert.ok(s.questions.length>=2)
      for (const {mini,regular} of s.sizes) {
        assert.equal(s.items.find(p=>p.slug===mini)?.larger,regular,mini)
        assert.ok(s.items.some(p=>p.slug===regular),regular)
      }
      assert.equal(searchPages(pages,searchTerms(s.heading))[0]?.path,s.path,s.heading)
    }
  })
  test('A duo has two exact products, a current approved extra and no discount or default variant',()=>{
    assert.equal(pairs.length,8)
    assert.equal(new Set(pairs.map(p=>p.slug)).size,8)
    for (const p of pairs) {
      const duo=pairFor(p,live)
      assert.ok(duo,p.slug)
      const {main,extra}=duo
      assert.equal(preview[main.id].extra,extra.id)
      assert.notEqual(main.id,extra.id)
      assert.equal(duo.sum,prices[main.id]+prices[extra.id])
      assert.deepEqual(duo.items.map(i=>i.url),[path(p.first),path(p.second)])
      assert.ok(duo.items.every(i=>i.photo && i.size && i.price>0))
      assert.equal(pairFor(p,{...live,ok:false}),null)
      assert.equal(pairFor({...p,first:'foundation-peptiden'},live),null)
      assert.equal(pairFor(p,{...live,preview:{...preview,[main.id]:{...preview[main.id],extra:null}}}),null)
      for(const row of duo.items){
        assert.equal(pairFor(p,{...live,prices:{...prices,[row.id]:undefined}}),null)
        assert.equal(pairFor(p,{...live,prices:{...prices,[row.id]:row.price+1}}),null)
        assert.equal(pairFor(p,{...live,preview:{...preview,[row.id]:{...preview[row.id],size:'0 ml'}}}),null)
      }
    }
  })
  test('Samples do not offer the same full-size product and facial creams do not offer shower gel',()=>{
    const mapping = Object.fromEntries(products.flatMap(p=>p.options.map(o=>[o.id,p])))
    for(const [id,p] of Object.entries(preview)) {
      if(!p.extra)continue
      const x=mapping[id],y=mapping[p.extra]
      assert.ok(x&&y&&prices[p.extra],id)
      assert.notEqual(x.larger,y.slug,id)
      if(x.group==='gezicht')assert.notEqual(y.slug,'haar-en-bodywash',id)
    }
  })
} finally { rmSync(tmp,{recursive:true,force:true}) }
