(() => {
  const main = document.querySelector('[data-place-id]');
  if (!main) return;
  const {placeId, placeName, placeNameHi} = main.dataset;
  const text = Array.from(document.querySelectorAll('[data-hi]'), el => [el, el.textContent]);
  const images = Array.from(document.querySelectorAll('[data-alt-hi]'), el => [el, el.alt]);
  const related = Array.from(document.querySelectorAll('[data-related-language]'), el => [el, el.getAttribute('href')]);
  const share = document.getElementById('place-share');
  const canonical = document.querySelector('link[rel="canonical"]').href;
  function update(language) {
    const hi = language === 'hi';
    text.forEach(([el, en]) => { el.textContent = hi ? el.dataset.hi : en; });
    images.forEach(([el, en]) => { el.alt = hi ? el.dataset.altHi : en; });
    related.forEach(([el, path]) => {
      const url = new URL(path, canonical);
      url.searchParams.set('lang', hi ? 'hi' : 'en');
      el.href = url.pathname + url.search;
    });
    const url = new URL(canonical);
    url.searchParams.set('lang', hi ? 'hi' : 'en');
    const message = hi ? placeNameHi + ' की कहानी The City Edit पर पढ़ें: ' : 'Discover ' + placeName + ' in Kota with The City Edit: ';
    share.href = 'https://wa.me/?text=' + encodeURIComponent(message + url.href);
    document.querySelector('.place-section-nav')?.setAttribute('aria-label',hi?'इस गाइड में':'On this page');
  }
  document.addEventListener('tce-language-change', event => update(event.detail.language));
  document.addEventListener('DOMContentLoaded', () => {
    const language = window.tceLanguage?.() === 'hi' ? 'hi' : 'en';
    update(language);
    const url = new URL(window.location.href);
    if (url.searchParams.get('id') === placeId) {
      url.searchParams.delete('id');
      window.history.replaceState({}, '', url.href);
    }
    window.tceTrack?.('place_view', {place_id: placeId, place_name: placeName, language});
  }, {once: true});
})();
