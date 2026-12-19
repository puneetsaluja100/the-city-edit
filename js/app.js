const grid = document.querySelector("#places-grid");
const searchInput = document.querySelector("#place-search");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const mapMarkers = document.querySelector("#map-markers");
const mapTrailOptions = document.querySelector("#map-trail-options");
const mapTrailNote = document.querySelector("#map-trail-note");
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
  return place.id === "chambal-riverfront"
    ? "/kota/places/kota-riverfront/"
    : `/place.html?id=${encodeURIComponent(place.id)}`;
}
const pinColors = { food: "#d58b55", heritage: "#b68b5c", outdoors: "#718c7d" };

function createPlaceCard(place, index) {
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

  const number = document.createElement("span");
  number.className = "place-number";
  number.textContent = String(index + 1).padStart(2, "0");
  const symbol = document.createElement("span");
  symbol.className = "place-symbol";
  symbol.textContent = "◆";
  symbol.setAttribute("aria-hidden", "true");
  const category = document.createElement("span");
  category.className = "place-category";
  category.textContent = categoryLabel(place.category);
  artwork.append(number, symbol, category);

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

function selectMapPlace(place) {
  if (window.tceTrack) window.tceTrack("map_place_select", {place_id: place.id, place_name: place.name});
  selectedMapPlace = place;
  mapMarkers.querySelectorAll(".map-pin").forEach(pin => {
    const selected = pin.dataset.placeId === place.id;
    pin.classList.toggle("is-selected", selected);
    pin.setAttribute("aria-pressed", String(selected));
  });
  mapPanel.category.textContent = categoryLabel(place.category);
  mapPanel.title.textContent = localPlace(place, "name") || place.name;
  mapPanel.area.textContent = localPlace(place, "area") || place.area || "Kota, Rajasthan";
  mapPanel.teaser.textContent = localPlace(place, "teaser") || place.teaser;
  if (place.images?.cover) {
    mapPanel.image.src = place.images.cover;
    mapPanel.image.alt = `${place.name} — featured photograph`;
    mapPanel.image.hidden = false;
    mapPanel.imageWrap.hidden = false;
    mapPanel.image.onerror = () => { mapPanel.image.hidden = true; mapPanel.imageWrap.hidden = true; };
  } else {
    mapPanel.image.hidden = true;
    mapPanel.imageWrap.hidden = true;
    mapPanel.image.removeAttribute("src");
  }
  mapPanel.link.href = placeUrl(place);
  mapPanel.link.textContent = window.tceT("mapRead", "Read the story ↗");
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
  if (!mapTrailOptions) return;
  mapTrailOptions.replaceChildren();
  const allButton = document.createElement("button");
  allButton.type = "button";
  allButton.className = "map-trail-chip";
  allButton.dataset.mapTrail = "all";
  allButton.textContent = "All places";
  allButton.setAttribute("aria-pressed", "false");
  allButton.addEventListener("click", () => selectMapTrail("all"));
  mapTrailOptions.append(allButton);
  Object.entries(mapExperiences).forEach(([id, trail]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "map-trail-chip";
    button.dataset.mapTrail = id;
    button.textContent = trail.kicker.replace(/^THE /, "").replace(/ EDIT$/, "");
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => selectMapTrail(id));
    mapTrailOptions.append(button);
  });
  updateMapTrailUI();
}

function selectMapTrail(id) {
  activeMapTrail = id;
  updateMapTrailUI();
  applyMapFilter();
  const trail = mapExperiences[id];
  const stops = trail?.stops || places.map(place => place.id);
  const firstVisible = places.find(place => stops.includes(place.id) &&
    (activeFilter === "all" || place.category === activeFilter));
  if (firstVisible && selectedMapPlace?.id !== firstVisible.id) selectMapPlace(firstVisible);
  if (window.tceTrack) window.tceTrack("map_trail_select", {
    trail_id: id,
    trail_name: trail?.kicker || "All places",
    stop_count: stops.length
  });
}

function updateMapTrailUI() {
  mapTrailOptions?.querySelectorAll("[data-map-trail]").forEach(button => {
    const selected = button.dataset.mapTrail === activeMapTrail;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  const trail = mapExperiences[activeMapTrail];
  if (mapTrailNote) {
    if (trail) {
      const count = trail.stops?.length || 0;
      mapTrailNote.textContent = `${trail.intro} · ${count} curated ${count === 1 ? "stop" : "stops"}.`;
    } else {
      mapTrailNote.textContent = "Explore all the places in our Kota edit.";
    }
  }
}

function renderMap() {
  mapMarkers.replaceChildren();
  places.forEach(place => {
    if (!place.mapPosition) return;
    const pin = document.createElement("button");
    pin.type = "button";
    pin.className = "map-pin";
    pin.dataset.placeId = place.id;
    pin.style.left = `${place.mapPosition.x}%`;
    pin.style.top = `${place.mapPosition.y}%`;
    pin.style.setProperty("--pin-color", pinColors[place.category] || "#718c7d");
    pin.title = place.name;
    pin.dataset.category = place.category;
    const number = document.createElement("span");
    number.className = "map-pin-number";
    number.setAttribute("aria-hidden", "true");
    pin.append(number);
    pin.setAttribute("aria-label", `Show ${place.name} on the map`);
    pin.setAttribute("aria-pressed", "false");
    pin.addEventListener("click", () => selectMapPlace(place));
    mapMarkers.append(pin);
  });
  if (selectedMapPlace) selectMapPlace(selectedMapPlace);
  else if (places.length) selectMapPlace(places.find(p => p.id === "chambal-riverfront") || places[0]);
}

function applyMapTransform() {
  mapWorld.style.transform = `translate(${mapOffsetX}px, ${mapOffsetY}px) scale(${mapScale})`;
  document.querySelector("#map-zoom-in").disabled = mapScale >= 2.4;
  document.querySelector("#map-zoom-out").disabled = mapScale <= 1;
}
function zoomMap(delta) {
  const previous = mapScale;
  mapScale = Math.min(2.4, Math.max(1, mapScale + delta));
  if (mapScale === 1) { mapOffsetX = 0; mapOffsetY = 0; }
  else if (mapScale > previous) { mapOffsetX *= mapScale / previous; mapOffsetY *= mapScale / previous; }
  applyMapTransform();
}
function resetMap() {
  mapScale = 1; mapOffsetX = 0; mapOffsetY = 0;
  applyMapTransform();
}
document.querySelector("#map-zoom-in").addEventListener("click", () => zoomMap(.25));
document.querySelector("#map-zoom-out").addEventListener("click", () => zoomMap(-.25));
document.querySelector("#map-reset").addEventListener("click", resetMap);
mapCanvas.addEventListener("wheel", event => {
  event.preventDefault();
  zoomMap(event.deltaY < 0 ? .12 : -.12);
}, { passive: false });
mapCanvas.addEventListener("pointerdown", event => {
  if (event.target.closest("button") || event.target.closest("a")) return;
  dragStart = {x:event.clientX,y:event.clientY,offsetX:mapOffsetX,offsetY:mapOffsetY};
  mapCanvas.classList.add("is-dragging");
  mapCanvas.setPointerCapture(event.pointerId);
});
mapCanvas.addEventListener("pointermove", event => {
  if (!dragStart) return;
  mapOffsetX = dragStart.offsetX + event.clientX - dragStart.x;
  mapOffsetY = dragStart.offsetY + event.clientY - dragStart.y;
  const maxX = (mapCanvas.clientWidth * (mapScale - 1)) / 2;
  const maxY = (mapCanvas.clientHeight * (mapScale - 1)) / 2;
  mapOffsetX = Math.max(-maxX, Math.min(maxX, mapOffsetX));
  mapOffsetY = Math.max(-maxY, Math.min(maxY, mapOffsetY));
  applyMapTransform();
});
function endMapDrag() {
  dragStart = null;
  mapCanvas.classList.remove("is-dragging");
}
mapCanvas.addEventListener("pointerup", endMapDrag);
mapCanvas.addEventListener("pointercancel", endMapDrag);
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
  filtered.forEach((place, index) => grid.append(createPlaceCard(place, index)));
}

function applyMapFilter() {
  const trailStops = mapExperiences[activeMapTrail]?.stops;
  mapMarkers.querySelectorAll(".map-pin").forEach(pin => {
    const place = places.find(item => item.id === pin.dataset.placeId);
    const matchesCategory = activeFilter === "all" || place?.category === activeFilter;
    const stopIndex = trailStops?.indexOf(place?.id) ?? -1;
    const matchesTrail = !trailStops || stopIndex >= 0;
    const number = pin.querySelector(".map-pin-number");
    pin.classList.toggle("is-hidden", !(matchesCategory && matchesTrail));
    pin.classList.toggle("is-trail-stop", Boolean(trailStops && stopIndex >= 0));
    if (number) number.textContent = trailStops && stopIndex >= 0 ? String(stopIndex + 1).padStart(2, "0") : "";
    pin.setAttribute("aria-label", trailStops && stopIndex >= 0
      ? `Stop ${stopIndex + 1}: ${place.name}`
      : `Show ${place.name} on the map`);
  });
  const selectedVisible = selectedMapPlace &&
    (activeFilter === "all" || selectedMapPlace.category === activeFilter) &&
    (!trailStops || trailStops.includes(selectedMapPlace.id));
  if (!selectedVisible) {
    const firstVisible = places.find(place =>
      (activeFilter === "all" || place.category === activeFilter) &&
      (!trailStops || trailStops.includes(place.id))
    );
    if (firstVisible) selectMapPlace(firstVisible);
  }
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderPlaces();
    applyMapFilter();
  });
});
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
document.addEventListener("tce-language-change", () => { if (places.length) { renderPlaces(); if (selectedMapPlace) selectMapPlace(selectedMapPlace); } });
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
