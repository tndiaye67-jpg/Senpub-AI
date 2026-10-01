(function () {
  var list = document.getElementById('requests-list');
  if (!list) return;
  var query = '', filter = 'all';
  var search = document.getElementById('req-search');
  var empty = document.getElementById('dash-empty-filter');
  var segment = document.querySelector('.dash-segment');

  function count(id) { return parseInt((document.getElementById(id) || {}).textContent, 10) || 0; }

  function progress() {
    var total = count('metric-total'), done = count('metric-treated');
    var pct = total ? Math.round(done / total * 100) : 0;
    var bar = document.getElementById('dash-progress-bar'), label = document.getElementById('dash-progress-pct');
    if (bar) bar.style.width = pct + '%';
    if (label) label.textContent = pct + ' %';
  }

  function decorate() {
    list.querySelectorAll('tbody td:nth-child(2)').forEach(function (cell) {
      if (cell.querySelector('.service-chip')) return;
      var text = cell.textContent.trim().toLowerCase();
      var kind = text.indexOf('vid') === 0 ? 'video' : text.indexOf('logo') === 0 ? 'logo' : 'affiche';
      cell.innerHTML = '<span class="service-chip service-' + kind + '"></span>';
      cell.firstChild.textContent = text.charAt(0).toUpperCase() + text.slice(1);
    });
  }

  function apply() {
    var shown = 0, rows = list.querySelectorAll('tbody tr, .request-mobile-card');
    rows.forEach(function (row) {
      var treated = !!row.querySelector('.status-pill.is-treated');
      var okFilter = filter === 'all' || (filter === 'new' && !treated) || (filter === 'treated' && treated);
      var okQuery = !query || row.textContent.toLowerCase().indexOf(query) > -1;
      row.hidden = !(okFilter && okQuery);
      if (!row.hidden) shown++;
    });
    if (empty) empty.hidden = !(rows.length && !shown);
  }

  function refresh() { decorate(); apply(); progress(); }

  if (search) search.addEventListener('input', function () { query = search.value.trim().toLowerCase(); apply(); });
  if (segment) segment.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-filter]');
    if (!btn) return;
    filter = btn.dataset.filter;
    segment.querySelectorAll('button').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
    apply();
  });

  var observer = new MutationObserver(refresh);
  observer.observe(list, { childList: true, subtree: true });
  var metrics = document.querySelector('.dashboard-metrics');
  if (metrics) observer.observe(metrics, { childList: true, subtree: true, characterData: true });
  refresh();
})();
