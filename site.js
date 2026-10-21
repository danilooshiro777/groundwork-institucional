/* Marks the active section in the nav. No animation, no network. */
(function () {
  var nav = document.querySelector('nav.site');
  var ids = ['how', 'inside', 'price', 'offers', 'contact'];
  var links = {};
  ids.forEach(function (id) { links[id] = document.querySelector('nav.site a[href="#' + id + '"]'); });
  var current = null;
  var ticking = false;

  function spy() {
    var active = null;
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 140) active = id;
    });
    // no fim da pagina a ultima secao e curta demais pra alcancar o topo: marca ela como ativa
    if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 2) active = ids[ids.length - 1];
    if (active === current) return;
    current = active;
    ids.forEach(function (id) {
      var a = links[id];
      if (!a) return;
      if (id === active) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    var a = links[active];
    if (a && nav && nav.scrollWidth > nav.clientWidth + 1) {
      nav.scrollLeft = Math.max(0, a.offsetLeft - 24);
    }
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () { spy(); ticking = false; });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  spy();
})();
