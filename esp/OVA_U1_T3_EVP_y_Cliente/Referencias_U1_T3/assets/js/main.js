/* Referencias bibliográficas — búsqueda, filtro por tipo e impresión */
(function () {
  'use strict';

  var cards = Array.prototype.slice.call(document.querySelectorAll('.reference-card'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.filter-chip[data-type]'));
  var searchInput = document.getElementById('reference-search');
  var emptyState = document.getElementById('empty-state');
  var counter = document.getElementById('results-count');
  var printBtn = document.getElementById('print-btn');
  var state = { type: '', query: '' };

  function normalize(text) {
    return (text || '')
      .toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Texto de búsqueda de cada tarjeta (título + cita), sin tildes
  cards.forEach(function (card, idx) {
    card.dataset.search = normalize(card.textContent);
    card.style.setProperty('--delay', (idx * 45) + 'ms');
  });

  function applyFilters() {
    var query = normalize(state.query);
    var visible = 0;
    cards.forEach(function (card) {
      var okType = !state.type || card.dataset.type === state.type;
      var okQuery = !query || card.dataset.search.indexOf(query) !== -1;
      var show = okType && okQuery;
      card.hidden = !show;
      if (show) visible++;
    });
    emptyState.hidden = visible !== 0;
    counter.textContent = visible === 1 ? '1 referencia' : visible + ' referencias';
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      state.type = chip.getAttribute('data-type') || '';
      chips.forEach(function (c) {
        var active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      state.query = searchInput.value || '';
      applyFilters();
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', function () { window.print(); });
  }

  applyFilters();
})();
