/* Medición de conversiones. Pega aquí el ID de Google Analytics 4 (G-XXXXXXXXXX).
   Mientras esté vacío no se carga nada ni se envía ningún dato. */
(function () {
  var GA_ID = '';
  window.medir = function (evento, datos) {
    if (GA_ID && window.gtag) window.gtag('event', evento, datos || {});
  };
  if (!GA_ID) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var zona = a.closest('section[id]');
    var lugar = a.closest('header') ? 'menu' : zona ? zona.id : 'pagina';
    if (a.href.indexOf('https://wa.me/') === 0) window.medir('clic_whatsapp', { lugar: lugar });
    else if (/\/diagnostico\/$/.test(a.pathname)) window.medir('clic_diagnostico', { lugar: lugar });
  });
})();
