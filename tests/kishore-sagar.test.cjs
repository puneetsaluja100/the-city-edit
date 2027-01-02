const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = name => fs.readFileSync(name, 'utf8');
const route = '/kota/places/kishore-sagar/';
const canonical = 'https://thecityedit.netlify.app' + route;
test('static Kishore Sagar guide: metadata, body, route references and redirects', () => {
  const html = read('kota/places/kishore-sagar/index.html');
  assert.match(html, /<h1[^>]*>Kishore Sagar Talab<\/h1>/);
  assert.ok(html.includes('Jagmandir') && html.includes('Seven Wonders Park') && html.includes('Chaupati'));
  assert.ok(html.includes('We have not verified current hours, prices'));
  assert.ok(html.includes('https://www.tourism.rajasthan.gov.in/kota.html'));
  assert.ok(html.includes('href="'+canonical+'"') && html.includes('property="og:url" content="'+canonical+'"'));
  const structured = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(structured.url, canonical);
  assert.equal(structured.name, 'Kishore Sagar Talab');
  assert.equal(structured.image, 'https://thecityedit.netlify.app/assets/images/places/kota/kishor-sagar/cover.jpeg');
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  for (const target of ['place-story','place-details','place-visit']) {
    assert.ok(html.includes('href="#'+target+'"') && html.includes('id="'+target+'"'));
  }
  const sitemap=read('sitemap.xml');
  assert.equal((sitemap.match(/<loc>/g)||[]).length,13);
  assert.ok(sitemap.includes('<loc>'+canonical+'</loc>') && !sitemap.includes('/place?id=kishore-sagar'));
  for (const p of ['js/app.js','js/place.js','js/experience.js']) assert.ok(read(p).includes('kishore-sagar') && read(p).includes('/kota/places/'),p);
  for (const p of ['kota/places/index.html','kota/places/kota-riverfront/index.html']) assert.ok(read(p).includes(route),p);
  const rules=read('_redirects').trim().split('\n');
  for (const old of ['/place.html','/place']) {
    assert.ok(rules.includes(old+' id=kishore-sagar lang=:lang '+route+'?lang=:lang 301!'));
    assert.ok(rules.includes(old+' id=kishore-sagar '+route+' 301!'));
  }
  assert.ok(rules.findIndex(r=>r.startsWith('/place.html id=kishore-sagar'))<rules.findIndex(r=>r==='/place.html /place 301!'));
  assert.ok(html.includes('/js/kishore-sagar.js') && html.includes('/js/i18n.js'));
});
test('language switch preserves canonical, shares new URL, localizes related links and tracks one view', () => {
  for(const initial of ['en','hi']){
    const text={textContent:'Lake',dataset:{hi:'झील'}};
    const img={alt:'Lake',dataset:{altHi:'झील'}};
    const related={getAttribute:()=>'/kota/places/jagmandir-palace/'};
    const share={href:''};
    const eventMap={}, events=[], replacement=[];
    const window={location:{href:canonical+'?id=kishore-sagar&lang='+initial},tceLanguage:()=>initial,tceTrack:(...args)=>events.push(args),history:{replaceState:(...args)=>replacement.push(args)}};
    const document={querySelectorAll:s=>s==='[data-hi]'?[text]:s==='[data-alt-hi]'?[img]:[related],getElementById:()=>share,querySelector:()=>({href:canonical}),addEventListener:(n,f)=>eventMap[n]=f};
    vm.runInNewContext(read('js/kishore-sagar.js'),{window,document,URL,encodeURIComponent});
    eventMap.DOMContentLoaded();
    assert.equal(text.textContent,initial==='hi'?'झील':'Lake');
    assert.equal(img.alt,text.textContent);
    assert.ok(decodeURIComponent(share.href).includes(canonical+'?lang='+initial));
    assert.equal(related.href,'/kota/places/jagmandir-palace/?lang='+initial);
    assert.equal(replacement[0][2],canonical+'?lang='+initial);
    const next=initial==='hi'?'en':'hi';
    eventMap['tce-language-change']({detail:{language:next}});
    assert.equal(text.textContent,next==='hi'?'झील':'Lake');
    assert.ok(decodeURIComponent(share.href).includes(canonical+'?lang='+next));
    assert.equal(events.length,1);
    assert.equal(events[0][0],'place_view');
    assert.equal(events[0][1].place_id,'kishore-sagar');
  }
});
