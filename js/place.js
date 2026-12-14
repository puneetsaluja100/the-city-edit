const content = document.querySelector("#place-content");
const categoryLabels = {
  en: { food: "Food & drink", heritage: "Heritage", outdoors: "Outdoors" },
  hi: { food: "खाना-पीना", heritage: "विरासत", outdoors: "घूमने की जगहें" }
};
const placeHindi = {
  "kishore-sagar":{name:"किशोर सागर तालाब",area:"किशोर सागर, गुमानपुरा",teaser:"कोटा की जानी-पहचानी झील किनारे की जगह। जगमंदिर के नज़ारे, शाम की सैर और पास की KST चौपाटी।"},
  "jagmandir-palace":{name:"जगमंदिर पैलेस",area:"किशोर सागर",teaser:"झील के बीच बना महल, जो किशोर सागर की पहचान है। कोटा के शाही अतीत की एक खूबसूरत झलक।"},
  "garh-palace":{name:"गढ़ पैलेस",area:"पुराना कोटा",teaser:"कोटा के शासकों, कला और खास स्थापत्य से जुड़ा ऐतिहासिक महल परिसर।"},
  "chambal-riverfront":{name:"कोटा रिवरफ्रंट",area:"चंबल नदी",teaser:"चंबल किनारे बने भव्य स्मारकों, नक्काशीदार स्थापत्य और नदी के नज़ारों को करीब से देखें।",story:"चंबल नदी के किनारे बना कोटा रिवरफ्रंट अपनी भव्य वास्तुकला और नदी के किनारे बने रास्तों के लिए जाना जाता है। यहाँ धीरे-धीरे चलते हुए ऊँची संरचनाओं, पत्थर की बारीक कारीगरी, सीढ़ीनुमा किनारों और नदी के खुले नज़ारों को करीब से देखा जा सकता है।"},
  "seven-wonders-park":{name:"सेवन वंडर्स पार्क",area:"किशोर सागर",teaser:"झील किनारे बना पार्क, जहाँ दुनिया की मशहूर इमारतों की छोटी प्रतिकृतियाँ और फोटो लेने लायक नज़ारे मिलते हैं।"},
  "kota-kachori":{name:"कोटा कचौरी ट्रेल",area:"शहर के अलग-अलग हिस्सों में",teaser:"कोटा के स्वाद की एक खोज: स्थानीय कचौरी, उनकी फिलिंग और नाश्ते की पसंदीदा दुकानों की कहानी।"}
};
const riverfrontEditorial = {
  en: {
    kicker:"A RIVERSIDE LANDMARK",
    intro:"Kota Riverfront is one of the city's most visually striking public spaces along the Chambal. Its scale is best appreciated slowly: look beyond the skyline to carved stone, sculptural details, stepped edges and long views across the water.",
    second:"The river is the anchor of the experience. Move your gaze between the architecture and the water, notice how the structures frame the river, and leave room for an unhurried photo stop. The changing light gives the stonework a different character through the day.",
    highlights:[
      ["01","Architecture worth a closer look","Towers, arches and sculpted surfaces give the river edge a distinctive visual identity."],
      ["02","Views that open up","Pause to take in the broad river setting and the contrast between built forms and water."],
      ["03","A slower photo walk","Look for changing reflections, textures and warm light rather than rushing from one frame to the next."]
    ],
    visitTitle:"Before you go",
    visitText:"Check current access, opening hours and ticket information before setting out. Visitor rules can change; we have deliberately left unverified timings and fees out of this guide."
  },
  hi: {
    kicker:"चंबल किनारे की खास पहचान",
    intro:"चंबल नदी के किनारे बना कोटा रिवरफ्रंट शहर की सबसे आकर्षक सार्वजनिक जगहों में से एक है। इसे जल्दबाज़ी में देखने के बजाय थोड़ा समय लेकर अनुभव करें—ऊँची संरचनाओं, पत्थर की नक्काशी, सीढ़ीनुमा किनारों और नदी के खुले नज़ारों पर ध्यान दें।",
    second:"इस जगह का केंद्र चंबल नदी है। कभी वास्तुकला को देखें, कभी पानी की ओर नज़र डालें और तस्वीरों के लिए भी थोड़ा ठहरें। दिन के अलग-अलग समय में बदलती रोशनी पत्थर की बनावट और इमारतों को अलग अंदाज़ देती है।",
    highlights:[
      ["01","करीब से देखने लायक वास्तुकला","ऊँची संरचनाएँ, मेहराब और नक्काशीदार सतहें इस जगह को खास पहचान देती हैं।"],
      ["02","खुले नदी के नज़ारे","कुछ पल रुककर नदी के विस्तार और उसके किनारे बनी संरचनाओं के मेल को देखें।"],
      ["03","धीरे-धीरे तस्वीरें लें","एक फ्रेम से दूसरे फ्रेम तक भागने के बजाय रोशनी, परछाइयों और पत्थर की बनावट को महसूस करें।"]
    ],
    visitTitle:"जाने से पहले",
    visitText:"निकलने से पहले प्रवेश, खुलने के समय और टिकट से जुड़ी ताज़ा जानकारी की पुष्टि कर लें। नियम बदल सकते हैं, इसलिए इस गाइड में अपुष्ट समय या शुल्क नहीं दिए गए हैं।"
  }
};
function lang(){ return window.tceLanguage?.() === "hi" ? "hi" : "en"; }
function t(key, fallback){ return window.tceT ? window.tceT(key, fallback) : fallback; }
function localPlace(place, field) { return lang() === "hi" && placeHindi[place.id]?.[field] ? placeHindi[place.id][field] : place[field]; }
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
  if (external) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
  parent.append(link);
  return link;
}
function shareUrl(){
  if (window.tceShareUrl) return window.tceShareUrl();
  const url = new URL(window.location.href);
  url.searchParams.set("lang", lang());
  return url.href;
}
function renderPlace(place) {
  const language = lang();
  const editorial = place.id === "chambal-riverfront" ? riverfrontEditorial[language] : null;
  const displayName = localPlace(place, "name") || place.name;
  document.title = displayName + " — The City Edit";
  const hero = document.createElement("section");
  hero.className = "detail-hero" + (place.id === "chambal-riverfront" ? " detail-hero-riverfront" : "");
  const imageWrap = document.createElement("div");
  imageWrap.className = "detail-cover-wrap";
  if (place.images?.cover) {
    const image = document.createElement("img");
    image.className = "detail-cover";
    image.src = place.images.cover;
    image.alt = displayName + " in Kota";
    image.onerror = () => imageWrap.replaceChildren(Object.assign(document.createElement("div"), {className:"detail-cover-placeholder",textContent:"KOTA"}));
    imageWrap.append(image);
  } else {
    addText("div", "detail-cover-placeholder", "THE CITY EDIT", imageWrap);
  }
  const imageLabel = document.createElement("span");
  imageLabel.className = "detail-cover-label";
  imageLabel.textContent = editorial ? editorial.kicker : "THE KOTA EDIT";
  imageWrap.append(imageLabel);

  const heading = document.createElement("div");
  heading.className = "detail-heading";
  addText("p", "eyebrow", categoryLabels[language][place.category] || (language === "hi" ? "स्थानीय जगह" : "A local find"), heading);
  addText("h1", "", displayName, heading);
  addText("p", "detail-area", localPlace(place, "area") || place.area || "Kota, Rajasthan", heading);
  addText("p", "detail-teaser", localPlace(place, "teaser") || place.teaser || "", heading);
  const actions = document.createElement("div");
  actions.className = "detail-actions";
  addAction(t("openMaps", "Open in Google Maps ↗"), place.mapsUrl, "button button-dark", actions, true);
  const share = document.createElement("a");
  share.className = "button button-outline";
  share.textContent = t("sharePlace", "Share on WhatsApp ↗");
  const updateShare = () => {
    const name = localPlace(place, "name") || place.name;
    const message = lang() === "hi"
      ? name + " की खूबसूरती देखिए! इस जगह की कहानी और तस्वीरें The City Edit पर पढ़ें:"
      : "Discover " + name + " in Kota. Explore its story and photos with The City Edit:";
    share.href = "https://wa.me/?text=" + encodeURIComponent(message + " " + shareUrl());
    share.target = "_blank";
    share.rel = "noopener noreferrer";
  };
  updateShare();
  document.addEventListener("tce-language-change", updateShare);
  actions.append(share);
  heading.append(actions);
  hero.append(imageWrap, heading);
  content.replaceChildren(hero);

  const body = document.createElement("section");
  body.className = "detail-body";
  const story = document.createElement("article");
  story.className = "detail-story";
  addText("p", "eyebrow", editorial ? editorial.kicker : t("closerLook", "A CLOSER LOOK"), story);
  addText("h2", "", place.id === "chambal-riverfront" ? (language === "hi" ? "नदी, नज़ारे और स्थापत्य।" : "Where the river meets the city.") : t("storyTitle", "The story of this place."), story);
  addText("p", "detail-lead", editorial ? editorial.intro : (localPlace(place, "story") || localPlace(place, "teaser") || place.story || place.teaser || ""), story);
  if (editorial) {
    addText("p", "", editorial.second, story);
    const highlights = document.createElement("section");
    highlights.className = "detail-highlights";
    addText("p", "eyebrow", language === "hi" ? "यहाँ क्या देखें" : "THE DETAILS", highlights);
    const highlightGrid = document.createElement("div");
    highlightGrid.className = "highlight-grid";
    editorial.highlights.forEach(([number,title,description]) => {
      const item = document.createElement("article");
      item.className = "highlight-card";
      addText("span", "highlight-number", number, item);
      addText("h3", "", title, item);
      addText("p", "", description, item);
      highlightGrid.append(item);
    });
    highlights.append(highlightGrid);
    story.append(highlights);
  }
  const galleryPaths = (place.images?.gallery || []).filter(Boolean);
  if (galleryPaths.length) {
    const gallerySection = document.createElement("section");
    gallerySection.className = "detail-photo-section";
    addText("p", "eyebrow", language === "hi" ? "तस्वीरों में कोटा" : "A CLOSER LOOK IN FRAMES", gallerySection);
    const gallery = document.createElement("div");
    gallery.className = "detail-gallery";
    galleryPaths.forEach((src, index) => {
      const figure = document.createElement("figure");
      const image = document.createElement("img");
      image.src = src;
      image.alt = displayName + " — " + (language === "hi" ? "तस्वीर " : "photo ") + (index + 1);
      image.loading = "lazy";
      image.onerror = () => figure.remove();
      figure.append(image);
      gallery.append(figure);
    });
    gallerySection.append(gallery);
    story.append(gallerySection);
  }

  const aside = document.createElement("aside");
  aside.className = "detail-aside";
  addText("p", "eyebrow", t("planVisit", "PLAN YOUR VISIT"), aside);
  addText("h2", "", t("usefulBits", "The useful bits."), aside);
  const facts = [
    [t("bestTime", "Best time"), place.bestTime],
    [t("openingHours", "Opening hours"), place.timings],
    [t("entryFee", "Entry fee"), place.entryFee],
    [t("duration", "Time to spend"), place.duration]
  ].filter(([, value]) => value);
  if (facts.length) facts.forEach(([label,value]) => addText("p", "detail-fact", label + ": " + value, aside));
  else addText("p", "detail-pending", t("detailsPending", "Visitor details will be added after verification."), aside);
  if (editorial) {
    const visitCard = document.createElement("div");
    visitCard.className = "visit-card";
    addText("span", "visit-card-mark", "01", visitCard);
    addText("h3", "", editorial.visitTitle, visitCard);
    addText("p", "", editorial.visitText, visitCard);
    aside.append(visitCard);
  }
  addText("div", "detail-note", t("verifiedNote", "We publish practical details only when they have been checked."), aside);
  body.append(story, aside);
  content.append(body);
}
async function initialise() {
  const id = new URLSearchParams(window.location.search).get("id");
  if (!id) { showError(); return; }
  try {
    const response = await fetch("data/places/kota.json");
    if (!response.ok) throw new Error("Could not load places (" + response.status + ")");
    const places = await response.json();
    const place = places.find(item => item.id === id);
    if (!place) { showError(); return; }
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
