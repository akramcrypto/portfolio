import { createMotion } from './motion.js?v=18';

(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var EMAIL = ['akramlaamim', 'gmail', 'com'];
  EMAIL = EMAIL[0] + '@' + EMAIL[1] + '.' + EMAIL[2];

  var I18N = {
    en: {
      'meta.title': 'Akram | AI content creator & visual designer',
      'meta.desc': 'Akram (@_ak4lm) is an AI content creator and visual designer in Agadir, Morocco. Product ads, campaign visuals, carousels and interface work.',
      'nav.work': 'Work', 'nav.about': 'About', 'nav.contact': 'Contact',
      'nav.cta': 'Get in touch', 'nav.lang': 'Language', 'nav.saved': 'Show saved pieces',
      'hero.pill': 'AI content creator',
      'hero.h1a': 'Ads that look', 'hero.h1b': 'shot,', 'hero.h1c': 'not prompted.',
      'hero.lede': 'Product ads, campaign visuals, carousels and interface work. Each piece is directed, typeset and lit by hand, then finished in one accent colour.',
      'hero.cta1': 'See the work', 'hero.cta2': 'DM on Instagram',
      'hero.latest': 'Latest', 'hero.launch': 'Launch campaign',
      'stats.pieces': 'Pieces', 'stats.brands': 'Brands', 'stats.cats': 'Categories',
      'strip.label': 'Brands in this set',
      'work.pill': 'Selected work',
      'work.h2': 'Product ads and campaign visuals',
      'work.note': 'AI-directed renders, typeset and lit into finished ads. Bilingual headlines, one accent colour, no decoration.',
      'work.filterAria': 'Filter work', 'work.search': 'Search the work', 'work.clear': 'Clear search',
      'work.featured': 'Featured', 'work.empty': 'Nothing matches that search.', 'work.count': '{n} pieces', 'work.count1': '{n} piece',
      'card.save': 'Save to favourites',
      'cat.all': 'All', 'cat.product-ads': 'Product ads', 'cat.campaigns': 'Campaigns',
      'cat.carousels': 'Carousels', 'cat.posters': 'Posters', 'cat.sports': 'Sports', 'cat.typography': 'Typography', 'cat.3d': '3D & composite', 'cat.saved': 'Saved',
      'band.t': 'More pieces, posted as they are finished',
      'about.pill': 'About',
      'about.s1t': 'Product ads', 'about.s1': 'Launch visuals and ad sets, bilingual headlines, built for feed and story.',
      'about.s2t': 'Campaigns & carousels', 'about.s2': 'Key visuals and frame sequences that carry one idea across a whole set.',
      'about.s3t': 'Type & posters', 'about.s3': 'Poster series, type-led artwork and print-ready masters.',
      'about.s1t': 'Publicités produit', 'about.s1': 'Visuels de lancement et séries d\u2019annonces, titres bilingues, pensés pour le feed et la story.',
      'about.s2t': 'Campagnes & carrousels', 'about.s2': 'Visuels clés et séquences qui portent une idée sur toute la série.',
      'about.s3t': 'Typographie & affiches', 'about.s3': 'Séries d\u2019affiches, compositions typographiques et fichiers prêts à imprimer.',
      'about.s1t': 'إعلانات المنتجات', 'about.s1': 'صور الإطلاق ومجموعات الإعلانات بعناوين بلغتين، مهيّأة للفيد والستوري.',
      'about.s2t': 'الحملات والكاروسيل', 'about.s2': 'صورة رئيسية وتسلسل إطارات يحمل فكرة واحدة عبر المجموعة.',
      'about.s3t': 'الخطوط والملصقات', 'about.s3': 'سلاسل ملصقات وأعمال خطية وملفات جاهزة للطباعة.',
      'about.text': 'I\u2019m Akram <span class="about__ar">\u0623\u0643\u0631\u0645</span>, an AI content creator in Agadir. I take a product launch from the headline down: the line, the type, the render, the crop it ships in. <em>Nothing decorative.</em>',
      'about.based': 'Based', 'about.basedV': 'Agadir, Morocco',
      'about.focus': 'Focus', 'about.focusV': 'Product ads, series & carousels, UI/UX',
      'about.status': 'Status', 'about.statusV': 'Open for commissions',
      'contact.pill': 'Contact',
      'contact.h2': 'Have a product that needs a campaign?',
      'contact.note': 'Product ads, campaign visuals, carousels or interface work. Tell me what you are launching and when it has to land.',
      'form.name': 'Name', 'form.email': 'Email', 'form.msg': 'Message', 'form.send': 'Send the message',
      'form.hint': 'Opens your mail app with the message ready to send.',
      'form.err': 'Please add your name, a valid email and a message.',
      'form.ready': 'Your mail app should open with the message. If nothing happens, write to {email}.',
      'foot.set': 'Set in Bricolage Grotesque, Instrument Sans and Noto Sans Arabic', 'foot.top': 'Back to top',
      'lb.close': 'Close', 'lb.prev': 'Previous piece', 'lb.next': 'Next piece'
    },
    fr: {
      'meta.title': 'Akram | Cr\u00e9ateur de contenu IA et designer visuel',
      'meta.desc': 'Akram (@_ak4lm) est cr\u00e9ateur de contenu IA et designer visuel \u00e0 Agadir, au Maroc. Pubs produit, visuels de campagne, carrousels et interfaces.',
      'nav.work': 'Projets', 'nav.about': '\u00c0 propos', 'nav.contact': 'Contact',
      'nav.cta': '\u00c9crire', 'nav.lang': 'Langue', 'nav.saved': 'Voir les pi\u00e8ces enregistr\u00e9es',
      'hero.pill': 'Cr\u00e9ateur de contenu IA',
      'hero.h1a': 'Des visuels qui ont l\u2019air', 'hero.h1b': 'tourn\u00e9s,', 'hero.h1c': 'pas g\u00e9n\u00e9r\u00e9s.',
      'hero.lede': 'Pubs produit, visuels de campagne, carrousels et interfaces. Chaque pi\u00e8ce est dirig\u00e9e, compos\u00e9e et \u00e9clair\u00e9e \u00e0 la main, puis finie dans une seule couleur d\u2019accent.',
      'hero.cta1': 'Voir les projets', 'hero.cta2': '\u00c9crire sur Instagram',
      'hero.latest': 'Dernier', 'hero.launch': 'Campagne de lancement',
      'stats.pieces': 'Pi\u00e8ces', 'stats.brands': 'Marques', 'stats.cats': 'Cat\u00e9gories',
      'strip.label': 'Marques de cette s\u00e9lection',
      'work.pill': 'Projets s\u00e9lectionn\u00e9s',
      'work.h2': 'Pubs produit et visuels de campagne',
      'work.note': 'Rendus dirig\u00e9s par IA, compos\u00e9s et \u00e9clair\u00e9s en annonces finies. Titres bilingues, une couleur d\u2019accent, aucune d\u00e9coration.',
      'work.filterAria': 'Filtrer les projets', 'work.search': 'Rechercher', 'work.clear': 'Effacer la recherche',
      'work.featured': 'S\u00e9lection', 'work.empty': 'Aucun r\u00e9sultat.', 'work.count': '{n} pi\u00e8ces', 'work.count1': '{n} pi\u00e8ce',
      'card.save': 'Ajouter aux favoris',
      'cat.all': 'Tout', 'cat.product-ads': 'Pubs produit', 'cat.campaigns': 'Campagnes',
      'cat.carousels': 'Carrousels', 'cat.posters': 'Affiches', 'cat.sports': 'Sport', 'cat.typography': 'Typographie', 'cat.3d': '3D & compositing', 'cat.saved': 'Enregistr\u00e9s',
      'band.t': 'D\u2019autres pi\u00e8ces, publi\u00e9es au fur et \u00e0 mesure',
      'about.pill': '\u00c0 propos',
      'about.text': 'Je suis Akram <span class="about__ar">\u0623\u0643\u0631\u0645</span>, cr\u00e9ateur de contenu IA \u00e0 Agadir. Je prends un lancement produit depuis le titre jusqu\u2019au recadrage : la phrase, la typographie, le rendu, le format final. <em>Rien de d\u00e9coratif.</em>',
      'about.based': 'Bas\u00e9 \u00e0', 'about.basedV': 'Agadir, Maroc',
      'about.focus': 'Sp\u00e9cialit\u00e9s', 'about.focusV': 'Pubs produit, s\u00e9ries & carrousels, UI/UX',
      'about.status': 'Statut', 'about.statusV': 'Disponible pour missions',
      'contact.pill': 'Contact',
      'contact.h2': 'Un produit \u00e0 mettre en campagne ?',
      'contact.note': 'Pubs produit, visuels de campagne, carrousels ou interfaces. Dites-moi ce que vous lancez et quand cela doit sortir.',
      'form.name': 'Nom', 'form.email': 'E-mail', 'form.msg': 'Message', 'form.send': 'Envoyer le message',
      'form.hint': 'Ouvre votre application mail avec le message pr\u00eat.',
      'form.err': 'Ajoutez votre nom, un e-mail valide et un message.',
      'form.ready': 'Votre application mail devrait s\u2019ouvrir. Sinon, \u00e9crivez \u00e0 {email}.',
      'foot.set': 'Compos\u00e9 en Bricolage Grotesque, Instrument Sans et Noto Sans Arabic', 'foot.top': 'Haut de page',
      'lb.close': 'Fermer', 'lb.prev': 'Pi\u00e8ce pr\u00e9c\u00e9dente', 'lb.next': 'Pi\u00e8ce suivante'
    },
    ar: {
      'meta.title': 'أكرم | صانع محتوى بالذكاء الاصطناعي ومصمم بصري',
      'meta.desc': 'أكرم (@_ak4lm) صانع محتوى بالذكاء الاصطناعي ومصمم بصري من أكادير، المغرب. إعلانات منتجات، مرئيات حملات، كاروسيل وواجهات.',
      'nav.work': 'الأعمال', 'nav.about': 'نبذة', 'nav.contact': 'تواصل',
      'nav.cta': 'تواصل معي', 'nav.lang': 'اللغة', 'nav.saved': 'عرض الأعمال المحفوظة',
      'hero.pill': 'صانع محتوى بالذكاء الاصطناعي',
      'hero.h1a': 'إعلانات تبدو', 'hero.h1b': 'مصوّرة،', 'hero.h1c': 'لا مولّدة.',
      'hero.lede': 'إعلانات منتجات، مرئيات حملات، كاروسيل وواجهات. كل عمل يُدار ويُصفّ ويُضاء يدويًا، ثم يُنهى بلون مميز واحد.',
      'hero.cta1': 'شاهد الأعمال', 'hero.cta2': 'راسلني على إنستغرام',
      'hero.latest': 'الأحدث', 'hero.launch': 'حملة إطلاق',
      'stats.pieces': 'أعمال', 'stats.brands': 'علامات', 'stats.cats': 'فئات',
      'strip.label': 'علامات في هذه المجموعة',
      'work.pill': 'أعمال مختارة',
      'work.h2': 'إعلانات منتجات ومرئيات حملات',
      'work.note': 'صور موجّهة بالذكاء الاصطناعي، مصفوفة ومضاءة كإعلانات نهائية. عناوين بلغتين، لون مميز واحد، بلا زخرفة.',
      'work.filterAria': 'تصفية الأعمال', 'work.search': 'ابحث في الأعمال', 'work.clear': 'مسح البحث',
      'work.featured': 'مميّز', 'work.empty': 'لا نتائج مطابقة.', 'work.count': '{n} عمل', 'work.count1': 'عمل واحد',
      'card.save': 'أضف إلى المفضلة',
      'cat.all': 'الكل', 'cat.product-ads': 'إعلانات منتجات', 'cat.campaigns': 'حملات',
      'cat.carousels': 'كاروسيل', 'cat.posters': 'ملصقات', 'cat.sports': 'رياضة', 'cat.typography': 'تايبوغرافي', 'cat.3d': 'ثلاثي الأبعاد', 'cat.saved': 'المحفوظة',
      'band.t': 'أعمال أخرى تُنشر أولًا بأول',
      'about.pill': 'نبذة',
      'about.text': 'أنا أكرم، صانع محتوى بالذكاء الاصطناعي من أكادير. آخذ إطلاق المنتج من العنوان حتى القصّة النهائية: الجملة، والخط، والصورة، والمقاس الذي يُنشر به. <em>لا شيء للزينة.</em>',
      'about.based': 'المقر', 'about.basedV': 'أكادير، المغرب',
      'about.focus': 'التخصص', 'about.focusV': 'إعلانات منتجات، سلاسل وكاروسيل، واجهات',
      'about.status': 'الحالة', 'about.statusV': 'متاح للعمل',
      'contact.pill': 'تواصل',
      'contact.h2': 'هل لديك منتج يحتاج حملة؟',
      'contact.note': 'إعلانات منتجات، مرئيات حملات، كاروسيل أو واجهات. أخبرني بما تُطلقه ومتى يجب أن يظهر.',
      'form.name': 'الاسم', 'form.email': 'البريد الإلكتروني', 'form.msg': 'الرسالة', 'form.send': 'أرسل الرسالة',
      'form.hint': 'يفتح تطبيق البريد ورسالتك جاهزة للإرسال.',
      'form.err': 'أضف اسمك وبريدًا صحيحًا ورسالة.',
      'form.ready': 'يفترض أن يفتح تطبيق البريد رسالتك. إن لم يحدث، راسلني على {email}.',
      'foot.set': 'مُصفّ بخطوط Bricolage Grotesque وInstrument Sans وNoto Sans Arabic', 'foot.top': 'إلى الأعلى',
      'lb.close': 'إغلاق', 'lb.prev': 'العمل السابق', 'lb.next': 'العمل التالي'
    }
  };

  document.documentElement.classList.add('js');

  var LANG_KEY = 'akram.lang';
  var SAVE_KEY = 'akram.saved';
  var cards = $$('.card');
  var state = { lang: 'en', filter: 'all', q: '', saved: {} };

  var motionAPI = {
    motionOn: function () { return false; },
    renderMotion: function () { render(); }
  };

  try {
    var stored = localStorage.getItem(LANG_KEY);
    if (stored && I18N[stored]) state.lang = stored;
    var s = JSON.parse(localStorage.getItem(SAVE_KEY) || '[]');
    s.forEach(function (id) { state.saved[id] = 1; });
  } catch (e) {}

  function t(key) {
    var d = I18N[state.lang] || I18N.en;
    return d[key] !== undefined ? d[key] : (I18N.en[key] || '');
  }

  /* ── language ───────────────────────────────────────── */
  function applyLang(lang) {
    if (!I18N[lang]) lang = 'en';
    state.lang = lang;
    var root = document.documentElement;
    root.lang = lang;
    root.dir = (lang === 'ar') ? 'rtl' : 'ltr';

    $$('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n'));
      var keep = el.querySelector('[data-count-for]');
      if (keep) {
        var first = el.firstChild;
        if (first && first.nodeType === 3) first.nodeValue = val;
        else el.insertBefore(document.createTextNode(val), keep);
      } else {
        el.textContent = val;
      }
    });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-placeholder]').forEach(function (el) { el.placeholder = t(el.getAttribute('data-i18n-placeholder')); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });

    cards.forEach(function (card) {
      var name = card.querySelector('.card__name');
      var tag = card.querySelector('.card__tag');
      var img = card.querySelector('img');
      var open = card.querySelector('.card__open');
      var n = name.getAttribute('data-name-' + lang) || name.getAttribute('data-name-en');
      name.textContent = n;
      tag.textContent = tag.getAttribute('data-tag-' + lang) || tag.getAttribute('data-tag-en');
      img.alt = img.getAttribute('data-alt-' + lang) || img.getAttribute('data-alt-en');
      open.setAttribute('aria-label', n);
    });

    $$('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });

    document.title = t('meta.title');
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t('meta.desc'));

    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    render();
  }

  $$('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
  });

  /* ── filter + search ────────────────────────────────── */
  function catOf(card) { return card.getAttribute('data-cat'); }

  function matches(card) {
    if (state.filter === 'saved') {
      if (!state.saved[card.getAttribute('data-id')]) return false;
    } else if (state.filter === 'typography') {
      if (!card.hasAttribute('data-typo')) return false;
    } else if (state.filter !== 'all') {
      if (catOf(card) !== state.filter) return false;
    }
    if (state.q) {
      var hay = (card.getAttribute('data-search') || '') + ' ' +
                (card.querySelector('.card__name').textContent || '') + ' ' +
                (card.querySelector('.card__tag').textContent || '');
      if (hay.toLowerCase().indexOf(state.q) === -1) return false;
    }
    return true;
  }

  function countFor(key) {
    if (key === 'all') return cards.length;
    if (key === 'saved') return Object.keys(state.saved).length;
    if (key === 'typography') return cards.filter(function (c) { return c.hasAttribute('data-typo'); }).length;
    return cards.filter(function (c) { return catOf(c) === key; }).length;
  }

  function render() {
    var shown = 0;
    cards.forEach(function (card) {
      var ok = matches(card);
      card.hidden = !ok;
      if (ok) shown++;
    });
    $$('.chip').forEach(function (chip) {
      var key = chip.getAttribute('data-filter');
      var n = countFor(key);
      var out = chip.querySelector('.chip__n');
      if (out) out.textContent = n ? String(n) : '';
      chip.setAttribute('aria-pressed', String(state.filter === key));
      if (key === 'saved' && n === 0 && state.filter !== 'saved') chip.hidden = true;
      else chip.hidden = false;
    });
    var res = $('#result');
    if (res) res.textContent = t(shown === 1 ? 'work.count1' : 'work.count').replace('{n}', String(shown));
    var empty = $('#empty');
    if (empty) empty.hidden = shown > 0;
    var toggle = $('#saved-toggle');
    if (toggle) toggle.setAttribute('aria-pressed', String(state.filter === 'saved'));
  }

  function syncURL() {
    if (!history.replaceState) return;
    var parts = [];
    if (state.filter && state.filter !== 'all') parts.push('category=' + encodeURIComponent(state.filter));
    if (state.q) parts.push('q=' + encodeURIComponent(state.q));
    var url = location.pathname + (parts.length ? '?' + parts.join('&') : '') + (state.filter === 'all' && !state.q ? '' : '');
    if (url !== location.pathname + location.search) history.replaceState(null, '', url);
  }

  function applyURL() {
    var params = new URLSearchParams(location.search);
    var cat = params.get('category');
    var query = params.get('q') || '';
    if (cat && $$('.chip').some(function (c) { return c.getAttribute('data-filter') === cat; })) {
      state.filter = cat;
    } else {
      state.filter = 'all';
    }
    state.q = query.trim().toLowerCase();
    if (q) q.value = query;
    if (qClear) qClear.hidden = !state.q;
    render();
    if (motionAPI.motionOn()) motionAPI.renderMotion();
  }

  $$('.chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      state.filter = chip.getAttribute('data-filter');
      syncURL();
      motionAPI.renderMotion();
      if (state.filter === 'saved' && !countFor('saved')) {
        state.filter = 'all'; render();
      }
    });
  });

  var q = $('#q'), qClear = $('#q-clear');
  if (q) {
    q.addEventListener('input', function () {
      state.q = q.value.trim().toLowerCase();
      if (qClear) qClear.hidden = !state.q;
      render();
      syncURL();
    });
  }
  if (qClear) {
    qClear.addEventListener('click', function () {
      q.value = ''; state.q = ''; qClear.hidden = true; render(); syncURL(); q.focus();
    });
  }

  /* a filtered view is a shareable URL; back/forward restores it */
  applyURL();
  window.addEventListener('popstate', function () { applyURL(); });

  /* ── saved ──────────────────────────────────────────── */
  function persistSaved() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(Object.keys(state.saved))); } catch (e) {}
  }
  function paintSaved() {
    cards.forEach(function (card) {
      var id = card.getAttribute('data-id');
      var on = !!state.saved[id];
      card.classList.toggle('is-saved', on);
      var b = card.querySelector('.card__save');
      if (b) b.setAttribute('aria-pressed', String(on));
    });
    var c = $('#saved-count');
    if (c) c.textContent = String(Object.keys(state.saved).length);
  }
  cards.forEach(function (card) {
    var b = card.querySelector('.card__save');
    if (!b) return;
    b.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var id = card.getAttribute('data-id');
      if (state.saved[id]) delete state.saved[id]; else state.saved[id] = 1;
      persistSaved(); paintSaved(); render();
    });
  });
  var savedToggle = $('#saved-toggle');
  if (savedToggle) {
    savedToggle.addEventListener('click', function () {
      state.filter = (state.filter === 'saved') ? 'all' : 'saved';
      motionAPI.renderMotion();
      var work = $('#work');
      if (state.filter === 'saved' && work) work.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ── lightbox ───────────────────────────────────────── */
  var lb = $('#lightbox'), lbImg = $('#lb-img'), lbName = $('#lb-name'), lbTag = $('#lb-tag'),
      lbCount = $('#lb-count'), lbClose = $('#lb-close'), lbPrev = $('#lb-prev'), lbNext = $('#lb-next');
  var visible = [], lbIndex = 0, lastFocus = null;

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function show(i) {
    if (!visible.length) return;
    lbIndex = (i + visible.length) % visible.length;
    var card = visible[lbIndex];
    var img = card.querySelector('img');
    lbImg.src = img.getAttribute('src');
    lbImg.alt = img.alt;
    lbName.textContent = card.querySelector('.card__name').textContent;
    lbTag.textContent = card.querySelector('.card__tag').textContent;
    lbCount.textContent = pad(lbIndex + 1) + ' / ' + pad(visible.length);
    var caseLink = document.getElementById('lb-case');
    if (caseLink) caseLink.href = 'work/' + card.getAttribute('data-id') + '.html';
    if (motionAPI.motionOn()) {
      lbImg.style.opacity = '0';
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { lbImg.style.opacity = '1'; });
      });
    }
  }

  function openLb(card) {
    visible = cards.filter(function (c) { return !c.hidden; });
    lastFocus = document.activeElement;
    show(visible.indexOf(card));
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    if (motionAPI.motionOn()) {
      lb.classList.remove('is-open');
      requestAnimationFrame(function () { lb.classList.add('is-open'); });
    }
    if (lbClose) lbClose.focus();
  }
  function closeLb() {
    if (motionAPI.motionOn() && !lb.hidden) {
      lb.classList.remove('is-open');
      window.setTimeout(function () {
        lb.hidden = true;
        document.body.style.overflow = '';
      }, 300);
    } else {
      lb.hidden = true;
      document.body.style.overflow = '';
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  cards.forEach(function (card) {
    var open = card.querySelector('.card__open');
    if (open) open.addEventListener('click', function () { openLb(card); });
  });
  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lbPrev) lbPrev.addEventListener('click', function () { show(lbIndex - 1); });
  if (lbNext) lbNext.addEventListener('click', function () { show(lbIndex + 1); });
  if (lb) {
    lb.addEventListener('click', function (e) {
      if (e.target === lb || e.target.classList.contains('lightbox__fig')) closeLb();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (!lb || lb.hidden) return;
    var rtl = document.documentElement.dir === 'rtl';
    if (e.key === 'Escape') { e.preventDefault(); closeLb(); }
    else if (e.key === 'Tab') {
      var f = lb.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); show(lbIndex + (rtl ? 1 : -1)); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); show(lbIndex + (rtl ? -1 : 1)); }
  });

  var touchX = null, touchY = null;
  if (lb) {
    lb.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      touchX = e.touches[0].clientX; touchY = e.touches[0].clientY;
    }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var t2 = e.changedTouches[0];
      var dx = t2.clientX - touchX, dy = t2.clientY - touchY;
      touchX = null; touchY = null;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return;
      show(lbIndex + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  /* ── contact form ───────────────────────────────────── */
  var form = $('#form'), status = $('#form-status');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name, mail = form.elements.email, msg = form.elements.message;
      var okMail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail.value.trim());
      [name, mail, msg].forEach(function (f) { f.removeAttribute('aria-invalid'); });
      if (!name.value.trim()) name.setAttribute('aria-invalid', 'true');
      if (!okMail) mail.setAttribute('aria-invalid', 'true');
      if (!msg.value.trim()) msg.setAttribute('aria-invalid', 'true');
      if (!name.value.trim() || !okMail || !msg.value.trim()) {
        if (status) status.textContent = t('form.err');
        return;
      }
      var subject = 'Portfolio enquiry from ' + name.value.trim();
      var body = msg.value.trim() + '\n\n' + name.value.trim() + '\n' + mail.value.trim();
      var href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      if (status) {
        status.textContent = t('form.ready').replace('{email}', EMAIL);
      }
      window.location.href = href;
    });
  }

  /* ── featured badges ────────────────────────────────── */
  $$('.card[data-featured="1"] .card__badge').forEach(function (b) { b.hidden = false; });

  /* ── reveal on scroll ───────────────────────────────── */
  var reveals = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }
  setTimeout(function () {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }, 1200);


  /* ── smooth in-page anchors ─────────────────────────── */
  function headOffset() {
    var head = document.querySelector('header') || $('.nav');
    return (head ? head.offsetHeight : 0) + 14;
  }
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.getElementById(id.slice(1));
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + (window.pageYOffset || 0) - headOffset();
      var smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: Math.max(0, top), behavior: smooth ? 'smooth' : 'auto' });
      if (history.replaceState) history.replaceState(null, '', id);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  motionAPI = createMotion({ cards: cards, render: render, $: $, $$: $$ });

  /* ── init ───────────────────────────────────────────── */
  paintSaved();
  applyLang(state.lang);
})();
