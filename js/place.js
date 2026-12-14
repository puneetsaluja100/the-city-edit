const content = document.querySelector("#place-content");
const categoryLabels = { food: "Food & drink", heritage: "Heritage", outdoors: "Outdoors" };

function addText(tag, className, value, parent) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = value;
  parent.append(element);
  return element;
}

function addAction(label, href, className, parent, external = false) {
  const link = document.createElement("a");
  link.className = className;
  link.href = href;
  link.textContent = label;
  if (external) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  parent.append(link);
  return link;
}

function renderPlace(place) {
  const displayName = window.tceLanguage?.() === "hi" ? ({ "kishore-sagar":"किशोर सागर तालाब","jagmandir-palace":"जगमंदिर पैलेस","garh-palace":"गढ़ पैलेस","chambal-riverfront":"कोटा रिवरफ्रंट","seven-wonders-park":"सेवन वंडर्स पार्क","kota-kachori":"कोटा कचौरी ट्रेल" }[place.id] || place.name) : place.name;
  document.title = `${displayName} — The City Edit`;
  const hero = document.createElement("section");
  hero.className = "detail-hero";

  const imageWrap = document.createElement("div");
  imageWrap.className = "detail-cover-wrap";
  if (place.images?.cover) {
    const image = document.createElement("img");
    image.className = "detail-cover";
    image.src = place.images.cover;
    image.alt = `${place.name} in Kota`;
    image.onerror = () => imageWrap.replaceChildren(Object.assign(document.createElement("div"), {
      className: "detail-cover-placeholder", textContent: (place.symbol === "✳" || place.symbol === "✺") ? "◆" : (place.symbol || "◆")
    }));
    imageWrap.append(image);
  } else {
    addText("div", "detail-cover-placeholder", place.symbol || "✳", imageWrap);
  }

  const heading = document.createElement("div");
  heading.className = "detail-heading";
  addText("p", "eyebrow", categoryLabels[place.category] || "A local find", heading);
  addText("h1", "", displayName, heading);
  addText("p", "detail-area", place.area || "Kota, Rajasthan", heading);
  addText("p", "detail-teaser", place.teaser || "", heading);

  const actions = document.createElement("div");
  actions.className = "detail-actions";
  addAction("Open in Google Maps ↗", place.mapsUrl, "button button-dark", actions, true);
  const share = document.createElement("a");
  share.className = "button button-outline";
  share.type = "button";
  share.textContent = window.tceT ? window.tceT("sharePlace", "Share on WhatsApp ↗") : "Share on WhatsApp ↗";
  share.href = "https://wa.me/?text=" + encodeURIComponent("Kota ki ek aur khaas jagah discover karo — " + displayName + ". Iski story aur details dekho on The City Edit: " + window.location.href);
  share.target = "_blank";
  share.rel = "noopener noreferrer";
  share.addEventListener("click", async (event) => { event.preventDefault(); window.open(share.href, "_blank", "noopener"); return; /*
    const shareData = { title: place.name, text: `Discover ${place.name} with The City Edit`, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        share.textContent = "Link copied ✓";
      } else {
        window.prompt("Copy this link", window.location.href);
      }
    } catch (error) {
      if (error.name !== "AbortError") console.error("Could not share this place", error);
    }
  }); */
  actions.append(share);
  heading.append(actions);
  hero.append(imageWrap, heading);
  content.replaceChildren(hero);

  const body = document.createElement("section");
  body.className = "detail-body";
  const story = document.createElement("div");
  story.className = "detail-story";
  addText("p", "eyebrow", window.tceT ? window.tceT("closerLook", "A CLOSER LOOK") : "A CLOSER LOOK", story);
  addText("h2", "", window.tceT ? window.tceT("storyTitle", "The story of this place.") : "The story of this place.", story);
  addText("p", "", place.story || place.teaser || "We're working on the story behind this place. Check back soon.", story);

  const galleryPaths = (place.images?.gallery || []).filter(Boolean);
  if (galleryPaths.length) {
    const gallery = document.createElement("div");
    gallery.className = "detail-gallery";
    galleryPaths.forEach((src, index) => {
      const image = document.createElement("img");
      image.src = src;
      image.alt = `${place.name} — photo ${index + 1}`;
      image.loading = "lazy";
      image.onerror = () => image.remove();
      gallery.append(image);
    });
    story.append(gallery);
  }

  const aside = document.createElement("aside");
  aside.className = "detail-aside";
  addText("p", "eyebrow", "PLAN YOUR VISIT", aside);
  addText("h2", "", "The useful bits.", aside);
  const facts = [
    ["Best time", place.bestTime],
    ["Opening hours", place.timings],
    ["Entry fee", place.entryFee],
    ["Time to spend", place.duration]
  ].filter(([, value]) => value);
  if (facts.length) {
    facts.forEach(([label, value]) => addText("p", "", `${label}: ${value}`, aside));
  } else {
    addText("p", "", "Visitor details such as timings, entry fees and the best time to visit will be added after verification.", aside);
  }
  addText("div", "detail-note", "We publish practical details only when they have been checked. If something changes, let us know so we can keep this guide useful.", aside);
  body.append(story, aside);
  content.append(body);
}

async function initialise() {
  const id = new URLSearchParams(window.location.search).get("id");
  if (!id) {
    showError();
    return;
  }
  try {
    const response = await fetch("data/places/kota.json");
    if (!response.ok) throw new Error(`Could not load places (${response.status})`);
    const places = await response.json();
    const place = places.find((item) => item.id === id);
    if (!place) {
      showError();
      return;
    }
    window.currentTcePlace = place;
    renderPlace(place);
  } catch (error) {
    console.error(error);
    showError("We couldn't load this guide. Please refresh and try again.");
  }
}

function showError(message = "We couldn't find that place.") {
  content.replaceChildren();
  const panel = document.createElement("div");
  panel.className = "detail-error";
  addText("h1", "", "A little detour.", panel);
  addText("p", "", message, panel);
  addAction("Back to the Kota edit →", "index.html#discover", "", panel);
  content.append(panel);
}

document.addEventListener("tce-language-change", () => { if (window.currentTcePlace) renderPlace(window.currentTcePlace); });
initialise();