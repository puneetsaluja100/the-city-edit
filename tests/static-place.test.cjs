const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = p => fs.readFileSync(p,'utf8');
const ids=['jagmandir-palace','garh-palace','seven-wonders-park','kota-kachori'];
const route=id=>'/kota/places/'+id+'/';
const site='https://thecityedit.netlify.app';
test('four migrated guides render complete HTML, canonical and matching legacy aliases',()=>{
  const sitemap=read('sitemap.xml'), rules=read('_redirects').split('\n');
  assert.equal((sitemap.match(/<loc>/g)||[]).length,13);
  const directory=read('kota/places/index.html');
  for(const id of ids){
    const path=route(id),canonical=site+path,html=read(path.slice(1)+'index.html');
    assert.ok(html.includes('data-place-id="'+id+'"')&&html.includes('href="'+canonical+'"'));
    assert.equal((html.match(/<h1\b/g)||[]).length,1);
    assert.ok(html.includes('property="og:url" content="'+canonical+'"'));
    assert.ok(html.includes('https://www.tourism.rajasthan.gov.in/'));
    assert.ok(html.includes('/js/static-place.js')&&html.includes('/js/i18n.js'));
    assert.ok((html.match(/data-hi=/g)||[]).length>=35);
    const schema=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1]);
    assert.equal(schema.url,canonical);
    assert.equal(schema['@type'],id==='kota-kachori'?'WebPage':'TouristAttraction');
    assert.ok(directory.includes('href="'+path+'"')&&sitemap.includes('<loc>'+canonical+'</loc>'));
    assert.ok(!sitemap.includes('/place?id='+id));
    for(const old of ['/place','/place.html']){
      assert.ok(rules.includes(old+' id='+id+' '+path+' 301!'));
      assert.ok(rules.includes(old+' id='+id+' lang=:lang '+path+'?lang=:lang 301!'));
    }
    assert.ok(!html.match(/href="\/place\?id=/));
  }
});
test('shared static script retains bilingual text, alt, canonical sharing and existing place_view',()=>{
  for(const id of ids) for(const initial of ['hi','en']){
    const canonical=site+route(id),events={},tracked=[],replacements=[];
    const main={dataset:{placeId:id,placeName:'Name',placeNameHi:'नाम'}};
    const text={textContent:'Story',dataset:{hi:'कहानी'}},image={alt:'Photo',dataset:{altHi:'तस्वीर'}};
    const share={},related={getAttribute:()=>'/kota/places/kishore-sagar/'};
    const window={location:{href:canonical+'?id='+id+'&lang='+initial},tceLanguage:()=>initial,tceTrack:(...args)=>tracked.push(args),history:{replaceState:(...args)=>replacements.push(args)}};
    const document={querySelector:s=>s==='[data-place-id]'?main:s==='link[rel="canonical"]'?{href:canonical}:{setAttribute(){}},querySelectorAll:s=>s==='[data-hi]'?[text]:s==='[data-alt-hi]'?[image]:[related],getElementById:()=>share,addEventListener:(n,f)=>events[n]=f};
    vm.runInNewContext(read('js/static-place.js'),{document,window,URL,encodeURIComponent});
    events.DOMContentLoaded();
    assert.equal(text.textContent,initial==='hi'?'कहानी':'Story');
    assert.equal(image.alt,initial==='hi'?'तस्वीर':'Photo');
    assert.ok(decodeURIComponent(share.href).includes(canonical+'?lang='+initial));
    assert.equal(related.href,'/kota/places/kishore-sagar/?lang='+initial);
    assert.equal(replacements[0][2],canonical+'?lang='+initial);
    const next=initial==='hi'?'en':'hi';events['tce-language-change']({detail:{language:next}});
    assert.equal(text.textContent,next==='hi'?'कहानी':'Story');
    assert.ok(decodeURIComponent(share.href).includes(canonical+'?lang='+next));
    assert.equal(tracked.length,1);assert.equal(tracked[0][0],'place_view');assert.equal(tracked[0][1].place_id,id);
  }
});
