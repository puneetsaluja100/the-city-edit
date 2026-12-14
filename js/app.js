const grid = document.querySelector("#places-grid");
const searchInput = document.querySelector("#place-search");
const filterButtons = [...document.querySelectorAll("[data-filter]")];

let places = [];
let activeFilter = "all";

const categoryLabels = {
  food: "Food & drink",
  heritage: "Heritage",
  outdoors: "Outdoors"
};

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
    cover.onerror = () => {
      cover.remove();
      artwork.classList.remove("has-image");
    };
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
  link.href = place.mapsUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Explore directions ↗";
  link.setAttribute("aria-label", `Find directions to ${place.name}`);

  info.append(title, area, story, link);
  article.append(artwork, info);
  return article;
}

function renderPlaces() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const filtered = places.filter((place) => {
    const matchesCategory = activeFilter === "all" || place.category === activeFilter;
    const searchable = `${place.name} ${place.area} ${place.teaser} ${place.category}`.toLocaleLowerCase();
    return matchesCategory && searchable.includes(query);
  });

  grid.replaceChildren();

  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No places match that search just yet. Try another word or category.";
    grid.append(empty);
    return;
  }

  filtered.forEach((place, index) => grid.append(createPlaceCard(place, index)));
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderPlaces();
  });
});

searchInput.addEventListener("input", renderPlaces);

async function initialise() {
  try {
    const response = await fetch("data/places/kota.json");
    if (!response.ok) throw new Error(`Could not load Kota places (${response.status})`);
    places = await response.json();
    renderPlaces();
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
