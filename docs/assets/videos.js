// Videos de la portada: se cargan al verse en pantalla, se pausan al salir y tienen botón de pausa.
(function () {
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pasos = [].slice.call(document.querySelectorAll('.hero-pasos li'));
  document.querySelectorAll('video[data-auto]').forEach(function (v) {
    var parado = quieto, visible = false, caja = v.parentNode, enlace = v.closest('a');
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'video-pausa';
    function pintar() {
      b.textContent = parado ? '▶' : '❚❚';
      b.setAttribute('aria-label', parado ? 'Reproducir video' : 'Pausar video');
      caja.classList.toggle('parado', parado);
    }
    function aplicar() {
      if (visible && !parado) { var p = v.play(); if (p) p.catch(function () {}); } else v.pause();
    }
    b.addEventListener('click', function () { parado = !parado; pintar(); aplicar(); });
    // El botón va fuera del enlace de la tarjeta para que pausar no cambie de página
    if (enlace) { var m = document.createElement('div'); m.className = 'clip-caja'; enlace.parentNode.insertBefore(m, enlace); m.appendChild(enlace); m.appendChild(b); caja = enlace; }
    else caja.appendChild(b);
    pintar();
    new IntersectionObserver(function (e) { visible = e[e.length - 1].isIntersecting; aplicar(); }, { threshold: 0.25 }).observe(v);
    if (v.closest('.telefono')) v.addEventListener('timeupdate', function () {
      var k = 0;
      pasos.forEach(function (li, i) { if (v.currentTime >= +li.dataset.desde) k = i; });
      pasos.forEach(function (li, i) { li.classList.toggle('activo', i === k); });
    });
  });
})();
