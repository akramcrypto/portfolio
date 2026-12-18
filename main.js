(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card__btn'));
  if (!cards.length) return;

  var box = document.getElementById('lightbox');
  var img = document.getElementById('lb-img');
  var name = document.getElementById('lb-name');
  var tag = document.getElementById('lb-tag');
  var count = document.getElementById('lb-count');
  var btnClose = document.getElementById('lb-close');
  var btnPrev = document.getElementById('lb-prev');
  var btnNext = document.getElementById('lb-next');
  var index = 0;
  var lastFocus = null;

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function show(i) {
    index = (i + cards.length) % cards.length;
    var card = cards[index];
    img.src = card.getAttribute('data-full');
    img.alt = card.querySelector('img') ? card.querySelector('img').alt : '';
    name.textContent = card.getAttribute('data-name') || '';
    tag.textContent = card.getAttribute('data-tag') || '';
    count.textContent = pad(index + 1) + ' / ' + pad(cards.length);
  }

  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    btnClose.focus();
  }

  function close() {
    box.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  cards.forEach(function (card, i) {
    card.addEventListener('click', function () { open(i); });
  });

  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', function () { show(index - 1); });
  btnNext.addEventListener('click', function () { show(index + 1); });

  box.addEventListener('click', function (e) {
    if (e.target === box || e.target.classList.contains('lightbox__fig')) close();
  });

  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
  });
})();
