/* Medición de visitas y clics a WhatsApp con Google Analytics 4.
   Para activarla, pega aquí el ID de tu propiedad GA4 (empieza con "G-").
   Mientras esté vacío, este archivo no hace nada. */
var GA_ID = 'G-1BTNP926QD';

(function () {
  if (!GA_ID) return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID);

  // Dice en qué parte de la página está el botón: menú, portada, precios, pie, etc.
  function ubicacion(a) {
    if (a.dataset.ubicacion) return a.dataset.ubicacion;
    if (a.closest('.nav')) return 'menu';
    if (a.closest('.footer')) return 'pie';
    if (a.closest('.hero')) return 'portada';
    if (a.closest('.plan')) return 'plan_' + (a.closest('.plan').querySelector('h3') || {}).textContent;
    if (a.closest('.cta-section')) return 'cierre';
    if (a.closest('.promo')) return 'bloque_promo';
    if (a.closest('.card, .otro-negocio')) return 'tarjeta';
    return 'contenido';
  }

  // Un solo evento "whatsapp_click" para todos los botones que abren WhatsApp.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (!a) return;
    gtag('event', 'whatsapp_click', {
      ubicacion: ubicacion(a).toLowerCase(),
      pagina: location.pathname,
      transport_type: 'beacon'
    });
  });
})();
