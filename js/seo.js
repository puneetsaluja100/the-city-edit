(function () {
  function setMeta(selector, attribute, value, createTag, attrs) {
    let element = document.head.querySelector(selector);
    if (!element) {
      element = document.createElement(createTag || "meta");
      Object.entries(attrs || {}).forEach(([key, val]) => element.setAttribute(key, val));
      document.head.append(element);
    }
    element.setAttribute(attribute, value);
  }
  window.tceSetSeo = function ({title, description, url, image, structuredData}) {
    if (title) document.title = title;
    if (description) {
      setMeta('meta[name="description"]', "content", description, "meta", {name:"description"});
      setMeta('meta[property="og:description"]', "content", description, "meta", {property:"og:description"});
      setMeta('meta[name="twitter:description"]', "content", description, "meta", {name:"twitter:description"});
    }
    if (title) {
      setMeta('meta[property="og:title"]', "content", title, "meta", {property:"og:title"});
      setMeta('meta[name="twitter:title"]', "content", title, "meta", {name:"twitter:title"});
    }
    if (url) {
      let canonical = document.head.querySelector('link[rel="canonical"]');
      if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.append(canonical); }
      canonical.href = url;
      setMeta('meta[property="og:url"]', "content", url, "meta", {property:"og:url"});
    }
    if (image) {
      setMeta('meta[property="og:image"]', "content", image, "meta", {property:"og:image"});
      setMeta('meta[name="twitter:image"]', "content", image, "meta", {name:"twitter:image"});
    }
    if (structuredData) {
      let script = document.getElementById("tce-structured-data");
      if (!script) { script = document.createElement("script"); script.id = "tce-structured-data"; script.type = "application/ld+json"; document.head.append(script); }
      script.textContent = JSON.stringify(structuredData);
    }
  };
})();