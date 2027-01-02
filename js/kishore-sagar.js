(() => {
  // The English article is present in the initial HTML; the shared toggle
  // enhances it in place without altering the canonical URL.
  const text = Array.from(document.querySelectorAll('[data-hi]'), el => [el, el.textContent]);
  const images = Array.from(document.querySelectorAll('[data-alt-hi]'), el => [el, el.alt]);
  const related = Array.from(document.querySelectorAll('[data-related-language]'), el => [el, el.getAttribute('href')]);
  const share = document.getElementById('kishore-share');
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
    const message = hi
      ? 'कोटा के किशोर सागर तालाब की कहानी The City Edit पर पढ़ें: '
      : 'Discover Kishore Sagar Talab in Kota with The City Edit: ';
    share.href = 'https://wa.me/?text=' + encodeURIComponent(message + url.href);
  }
  document.addEventListener('tce-language-change', event => update(event.detail.language));
  document.addEventListener('DOMContentLoaded', () => {
    const language = window.tceLanguage?.() === 'hi' ? 'hi' : 'en';
    update(language);
    // Some Netlify query redirects retain the legacy id; share only the new route.
    const url = new URL(window.location.href);
    if (url.searchParams.get('id') === 'kishore-sagar') {
      url.searchParams.delete('id');
      window.history.replaceState({}, '', url.href);
    }
    window.tceTrack?.('place_view', {place_id: 'kishore-sagar', place_name: 'KST (Kishore Sagar Talab)', language});
  }, {once: true});
})();
