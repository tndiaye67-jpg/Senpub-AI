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
