document.querySelectorAll('.poster-hotspot').forEach(function (el) {
  el.addEventListener('click', function (e) {
    e.preventDefault();
    var input = document.getElementById('composer-input');
    if (el.dataset.prefill && input) {
      input.value = el.dataset.prefill;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      input.focus({ preventScroll: true });
    } else if (el.dataset.target) {
      var node = document.querySelector(el.dataset.target);
      if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

(function () {
  var links = [].slice.call(document.querySelectorAll('.adm-link[data-scroll]'));
  function target(sel) { return sel === 'top' ? document.getElementById('view-create') : document.querySelector(sel); }
  var lockUntil = 0;
  function mark(sel) { links.forEach(function (b) { b.classList.toggle('is-active', b.dataset.scroll === sel); }); }
  document.querySelectorAll('[data-scroll]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var sel = btn.dataset.scroll, node = target(sel);
      if (links.some(function (b) { return b.dataset.scroll === sel; })) { mark(sel); lockUntil = Date.now() + 1100; }
      if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (sel === '.workbench') { var i = document.getElementById('composer-input'); if (i) setTimeout(function () { i.focus({ preventScroll: true }); }, 500); }
      document.body.classList.remove('adm-open');
    });
  });
  var menu = document.getElementById('adm-menu');
  if (menu) menu.addEventListener('click', function () { document.body.classList.toggle('adm-open'); });
  document.addEventListener('click', function (e) { if (document.body.classList.contains('adm-open') && !e.target.closest('.adm-side, #adm-menu')) document.body.classList.remove('adm-open'); });
  var order = ['#order-section', '#creations', '.workbench'];
  window.addEventListener('scroll', function () {
    if (Date.now() < lockUntil) return;
    var cur = 'top';
    order.forEach(function (sel) { var n = document.querySelector(sel); if (n && n.getBoundingClientRect().top < window.innerHeight * 0.4) cur = sel; });
    mark(cur);
  }, { passive: true });
})();
