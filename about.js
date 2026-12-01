(function () {
  /* Side navigation (same as the other pages) */
  var side = document.getElementById('side'), scrim = document.getElementById('scrim'), burger = document.getElementById('open');
  function setNav(o) {
    side.classList.toggle('open', o); scrim.classList.toggle('show', o);
    burger.setAttribute('aria-expanded', o); side.setAttribute('aria-hidden', !o);
  }
  burger.addEventListener('click', function () { setNav(true) });
  document.getElementById('close').addEventListener('click', function () { setNav(false) });
  scrim.addEventListener('click', function () { setNav(false) });
  side.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setNav(false) }) });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false) });

  /* Scroll reveal */
  if (matchMedia('(prefers-reduced-motion:reduce)').matches || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, dl = parseFloat(el.style.getPropertyValue('--d')) || 0;
      el.classList.add('in'); io.unobserve(el);
      setTimeout(function () { el.classList.remove('rv', 'in', 'left', 'right'); el.style.removeProperty('--d') }, 900 + dl * 1000);
    });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  function reveal(sel, cls, step, mod) {
    document.querySelectorAll(sel).forEach(function (el, i) {
      el.classList.add('rv'); if (cls) el.classList.add(cls);
      el.style.setProperty('--d', ((i % (mod || 99)) * step) + 's'); io.observe(el);
    });
  }
  reveal('.hist', 'left', 0);
  reveal('.about-photo', 'right', 0);
  reveal('.sec-head', '', 0);
  reveal('.step', '', .08, 4);
  reveal('.env-grid figure', '', .08, 3);
  reveal('.val', '', .08, 4);
  reveal('.pledge', '', 0);
  reveal('.tcard', '', .1, 3);
  reveal('.faq-side', 'left', 0);
  reveal('.q', '', .06, 6);
  reveal('.reserve-box', '', 0);
})();