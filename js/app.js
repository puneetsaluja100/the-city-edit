const grid = document.querySelector("#places-grid");
const searchInput = document.querySelector("#place-search");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const mapMarkers = document.querySelector("#map-markers");
const mapTrailOptions = document.querySelector("#map-trail-options");
const mapTrailNote = document.querySelector("#map-trail-note");
const mapCategoryButtons = [...document.querySelectorAll("[data-map-category]")];
const mapList = document.querySelector("#map-place-list");
const mapPrev = document.querySelector("#map-prev");
const mapNext = document.querySelector("#map-next");
const mapCounter = document.querySelector("#map-panel-counter");
const mapTrailLink = document.querySelector("#map-trail-link");
const mapAtlas = document.querySelector("#map-atlas");
const mapDialog = document.querySelector("#map-dialog");
const mapExpand = document.querySelector("#map-expand");
const t = (key, fallback) => window.tceT(key, fallback);
const mapPanel = {
  category: document.querySelector("#map-panel-category"),
  title: document.querySelector("#map-panel-title"),
  area: document.querySelector("#map-panel-area"),
  teaser: document.querySelector("#map-panel-teaser"),
  image: document.querySelector("#map-panel-image"),
  imageWrap: document.querySelector(".map-panel-image-wrap"),
  link: document.querySelector("#map-panel-link"),
  directions: document.querySelector("#map-panel-directions")
};

let places = [];
let activeFilter = "all";
let selectedMapPlace = null;
let mapExperiences = {};
let activeMapTrail = "all";
const mapCanvas = document.querySelector("#city-map-canvas");
const mapWorld = document.querySelector("#map-world");
let mapScale = 1;
let mapOffsetX = 0;
let mapOffsetY = 0;
let dragStart = null;

const categoryLabels = { food: "Food & drink", heritage: "Heritage", outdoors: "Outdoors" };
const categoryLabelsHi = { food: "खाना-पीना", heritage: "विरासत", outdoors: "घूमने की जगहें" };
const placeHindi = {
  "kishore-sagar": {name:"किशोर सागर तालाब", area:"किशोर सागर, गुमानपुरा", teaser:"कोटा की जानी-पहचानी झील किनारे की जगह। जगमंदिर के नज़ारे, शाम की सैर और पास की KST चौपाटी।"},
  "jagmandir-palace": {name:"जगमंदिर पैलेस", area:"किशोर सागर", teaser:"झील के बीच बना महल, जो किशोर सागर की पहचान है। कोटा के शाही अतीत की एक खूबसूरत झलक।"},
  "garh-palace": {name:"गढ़ पैलेस", area:"पुराना कोटा", teaser:"कोटा के शासकों, कला और खास स्थापत्य से जुड़ा ऐतिहासिक महल परिसर।"},
  "chambal-riverfront": {name:"कोटा रिवरफ्रंट", area:"चंबल नदी", teaser:"चंबल किनारे बने भव्य स्मारकों, नक्काशीदार स्थापत्य और नदी के नज़ारों को करीब से देखें।", story:"चंबल नदी के किनारे बना यह सार्वजनिक स्थल अपनी भव्य वास्तुकला और नदी के किनारे बने रास्तों के लिए जाना जाता है। यहाँ की तस्वीरों में सूर्यास्त के समय एक सुंदर मीनार और पत्थर की वास्तुकला से घिरा सीढ़ीनुमा जल-स्थल दिखाई देता है।"},
  "seven-wonders-park": {name:"सेवन वंडर्स पार्क", area:"किशोर सागर", teaser:"झील किनारे बना पार्क, जहाँ दुनिया की मशहूर इमारतों की छोटी प्रतिकृतियाँ और फोटो लेने लायक नज़ारे मिलते हैं।"},
  "kota-kachori": {name:"कोटा कचौरी ट्रेल", area:"शहर के अलग-अलग हिस्सों में", teaser:"कोटा के स्वाद की एक खोज: स्थानीय कचौरी, उनकी फिलिंग और नाश्ते की पसंदीदा दुकानों की कहानी।"}
};
function localPlace(place, field) {
  const hi = placeHindi[place.id];
  return window.tceLanguage?.() === "hi" && hi?.[field] ? hi[field] : place[field];
}
function categoryLabel(category) {
  return window.tceLanguage?.() === "hi" ? (categoryLabelsHi[category] || "खोजें") : (categoryLabels[category] || "Discover");
}
function placeUrl(place) {
  if (["kishore-sagar","jagmandir-palace","garh-palace","seven-wonders-park","kota-kachori"].includes(place.id)) return `/kota/places/${place.id}/`;
  return place.id === "chambal-riverfront"
    ? "/kota/places/kota-riverfront/"
    : `/place?id=${encodeURIComponent(place.id)}`;
}
const pinColors = { food: "#a34d32", heritage: "#8b6236", outdoors: "#376a57" };
const trailNames = {
  "heritage-trail": ["trailHeritage", "Heritage"],
  "lakeside-day": ["trailLakeside", "Lakeside"],
  "photo-stops": ["trailPhoto", "Photography"],
  "local-flavours": ["trailFood", "Local flavours"]
};
function trailName(id) {
  const name = trailNames[id];
  return name ? t(...name) : t("allFinds", "All places");
}
function visibleMapPlaces() {
  const mapped = places.filter(place => place.mapPosition);
  const stops = mapExperiences[activeMapTrail]?.stops;
  return stops ? stops.map(id => mapped.find(place => place.id === id)).filter(Boolean)
    : mapped.filter(place => activeFilter === "all" || place.category === activeFilter);
}
function mapCount(count, stops = false) {
  return count + " " + (stops
    ? t(count === 1 ? "mapStop" : "mapStops", count === 1 ? "stop" : "stops")
    : t(count === 1 ? "mapPlace" : "mapPlaces", count === 1 ? "place" : "places"));
}

function createPlaceCard(place) {
  const article = document.createElement("article");
  article.className = "place-card";
  const artwork = document.createElement("div");
  artwork.className = `place-art ${place.category}`;

  if (place.images?.cover) {
    const cover = document.createElement("img");
    cover.className = "place-cover";
    cover.src = place.images.cover;
    cover.alt = `${place.name} — photo`;
    cover.loading = "lazy";
    cover.onerror = () => { cover.remove(); artwork.classList.remove("has-image"); };
    artwork.classList.add("has-image");
    artwork.append(cover);
  }

  const symbol = document.createElement("span");
  symbol.className = "place-symbol";
  symbol.textContent = "◆";
  symbol.setAttribute("aria-hidden", "true");
  const category = document.createElement("span");
  category.className = "place-category";
  category.textContent = categoryLabel(place.category);
  artwork.append(symbol, category);

  const info = document.createElement("div");
  info.className = "place-info";
  const title = document.createElement("h3");
  title.textContent = localPlace(place, "name") || place.name;
  const area = document.createElement("p");
  area.className = "place-area";
  area.textContent = localPlace(place, "area") || place.area || "Kota, Rajasthan";
  const story = document.createElement("p");
  story.className = "place-story";
  story.textContent = localPlace(place, "teaser") || place.teaser;
  const link = document.createElement("a");
  link.className = "place-link";
  link.href = placeUrl(place);
  link.textContent = window.tceT("readStory", "Read the story ↗");
  link.setAttribute("aria-label", `Read the guide to ${place.name}`);
  link.addEventListener("click", () => { if (window.tceTrack) window.tceTrack("place_link_click", {place_id: place.id, place_name: place.name, source: "place_card"}); });
  info.append(title, area, story, link);
  article.append(artwork, info);
  return article;
}

function selectMapPlace(place, {track = false, center = false} = {}) {
  selectedMapPlace = place || null;
  const visible = visibleMapPlaces();
  const index = visible.findIndex(item => item.id === place?.id);
  [...mapMarkers.querySelectorAll(".map-pin"), ...mapList.querySelectorAll(".map-list-item")].forEach(item => {
    const selected = item.dataset.placeId === place?.id;
    item.classList.toggle("is-selected", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
  // Reveal a selected card within the mobile rail without scrolling the page.
  const selectedCard = [...mapList.querySelectorAll(".map-list-item")].find(item => item.dataset.placeId === place?.id);
  if (selectedCard && mapList.scrollWidth > mapList.clientWidth) {
    const rail = mapList.getBoundingClientRect();
    const card = selectedCard.getBoundingClientRect();
    if (card.left < rail.left + 4) mapList.scrollLeft += card.left - rail.left - 4;
    else if (card.right > rail.right - 4) mapList.scrollLeft += card.right - rail.right + 4;
  }
  mapCounter.textContent = index < 0 ? "—" : (index + 1) + " / " + visible.length;
  mapPrev.disabled = index <= 0;
  mapNext.disabled = index < 0 || index === visible.length - 1;
  if (!place) {
    mapPanel.category.textContent = "";
    mapPanel.title.textContent = t("mapNoPlaces", "No mapped places in this selection.");
    mapPanel.area.textContent = "";
    mapPanel.teaser.textContent = t("mapTryAnother", "Choose another trail or category.");
    mapPanel.imageWrap.hidden = true;
    mapPanel.image.hidden = true;
    mapPanel.link.hidden = true;
    mapPanel.directions.hidden = true;
    return;
  }
  if (track && window.tceTrack) window.tceTrack("map_place_select", {place_id: place.id, place_name: place.name});
  if (center && mapScale > 1) {
    mapOffsetX = (0.5 - place.mapPosition.x / 100) * mapCanvas.clientWidth * mapScale;
    mapOffsetY = (0.5 - place.mapPosition.y / 100) * mapCanvas.clientHeight * mapScale;
    applyMapTransform();
  }
  mapPanel.category.textContent = categoryLabel(place.category);
  mapPanel.title.textContent = localPlace(place, "name") || place.name;
  mapPanel.area.textContent = localPlace(place, "area") || place.area || "Kota, Rajasthan";
  mapPanel.teaser.textContent = localPlace(place, "teaser") || place.teaser;
  if (place.images?.cover) {
    mapPanel.image.src = place.images.cover;
    mapPanel.image.alt = localPlace(place, "name") || place.name;
    mapPanel.image.hidden = false;
    mapPanel.imageWrap.hidden = false;
    mapPanel.image.onerror = () => { mapPanel.image.hidden = true; mapPanel.imageWrap.hidden = true; };
  } else {
    mapPanel.image.hidden = true;
    mapPanel.imageWrap.hidden = true;
    mapPanel.image.removeAttribute("src");
  }
  mapPanel.link.hidden = false;
  mapPanel.link.href = placeUrl(place);
  mapPanel.link.textContent = t("mapRead", "Read the story ↗");
  if (place.mapsUrl) {
    mapPanel.directions.href = place.mapsUrl;
    mapPanel.directions.hidden = false;
  } else {
    mapPanel.directions.hidden = true;
    mapPanel.directions.removeAttribute("href");
  }
  mapPanel.directions.onclick = () => {
    if (window.tceTrack) window.tceTrack("map_directions_click", {place_id: place.id, place_name: place.name});
  };
}

function renderMapTrails() {
  mapTrailOptions.replaceChildren();
  ["all", ...Object.keys(mapExperiences)].forEach(id => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "map-trail-chip";
    button.dataset.mapTrail = id;
    button.textContent = trailName(id);
    button.addEventListener("click", () => selectMapTrail(id));
    mapTrailOptions.append(button);
  });
}

function selectMapTrail(id) {
  activeMapTrail = id;
  activeFilter = "all";
  resetMap();
  renderPlaces();
  applyMapFilter(true);
  if (window.tceTrack) window.tceTrack("map_trail_select", {
    trail_id: id,
    trail_name: mapExperiences[id]?.kicker || "All places",
    stop_count: visibleMapPlaces().length
  });
}

function selectCategory(category) {
  activeMapTrail = "all";
  activeFilter = category;
  resetMap();
  renderPlaces();
  applyMapFilter();
}

function updateMapTrailUI() {
  const trail = mapExperiences[activeMapTrail];
  mapTrailOptions.querySelectorAll("[data-map-trail]").forEach(button => {
    const selected = button.dataset.mapTrail === activeMapTrail && activeFilter === "all";
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  mapCategoryButtons.forEach(button => {
    const selected = activeMapTrail === "all" && button.dataset.mapCategory === activeFilter;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  filterButtons.forEach(button => {
    const selected = button.dataset.filter === activeFilter;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  mapTrailNote.textContent = trail
    ? t("mapIntro-" + activeMapTrail, trail.intro)
    : t("mapAllIntro", "Choose a curated trail or browse a type of place.");
  mapTrailLink.hidden = !trail;
  if (trail) mapTrailLink.href = "/experience?id=" + encodeURIComponent(activeMapTrail);
  else mapTrailLink.removeAttribute("href");
}

function renderMap() {
  mapMarkers.replaceChildren();
  places.forEach(place => {
    if (!place.mapPosition) return;
    const pin = document.createElement("button");
    pin.type = "button";
    pin.className = "map-pin";
    pin.dataset.placeId = place.id;
    pin.style.left = place.mapPosition.x + "%";
    pin.style.top = place.mapPosition.y + "%";
    pin.style.setProperty("--pin-color", pinColors[place.category] || "#376a57");
    pin.dataset.category = place.category;
    const number = document.createElement("span");
    number.className = "map-pin-number";
    number.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.className = "map-pin-label";
    label.setAttribute("aria-hidden", "true");
    pin.append(number, label);
    pin.addEventListener("click", () => selectMapPlace(place, {track:true}));
    mapMarkers.append(pin);
  });
  applyMapFilter();
}

function renderMapList(visible) {
  const isTrail = Boolean(mapExperiences[activeMapTrail]);
  document.querySelector("#map-collection-title").textContent = isTrail
    ? trailName(activeMapTrail) + " · " + t("mapTrailStops", "Trail stops")
    : t("mapCollection", "Places on the map");
  document.querySelector("#map-collection-count").textContent = mapCount(visible.length, isTrail);
  mapList.replaceChildren();
  visible.forEach((place, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "map-list-item";
    card.dataset.placeId = place.id;
    card.setAttribute("aria-label", (isTrail ? t("mapStop", "Stop") + " " + (index + 1) + ": " : "") + (localPlace(place, "name") || place.name));
    if (place.images?.cover) {
      const photo = document.createElement("img");
      photo.className = "map-list-photo";
      photo.src = place.images.cover;
      photo.alt = "";
      photo.loading = "lazy";
      photo.onerror = () => photo.remove();
      card.append(photo);
    }
    const copy = document.createElement("span");
    copy.className = "map-list-copy";
    const name = document.createElement("strong");
    name.textContent = localPlace(place, "name") || place.name;
    const area = document.createElement("small");
    area.textContent = localPlace(place, "area") || place.area;
    copy.append(name, area);
    const dot = document.createElement("span");
    dot.className = "map-list-indicator" + (isTrail ? " is-numbered" : "");
    dot.style.background = pinColors[place.category] || "#376a57";
    dot.setAttribute("aria-hidden", "true");
    if (isTrail) dot.textContent = String(index + 1);
    card.append(copy, dot);
    card.addEventListener("click", () => selectMapPlace(place, {track:true, center:true}));
    mapList.append(card);
  });
}

function applyMapFilter(preferFirst = false) {
  const visible = visibleMapPlaces();
  const isTrail = Boolean(mapExperiences[activeMapTrail]);
  updateMapTrailUI();
  mapMarkers.querySelectorAll(".map-pin").forEach(pin => {
    const index = visible.findIndex(place => place.id === pin.dataset.placeId);
    const place = places.find(item => item.id === pin.dataset.placeId);
    const label = localPlace(place, "name") || place.name;
    pin.classList.toggle("is-hidden", index < 0);
    pin.classList.toggle("is-trail-stop", isTrail && index >= 0);
    pin.querySelector(".map-pin-number").textContent = isTrail && index >= 0 ? String(index + 1) : "";
    pin.querySelector(".map-pin-label").textContent = label;
    pin.setAttribute("aria-label", isTrail && index >= 0 ? t("mapStop", "Stop") + " " + (index + 1) + ": " + label : label);
  });
  const points = isTrail && visible.length > 1
    ? visible.map(place => (place.mapPosition.x * 10) + "," + (place.mapPosition.y * 5.6)).join(" ") : "";
  document.querySelector("#map-trail-underlay").setAttribute("points", points);
  document.querySelector("#map-trail-line").setAttribute("points", points);
  document.querySelector("#map-route-key").hidden = !points;
  renderMapList(visible);
  const selected = !preferFirst && visible.find(place => place.id === selectedMapPlace?.id);
  const preferred = !isTrail && activeFilter === "all" && visible.find(place => place.id === "chambal-riverfront");
  selectMapPlace(selected || preferred || visible[0] || null);
}

function applyMapTransform() {
  const maxX = mapCanvas.clientWidth * (mapScale - 1) / 2;
  const maxY = mapCanvas.clientHeight * (mapScale - 1) / 2;
  mapOffsetX = Math.max(-maxX, Math.min(maxX, mapOffsetX));
  mapOffsetY = Math.max(-maxY, Math.min(maxY, mapOffsetY));
  mapWorld.style.transform = `translate(${mapOffsetX}px, ${mapOffsetY}px) scale(${mapScale})`;
  mapCanvas.classList.toggle("is-zoomed", mapScale > 1);
  document.querySelector("#map-zoom-in").disabled = mapScale >= 2.4;
  document.querySelector("#map-zoom-out").disabled = mapScale <= 1;
  document.querySelector("#map-zoom-level").textContent = Math.round(mapScale * 100) + "%";
}
function zoomMap(delta) {
  const previous = mapScale;
  mapScale = Math.min(2.4, Math.max(1, mapScale + delta));
  mapOffsetX *= mapScale / previous;
  mapOffsetY *= mapScale / previous;
  applyMapTransform();
}
function resetMap() {
  mapScale = 1; mapOffsetX = 0; mapOffsetY = 0;
  endMapDrag();
  applyMapTransform();
}
document.querySelector("#map-zoom-in").addEventListener("click", () => zoomMap(.25));
document.querySelector("#map-zoom-out").addEventListener("click", () => zoomMap(-.25));
document.querySelector("#map-reset").addEventListener("click", resetMap);
mapCanvas.addEventListener("wheel", event => {
  if (!event.ctrlKey) return;
  event.preventDefault();
  zoomMap(event.deltaY < 0 ? .12 : -.12);
}, { passive: false });
mapCanvas.addEventListener("pointerdown", event => {
  if (mapScale <= 1 || event.button !== 0 || event.target.closest("button, a")) return;
  dragStart = {x:event.clientX,y:event.clientY,offsetX:mapOffsetX,offsetY:mapOffsetY,id:event.pointerId};
  mapCanvas.classList.add("is-dragging");
  mapCanvas.setPointerCapture(event.pointerId);
});
mapCanvas.addEventListener("pointermove", event => {
  if (!dragStart || event.pointerId !== dragStart.id) return;
  mapOffsetX = dragStart.offsetX + event.clientX - dragStart.x;
  mapOffsetY = dragStart.offsetY + event.clientY - dragStart.y;
  applyMapTransform();
});
function endMapDrag() {
  if (dragStart && mapCanvas.hasPointerCapture(dragStart.id)) mapCanvas.releasePointerCapture(dragStart.id);
  dragStart = null;
  mapCanvas.classList.remove("is-dragging");
}
mapCanvas.addEventListener("pointerup", endMapDrag);
mapCanvas.addEventListener("pointercancel", endMapDrag);
mapCanvas.addEventListener("lostpointercapture", () => {
  dragStart = null;
  mapCanvas.classList.remove("is-dragging");
});
mapCanvas.addEventListener("keydown", event => {
  if (event.target !== mapCanvas) return;
  if (event.key === "+" || event.key === "=") zoomMap(.25);
  else if (event.key === "-") zoomMap(-.25);
  else if (event.key === "0") resetMap();
  else if (mapScale > 1 && ["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(event.key)) {
    if (event.key === "ArrowLeft") mapOffsetX += 40;
    if (event.key === "ArrowRight") mapOffsetX -= 40;
    if (event.key === "ArrowUp") mapOffsetY += 40;
    if (event.key === "ArrowDown") mapOffsetY -= 40;
    applyMapTransform();
  } else return;
  event.preventDefault();
});
function stepMap(delta) {
  const visible = visibleMapPlaces();
  const next = visible[visible.findIndex(place => place.id === selectedMapPlace?.id) + delta];
  if (next) selectMapPlace(next, {track:true,center:true});
}
mapPrev.addEventListener("click", () => stepMap(-1));
mapNext.addEventListener("click", () => stepMap(1));
mapCategoryButtons.forEach(button => button.addEventListener("click", () => selectCategory(button.dataset.mapCategory)));
if (typeof mapDialog.showModal === "function") {
  mapExpand.hidden = false;
  mapExpand.addEventListener("click", () => {
    document.querySelector("#map-dialog-content").append(mapAtlas);
    mapDialog.showModal();
    resetMap();
    document.querySelector("#map-dialog-close").focus();
  });
  document.querySelector("#map-dialog-close").addEventListener("click", () => mapDialog.close());
  mapDialog.addEventListener("close", () => {
    document.querySelector("#map-atlas-home").append(mapAtlas);
    resetMap();
    mapExpand.focus({preventScroll:true});
  });
}
window.addEventListener("resize", applyMapTransform);
applyMapTransform();

function renderPlaces() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const filtered = places.filter(place => {
    const matchesCategory = activeFilter === "all" || place.category === activeFilter;
    const searchable = `${place.name} ${place.area} ${place.teaser} ${place.category} ${localPlace(place, "name") || ""} ${localPlace(place, "teaser") || ""}`.toLocaleLowerCase();
    return matchesCategory && searchable.includes(query);
  });
  grid.replaceChildren();
  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = window.tceT("noResults", "No places match that search just yet. Try another word or category.");
    grid.append(empty);
    return;
  }
  filtered.forEach(place => grid.append(createPlaceCard(place)));
}

filterButtons.forEach(button => button.addEventListener("click", () => selectCategory(button.dataset.filter)));
searchInput.addEventListener("input", renderPlaces);

async function initialise() {
  try {
    const response = await fetch("data/places/kota.json");
    if (!response.ok) throw new Error(`Could not load Kota places (${response.status})`);
    places = await response.json();
    try {
      const trailResponse = await fetch("data/experiences/kota.json");
      if (trailResponse.ok) mapExperiences = await trailResponse.json();
    } catch (trailError) {
      console.warn("Kota map trails could not be loaded.", trailError);
    }
    renderMapTrails();
    renderPlaces();
    renderMap();
  } catch (error) {
    grid.replaceChildren();
    const message = document.createElement("p");
    message.className = "empty-state";
    message.textContent = "We couldn't load the city guide. Please run the site through a local web server and refresh.";
    grid.append(message);
    console.error(error);
  }
}
document.addEventListener("tce-language-change", () => { if (places.length) { renderPlaces(); renderMapTrails(); applyMapFilter(); } });
const cityShare = document.querySelector("#share-city");
if (cityShare) {
  const updateCityShare = () => {
    const message = window.tceLanguage?.() === "hi"
      ? window.tceT("cityShareHook", "कोटा को नए अंदाज़ में खोजें। The City Edit:")
      : "Think Kota is only about coaching? Discover its hidden corners, local food and beautiful spots with The City Edit:";
    const url = new URL(window.tceShareUrl ? window.tceShareUrl() : window.location.href);
    url.hash = "";
    cityShare.href = "https://wa.me/?text=" + encodeURIComponent(message + " " + url.href);
  };
  updateCityShare();
  document.addEventListener("tce-language-change", updateCityShare);
}
initialise();
