/* Preview A: scroll-linked signal fade (blocked -> tuned) and active-nav marker. No flashing; no network. */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Faint static noise tile, generated locally (no image file, no request).
  try {
    var c = document.createElement('canvas');
    c.width = c.height = 160;
    var ctx = c.getContext('2d');
    var img = ctx.createImageData(160, 160);
    for (var i = 0; i < img.data.length; i += 4) {
      var v = (Math.random() * 255) | 0;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    root.style.setProperty('--noise', 'url(' + c.toDataURL('image/png') + ')');
  } catch (e) {}

  var how = document.getElementById('how');
  var nav = document.querySelector('nav.site');
  var ids = ['how', 'inside', 'price', 'offers', 'about', 'contact'];
  var links = {};
  ids.forEach(function (id) { links[id] = document.querySelector('nav.site a[href="#' + id + '"]'); });
  var current = null;
  var ticking = false;

  function tune() {
    if (reduce || !how) return;
    var top = how.getBoundingClientRect().top + window.pageYOffset;
    var start = Math.max(0, top - window.innerHeight * 0.6);
    var p = Math.min(1, Math.max(0, (window.pageYOffset - start) / 400));
    root.style.setProperty('--tune', p.toFixed(3));
  }

  function spy() {
    var active = null;
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 140) active = id;
    });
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
      nav.scrollTo({ left: Math.max(0, a.offsetLeft - 24), behavior: reduce ? 'auto' : 'smooth' });
    }
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      tune();
      spy();
      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  tune();
  spy();
})();
