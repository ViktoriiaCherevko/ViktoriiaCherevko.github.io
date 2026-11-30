// Language switch: swaps the text of every [data-i18n] element.
(function () {
  var T = window.TRANSLATIONS || {};
  var nodes = document.querySelectorAll('[data-i18n]');
  var EN = {};
  nodes.forEach(function (n) { EN[n.dataset.i18n] = n.textContent; });
  var buttons = document.querySelectorAll('.lang button');
  function apply(lang) {
    if (lang !== 'en' && !T[lang]) lang = 'en';
    nodes.forEach(function (n) {
      var k = n.dataset.i18n;
      n.textContent = lang === 'en' ? EN[k] : (T[lang][k] || EN[k]);
    });
    document.documentElement.lang = lang;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      apply(b.dataset.lang);
      try { localStorage.setItem('lang', b.dataset.lang); } catch (e) {}
    });
  });
  var start = new URLSearchParams(location.search).get('lang');
  if (!start) { try { start = localStorage.getItem('lang'); } catch (e) {} }
  if (start && start !== 'en') apply(start);
})();
