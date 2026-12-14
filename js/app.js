const grid = document.querySelector("#places-grid");
const searchInput = document.querySelector("#place-search");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const mapMarkers = document.querySelector("#map-markers");
const mapPanel = {
  category: document.querySelector("#map-panel-category"),
  title: document.querySelector("#map-panel-title"),
  area: document.querySelector("#map-panel-area"),
  teaser: document.querySelector("#map-panel-teaser"),
  image: document.querySelector("#map-panel-image"),
  imageWrap: document.querySelector(".map-panel-image-wrap"),
  link: document.querySelector("#map-panel-link")
};

let places = [];
let activeFilter = "all";
let selectedMapPlace = null;
const mapCanvas = document.querySelector("#city-map-canvas");
const mapWorld = document.querySelector("#map-world");
let mapScale = 1;
let mapOffsetX = 0;
let mapOffsetY = 0;
let dragStart = null;

const categoryLabels = {
  food: "Food & drink",
  heritage: "Heritage",
  outdoors: "Outdoors"
};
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
  symbol.textContent = place.symbol || "✳";
  symbol.setAttribute("aria-hidden", "true");
  const category = document.createElement("span");
  category.className = "place-category";
  category.textContent = categoryLabels[place.category] || "Discover";
  artwork.append(number, symbol, category);

  const info = document.createElement("div");
  info.className = "place-info";
  const title = document.createElement("h3");
  title.textContent = place.name;
  const area = document.createElement("p");
  area.className = "place-area";
  area.textContent = place.area || "Kota, Rajasthan";
  const story = document.createElement("p");
  story.className = "place-story";
  story.textContent = place.teaser;
  const link = document.createElement("a");
  link.className = "place-link";
  link.href = `place.html?id=${encodeURIComponent(place.id)}`;
  link.textContent = "Read the story ↗";
  link.setAttribute("aria-label", `Read the guide to ${place.name}`);
  info.append(title, area, story, link);
  article.append(artwork, info);
  return article;
}

function selectMapPlace(place) {
  selectedMapPlace = place;
  mapMarkers.querySelectorAll(".map-pin").forEach(pin => {
    const selected = pin.dataset.placeId === place.id;
    pin.classList.toggle("is-selected", selected);
    pin.setAttribute("aria-pressed", String(selected));
  });
  mapPanel.category.textContent = categoryLabels[place.category] || "DISCOVER";
  mapPanel.title.textContent = place.name;
  mapPanel.area.textContent = place.area || "Kota, Rajasthan";
  mapPanel.teaser.textContent = place.teaser;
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
  mapPanel.link.href = `place.html?id=${encodeURIComponent(place.id)}`;
  mapPanel.link.textContent = "Read the story ↗";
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
    pin.setAttribute("aria-label", `Show ${place.name} on the map`);
    pin.setAttribute("aria-pressed", "false");
    const symbol = document.createElement("span");
    symbol.textContent = place.symbol || "✳";
    symbol.setAttribute("aria-hidden", "true");
    pin.append(symbol);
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
    const searchable = `${place.name} ${place.area} ${place.teaser} ${place.category}`.toLocaleLowerCase();
    return matchesCategory && searchable.includes(query);
  });
  grid.replaceChildren();
  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No places match that search just yet. Try another word or category.";
    grid.append(empty);
    return;
  }
  filtered.forEach((place, index) => grid.append(createPlaceCard(place, index)));
}

function applyMapFilter() {
  mapMarkers.querySelectorAll(".map-pin").forEach(pin => {
    const place = places.find(item => item.id === pin.dataset.placeId);
    const visible = activeFilter === "all" || place?.category === activeFilter;
    pin.classList.toggle("is-hidden", !visible);
  });
  if (selectedMapPlace && activeFilter !== "all" && selectedMapPlace.category !== activeFilter) {
    const next = places.find(place => place.category === activeFilter);
    if (next) selectMapPlace(next);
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
initialise();
