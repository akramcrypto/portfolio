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
      'about.text': 'I\u2019m Akram <span class="about__ar">\u0623\u0643\u0631\u0645</span>, an AI content creator in Agadir. I start with the type: what it says, how much room it needs, where the eye lands. The render has to earn the rest. <em>Nothing decorative.</em>',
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
      'foot.set': 'Set in Inter Tight, Instrument Serif and Noto Sans Arabic', 'foot.top': 'Back to top',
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
      'about.text': 'Je suis Akram <span class="about__ar">\u0623\u0643\u0631\u0645</span>, cr\u00e9ateur de contenu IA \u00e0 Agadir. Je commence par la typographie : ce qu\u2019elle dit, l\u2019espace qu\u2019il lui faut, o\u00f9 l\u2019\u0153il se pose. Le rendu doit m\u00e9riter le reste. <em>Rien de d\u00e9coratif.</em>',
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
      'foot.set': 'Compos\u00e9 en Inter Tight, Instrument Serif et Noto Sans Arabic', 'foot.top': 'Haut de page',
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
      'about.text': 'أنا أكرم، صانع محتوى بالذكاء الاصطناعي من أكادير. أبدأ بالخط: ما يقوله، وكم مساحة يحتاج، وأين تقع العين. ثم على الصورة أن تستحق الباقي. <em>لا شيء للزينة.</em>',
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
      'foot.set': 'مُصفّ بخطوط Inter Tight وInstrument Serif وNoto Sans Arabic', 'foot.top': 'إلى الأعلى',
      'lb.close': 'إغلاق', 'lb.prev': 'العمل السابق', 'lb.next': 'العمل التالي'
    }
  };

  document.documentElement.classList.add('js');

  var LANG_KEY = 'akram.lang';
  var SAVE_KEY = 'akram.saved';
  var cards = $$('.card');
  var state = { lang: 'en', filter: 'all', q: '', saved: {} };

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

  $$('.chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      state.filter = chip.getAttribute('data-filter');
      renderMotion();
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
    });
  }
  if (qClear) {
    qClear.addEventListener('click', function () {
      q.value = ''; state.q = ''; qClear.hidden = true; render(); q.focus();
    });
  }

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
      renderMotion();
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
    if (motionOn()) {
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
    if (motionOn()) {
      lb.classList.remove('is-open');
      requestAnimationFrame(function () { lb.classList.add('is-open'); });
    }
    if (lbClose) lbClose.focus();
  }
  function closeLb() {
    if (motionOn() && !lb.hidden) {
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


  /* ── motion layer ───────────────────────────────────── */
  var rootEl = document.documentElement;
  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');

  function motionOn() {
    return !reduceMQ.matches && rootEl.classList.contains('motion');
  }

  function renderMotion() {
    if (!motionOn()) { render(); return; }
    var before = [];
    cards.forEach(function (c) {
      if (!c.hidden) before.push({ el: c, r: c.getBoundingClientRect() });
    });
    render();
    cards.forEach(function (c) {
      if (!c.hidden && !c.classList.contains('is-in')) c.classList.add('is-in');
    });
    cards.forEach(function (c) {
      if (c.hidden) return;
      var prev = null;
      for (var i = 0; i < before.length; i++) { if (before[i].el === c) { prev = before[i].r; break; } }
      var now = c.getBoundingClientRect();
      if (prev) {
        var dx = prev.left - now.left, dy = prev.top - now.top;
        if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
          c.animate(
            [{ transform: 'translate(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px)' }, { transform: 'none' }],
            { duration: 430, easing: 'cubic-bezier(.2,.7,.1,1)' }
          );
        }
      } else {
        c.animate(
          [{ opacity: 0, transform: 'translateY(12px) scale(.99)' }, { opacity: 1, transform: 'none' }],
          { duration: 360, easing: 'cubic-bezier(.2,.7,.1,1)' }
        );
      }
    });
    var res = $('#result');
    if (res && res.animate) {
      res.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
    }
  }

  if (!reduceMQ.matches && 'IntersectionObserver' in window) {
    rootEl.classList.add('motion');

    var staggerGroups = ['.stats .stat', '.hero__actions > *', '.strip__list > li', '.facts > div', '.chips .chip'];
    staggerGroups.forEach(function (sel) {
      $$(sel).forEach(function (el, i) {
        if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', '');
        el.style.setProperty('--d', Math.min(i * 55, 330) + 'ms');
      });
    });
    ['.sec', '.about__head', '.about__text', '.contact__copy', '.contact__form', '.band'].forEach(function (sel) {
      $$(sel).forEach(function (el) {
        if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', '');
      });
    });

    /* card entrances, staggered by column */
    var cardIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var idx = cards.indexOf(el);
        el.style.setProperty('--d', (Math.max(0, idx % 3) * 65) + 'ms');
        el.classList.add('is-in');
        cardIO.unobserve(el);
        window.setTimeout(function () { el.style.setProperty('--d', '0ms'); }, 900);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    cards.forEach(function (c) { cardIO.observe(c); });

    /* tilt + cursor light on cards (mouse, wide screens only) */
    var gridEl = $('.grid');
    var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (gridEl && finePointer && window.innerWidth >= 900) {
      var tiltCard = null, tX = 0, tY = 0, tiltRaf = 0;
      var resetTilt = function (card) {
        card.classList.remove('is-tilt');
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--ty', '0px');
        card.style.setProperty('--mx', '50%');
        card.style.setProperty('--my', '50%');
      };
      var applyTilt = function () {
        tiltRaf = 0;
        if (!tiltCard) return;
        tiltCard.style.setProperty('--ry', (tX * 4).toFixed(2) + 'deg');
        tiltCard.style.setProperty('--rx', (-tY * 3).toFixed(2) + 'deg');
        tiltCard.style.setProperty('--ty', '-4px');
        tiltCard.style.setProperty('--mx', (50 + tX * 44).toFixed(1) + '%');
        tiltCard.style.setProperty('--my', (50 + tY * 44).toFixed(1) + '%');
      };
      gridEl.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var card = e.target && e.target.closest ? e.target.closest('.card') : null;
        if (!card) {
          if (tiltCard) { resetTilt(tiltCard); tiltCard = null; }
          return;
        }
        if (card !== tiltCard) {
          if (tiltCard) resetTilt(tiltCard);
          tiltCard = card;
          card.classList.add('is-tilt');
        }
        var r = card.getBoundingClientRect();
        tX = ((e.clientX - r.left) / r.width - 0.5) * 2;
        tY = ((e.clientY - r.top) / r.height - 0.5) * 2;
        if (!tiltRaf) tiltRaf = requestAnimationFrame(applyTilt);
      }, { passive: true });
      gridEl.addEventListener('pointerleave', function () {
        if (tiltCard) { resetTilt(tiltCard); tiltCard = null; }
      }, { passive: true });
    }

    /* hero: pointer depth + scroll parallax */
    var heroVisual = $('.hero__visual');
    if (heroVisual && finePointer) {
      var heroRaf = 0, heroX = 0, heroY = 0;
      heroVisual.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var r = heroVisual.getBoundingClientRect();
        heroX = ((e.clientX - r.left) / r.width - 0.5) * 2;
        heroY = ((e.clientY - r.top) / r.height - 0.5) * 2;
        if (heroRaf) return;
        heroRaf = requestAnimationFrame(function () {
          heroRaf = 0;
          heroVisual.style.setProperty('--px', heroX.toFixed(3));
          heroVisual.style.setProperty('--py', heroY.toFixed(3));
        });
      }, { passive: true });
      heroVisual.addEventListener('pointerleave', function () {
        heroVisual.style.setProperty('--px', '0');
        heroVisual.style.setProperty('--py', '0');
      }, { passive: true });
    }

    var toolbarEl = $('.toolbar');
    var scrollQueued = false;
    window.addEventListener('scroll', function () {
      if (scrollQueued) return;
      scrollQueued = true;
      requestAnimationFrame(function () {
        scrollQueued = false;
        var y = window.pageYOffset || rootEl.scrollTop || 0;
        var doc = document.documentElement;
        var max = (doc.scrollHeight - window.innerHeight) || 1;
        if (progressFill) progressFill.style.transform = 'scaleX(' + Math.min(1, y / max).toFixed(4) + ')';
        if (toolbarEl) toolbarEl.classList.toggle('is-stuck', y > 120);
        if (y > 1400) return;
        rootEl.style.setProperty('--hero-y', Math.min(y * 0.07, 54).toFixed(1) + 'px');
      });
    }, { passive: true });


    /* sticky filter bar offset */
    var headEl = document.querySelector('header') || $('.top');
    var setHeadH = function () {
      if (headEl) rootEl.style.setProperty('--head-h', headEl.offsetHeight + 'px');
    };
    setHeadH();
    window.addEventListener('resize', setHeadH, { passive: true });

    /* scroll progress line */
    var progressEl = document.createElement('div');
    progressEl.className = 'progress';
    progressEl.setAttribute('aria-hidden', 'true');
    progressEl.appendChild(document.createElement('i'));
    document.body.appendChild(progressEl);
    var progressFill = progressEl.firstChild;

    /* stat count-up */
    var counted = false;
    var countUp = function () {
      if (counted) return;
      counted = true;
      $$('.stats .stat dd').forEach(function (el) {
        var raw = (el.textContent || '').trim();
        var target = parseInt(raw, 10);
        if (isNaN(target)) return;
        var width = raw.length;
        var t0 = performance.now();
        var step = function (now) {
          var p = Math.min(1, (now - t0) / 900);
          var e = 1 - Math.pow(1 - p, 3);
          var v = String(Math.round(target * e));
          while (v.length < width) v = '0' + v;
          el.textContent = v;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    };
    var statsEl = $('.stats');
    if (statsEl) {
      var statsIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { countUp(); statsIO.disconnect(); }
        });
      }, { threshold: 0.4 });
      statsIO.observe(statsEl);
      window.setTimeout(countUp, 2600);
    }

    /* brand ticker on wide screens */
    var stripList = $('.strip__list');
    if (stripList && window.innerWidth >= 900) {
      Array.prototype.slice.call(stripList.children).forEach(function (li) {
        var clone = li.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        stripList.appendChild(clone);
      });
      stripList.classList.add('is-marquee');
    }

    reduceMQ.addEventListener('change', function () {
      if (reduceMQ.matches) {
        rootEl.classList.remove('motion');
        cards.forEach(function (c) {
          c.classList.add('is-in');
          c.style.setProperty('--rx', '0deg');
          c.style.setProperty('--ry', '0deg');
          c.style.setProperty('--ty', '0px');
        });
      }
    });
  }

  /* ── init ───────────────────────────────────────────── */
  paintSaved();
  applyLang(state.lang);
})();
