(function () {
  const id = window.TCE_GA_MEASUREMENT_ID;
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) {
    console.info("The City Edit analytics is not configured yet. Add a GA4 Measurement ID in js/analytics-config.js.");
    return;
  }
  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", id, { send_page_view: true });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.append(script);
  window.tceTrack = function (eventName, parameters) {
    if (typeof window.gtag === "function") window.gtag("event", eventName, parameters || {});
  };
})();