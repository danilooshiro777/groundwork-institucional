/* Preview B: active-nav marker, and champagne colour on prices (DOM-only wrapping; the text itself is unchanged). */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Wrap every "CAD$..." price in a span so it can take the champagne colour.
  try {
    var walker = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = walker.nextNode())) { if (/CAD\$\d/.test(n.nodeValue)) nodes.push(n); }
    nodes.forEach(function (node) {
      var parts = node.nodeValue.split(/(CAD\$\d[\d.,]*\d|CAD\$\d)/);
      var frag = document.createDocumentFragment();
      parts.forEach(function (p) {
        if (/^CAD\$\d/.test(p)) {
          var s = document.createElement('span');
          s.className = 'cad';
          s.textContent = p;
          frag.appendChild(s);
        } else if (p) {
          frag.appendChild(document.createTextNode(p));
        }
      });
      node.parentNode.replaceChild(frag, node);
    });
  } catch (e) {}

  var nav = document.querySelector('nav.site');
  var ids = ['how', 'inside', 'price', 'offers', 'about', 'contact'];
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
    window.requestAnimationFrame(function () { spy(); ticking = false; });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  spy();
})();
