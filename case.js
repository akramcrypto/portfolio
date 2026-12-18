/* Case pages: the same three languages as the grid.
   Text lives in data-fr / data-ar on each element, so a page carries its
   own copy and works with no network request. The choice is shared with
   the grid through the same localStorage key. */

var KEY = 'akram.lang';
var LANGS = ['en', 'fr', 'ar'];

function stored() {
  try { return localStorage.getItem(KEY); } catch (e) { return null; }
}

function apply(lang) {
  if (LANGS.indexOf(lang) === -1) lang = 'en';
  var root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var val = lang === 'en' ? null : el.getAttribute('data-' + lang);
    if (!val) {
      if (!el.hasAttribute('data-en')) el.setAttribute('data-en', el.innerHTML);
      val = el.getAttribute('data-en');
    }
    el.innerHTML = val;
  });

  // The nav is shared chrome: it has no per-page data attributes, so it
  // carries its own three labels here and follows the same switch.
  var NAV = { en: ['Work', 'About', 'Contact'], fr: ['Travaux', 'À propos', 'Contact'], ar: ['الأعمال', 'نبذة', 'تواصل'] };
  var links = document.querySelectorAll('.nav__links a');
  if (links.length === 3) {
    for (var i = 0; i < 3; i++) links[i].textContent = NAV[lang][i];
  }

  document.querySelectorAll('[data-case-lang]').forEach(function (b) {
    b.setAttribute('aria-pressed', String(b.getAttribute('data-case-lang') === lang));
  });

  var img = document.querySelector('.case__fig img');
  if (img) {
    var alt = img.getAttribute(lang === 'en' ? 'alt' : 'data-alt-' + lang);
    if (alt) img.setAttribute('alt', alt);
  }

  try { localStorage.setItem(KEY, lang); } catch (e) {}
}

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-case-lang]').forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-case-lang')); });
  });
  apply(stored() || 'en');
});
