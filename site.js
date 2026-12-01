/* Shared by the Reviews and Contact pages: side navigation + scroll reveal */
window.Site = (function () {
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

  var still = matchMedia('(prefers-reduced-motion:reduce)').matches || !('IntersectionObserver' in window), io;
  if (!still) io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, dl = parseFloat(el.style.getPropertyValue('--d')) || 0;
      el.classList.add('in'); io.unobserve(el);
      setTimeout(function () { el.classList.remove('rv', 'in', 'left', 'right'); el.style.removeProperty('--d') }, 900 + dl * 1000);
    });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  /* reveal(selector, 'left' | 'right' | '', delay step, repeat every N) */
  function reveal(sel, cls, step, mod) {
    if (still) return;
    document.querySelectorAll(sel).forEach(function (el, i) {
      el.classList.add('rv'); if (cls) el.classList.add(cls);
      el.style.setProperty('--d', ((i % (mod || 99)) * step) + 's'); io.observe(el);
    });
  }
  return { reveal: reveal };
})();