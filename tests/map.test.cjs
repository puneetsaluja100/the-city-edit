// Node's built-in test runner; lightweight DOM double to test atlas state and events.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = name => fs.readFileSync(path.join(root, name), "utf8");
class Element {
  constructor(tagName = "div") {
    this.tagName = tagName; this.children = []; this.dataset = {}; this.attrs = {};
    this.events = {}; this.hidden = false; this.disabled = false; this.value = "";
    this.clientWidth = 700; this.clientHeight = 500; this.style = {setProperty(k,v){this[k]=v;}};
    this.className = "";
    this.classList = {toggle: (c,on) => {
      const classes = new Set(this.className.split(" ").filter(Boolean));
      if (on === undefined) on = !classes.has(c);
      if (on) classes.add(c); else classes.delete(c);
      this.className = [...classes].join(" ");
    }, add: c => this.classList.toggle(c,true), remove:c=>this.classList.toggle(c,false), contains:c=>this.className.split(" ").includes(c)};
  }
  append(...items) { for (const item of items) { item.remove(); item.parent = this; this.children.push(item); } }
  remove() { if (this.parent) { this.parent.children = this.parent.children.filter(c=>c!==this); this.parent = null; } }
  replaceChildren(...items){for(const child of [...this.children]) child.remove(); this.append(...items);}
  setAttribute(k,v){this.attrs[k]=String(v);}
  getAttribute(k){return this.attrs[k] ?? null;}
  removeAttribute(k){delete this.attrs[k]; delete this[k];}
  addEventListener(k,fn){(this.events[k] ||= []).push(fn);}
  dispatch(k,extra={}){const e={target:this,preventDefault(){this.prevented=true;},...extra}; for(const fn of this.events[k]||[]) fn(e); return e;}
  click(){if(!this.disabled)this.dispatch("click");}
  matches(s){if(s[0]==="#")return this.id===s.slice(1);if(s[0]===".")return this.classList.contains(s.slice(1));const m=s.match(/^\[data-([\w-]+)\]$/);if(m)return m[1].replace(/-([a-z])/g,(_,c)=>c.toUpperCase()) in this.dataset;return this.tagName===s;}
  querySelectorAll(s){return this.children.flatMap(c=>[...(c.matches(s)?[c]:[]),...c.querySelectorAll(s)]);}
  querySelector(s){return this.querySelectorAll(s)[0] || null;}
  closest(s){return s.split(", ").some(v=>this.matches(v))?this:this.parent?.closest(s);}
  focus(){this.focused=true;}
  showModal(){this.open=true;}
  close(){this.open=false;this.dispatch("close");}
  setPointerCapture(id){this.pointer=id;}
  hasPointerCapture(id){return this.pointer===id;}
  releasePointerCapture(){this.pointer=null;}
}
test("atlas: selection, trail ordering, exclusive filtering, guide URLs, zoom, modal, language", async () => {
  const doc = new Element();
  const app = read("js/app.js");
  const ids = [...new Set([...app.matchAll(/querySelector\("#([^"]+)"\)/g)].map(m=>m[1]))];
  for(const id of ids){const el=new Element();el.id=id;doc.append(el);}
  for(const cls of ["map-panel-image-wrap"]){const el=new Element();el.className=cls;doc.append(el);}
  for(const key of ["filter","mapCategory"])for(const category of ["all","food","heritage","outdoors"]){const el=new Element("button");el.dataset[key]=category;doc.append(el);}
  const $ = id=>doc.querySelector("#"+id);
  $("map-atlas-home").append($("map-atlas"));
  doc.createElement=tag=>new Element(tag);
  const events=[];
  let language="en";
  const win=new Element();
  win.tceT=(key,fallback)=>language==="hi"&&key==="trailHeritage"?"विरासत":fallback;
  win.tceLanguage=()=>language;
  win.tceTrack=(...args)=>events.push(args);
  win.location={href:"https://thecityedit.netlify.app/"};
  const context=vm.createContext({document:doc,window:win,URL,console,fetch:async file=>({ok:true,json:async()=>JSON.parse(read(file))})});
  await vm.runInContext(app,context);
  await new Promise(resolve=>setImmediate(resolve));
  const pins=()=>$("map-markers").querySelectorAll(".map-pin");
  const list=()=>$("map-place-list").querySelectorAll(".map-list-item");
  const visible=()=>pins().filter(el=>!el.classList.contains("is-hidden"));
  const selected=()=>pins().find(el=>el.classList.contains("is-selected"))?.dataset.placeId;
  const trail=id=>$("map-trail-options").children.find(el=>el.dataset.mapTrail===id);
  const category=(key,id)=>doc.children.find(el=>el.dataset[key]===id);
  assert.equal(pins().length,6); assert.equal(list().length,6); assert.equal(selected(),"chambal-riverfront");
  assert.equal($("map-panel-link").href,"/kota/places/kota-riverfront/");
  assert.equal(events.length,0);
  const trailData=JSON.parse(read("data/experiences/kota.json"));
  for(const [id,data] of Object.entries(trailData)){
    trail(id).click();
    assert.deepEqual(list().map(el=>el.dataset.placeId),data.stops);
    assert.equal(visible().length,data.stops.length);
    assert.equal(selected(),data.stops[0]);
    assert.equal($("map-trail-link").href,"/experience?id="+id);
    assert.equal($("map-route-key").hidden,data.stops.length<2);
    assert.equal($("map-trail-line").getAttribute("points").split(" ").filter(Boolean).length,data.stops.length>1?data.stops.length:0);
    for(const [i,stop] of data.stops.entries()){
      assert.equal(pins().find(el=>el.dataset.placeId===stop).querySelector(".map-pin-number").textContent,String(i+1));
      assert.equal(selected(),stop);
      assert.equal($("map-panel-counter").textContent,(i+1)+" / "+data.stops.length);
      assert.equal($("map-panel-link").href,stop==="chambal-riverfront"?"/kota/places/kota-riverfront/":stop==="kishore-sagar"?"/kota/places/kishore-sagar/":"/place?id="+stop);
      assert.equal($("map-panel-directions").hidden,false);
      $("map-next").click();
    }
    assert.equal($("map-next").disabled,true);
    list()[0].click();assert.equal(selected(),data.stops[0]); assert.equal($("map-prev").disabled,true);
  }
  category("mapCategory","food").click();assert.equal(visible().length,1);assert.equal(selected(),"kota-kachori");assert.equal($("map-trail-link").hidden,true);
  trail("heritage-trail").click();assert.equal(visible().length,2);assert.equal(category("filter","all").getAttribute("aria-pressed"),"true");
  category("filter","outdoors").click();assert.equal(visible().length,3);assert.equal(category("mapCategory","outdoors").getAttribute("aria-pressed"),"true");
  trail("all").click();assert.equal(visible().length,6);
  pins().find(el=>el.dataset.placeId==="jagmandir-palace").click();assert.equal(selected(),"jagmandir-palace");
  assert.equal(list().find(el=>el.dataset.placeId==="jagmandir-palace").getAttribute("aria-pressed"),"true");
  // Narrow photo rail: only its horizontal scroll should change.
  const rail=$("map-place-list");
  rail.scrollWidth=1200;rail.clientWidth=300;rail.scrollLeft=0;
  rail.getBoundingClientRect=()=>({left:0,right:300});
  const lastCard=list()[5];lastCard.getBoundingClientRect=()=>({left:900,right:1120});
  lastCard.click();assert.equal(rail.scrollLeft,824);assert.equal(selected(),"kota-kachori");
  rail.scrollWidth=300;
  $("place-search").value="kachori";$("place-search").dispatch("input");assert.equal($("places-grid").children.length,1);
  const canvas=$("city-map-canvas");
  assert.equal(canvas.dispatch("wheel",{deltaY:-100,ctrlKey:false}).prevented,undefined);
  assert.equal($("map-zoom-level").textContent,"100%");
  assert.equal(canvas.dispatch("wheel",{deltaY:-100,ctrlKey:true}).prevented,true);
  assert.equal($("map-zoom-level").textContent,"112%");
  $("map-zoom-in").click();assert.equal($("map-zoom-level").textContent,"137%");
  canvas.dispatch("pointerdown",{button:0,pointerId:1,clientX:0,clientY:0});
  canvas.dispatch("pointermove",{pointerId:1,clientX:1000,clientY:1000});
  assert.match($("map-world").style.transform,/translate\(129.5/);
  canvas.dispatch("pointerup",{pointerId:1});
  $("map-reset").click();assert.equal($("map-world").style.transform,"translate(0px, 0px) scale(1)");
  assert.equal(canvas.dispatch("keydown",{key:"+"}).prevented,true);
  assert.equal($("map-zoom-level").textContent,"125%");
  assert.equal(canvas.dispatch("keydown",{key:"ArrowLeft"}).prevented,true);
  assert.match($("map-world").style.transform,/translate\(40px/);
  canvas.dispatch("keydown",{key:"0"});
  assert.equal($("map-zoom-level").textContent,"100%");
  $("map-expand").click();assert.equal($("map-dialog").open,true);assert.equal($("map-atlas").parent,$("map-dialog-content"));
  $("map-dialog-close").click();assert.equal($("map-atlas").parent,$("map-atlas-home"));assert.equal($("map-expand").focused,true);
  trail("heritage-trail").click();$("map-next").click();
  const before=events.length;language="hi";doc.dispatch("tce-language-change");
  assert.equal(selected(),"jagmandir-palace");
  assert.equal(trail("heritage-trail").textContent,"विरासत");
  assert.equal($("map-panel-title").textContent,"जगमंदिर पैलेस");
  assert.equal(events.length,before);
});
