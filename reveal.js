/* =============================================
   SAINT BENEDICT CENTER WEST — QUIET SCROLL REVEALS
   Elements marked .reveal fade + rise once as they
   enter the viewport; nothing animates on the way out.
   The hidden state only applies when <html> carries
   the .js class, so content is visible without scripts.
   Honors prefers-reduced-motion and missing IO support.
   ============================================= */
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (!items.length) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

  items.forEach(function (el) {
    if (el.dataset.revealDelay) {
      el.style.setProperty('--reveal-delay', el.dataset.revealDelay + 'ms');
    }
    io.observe(el);
  });
})();
