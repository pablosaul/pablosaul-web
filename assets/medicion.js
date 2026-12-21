/* Medición con Google Analytics 4. No se carga nada de Google hasta que el visitante acepta. */
(function () {
  var GA_ID = 'G-15PGP6YKCN', CLAVE = 'ps-cookies', activo = false, aviso = null, memoria = null;
  function leer() { try { return localStorage.getItem(CLAVE); } catch (e) { return memoria; } }
  function guardar(v) { memoria = v; try { localStorage.setItem(CLAVE, v); } catch (e) {} }

  window.medir = function (evento, datos) {
    if (evento === 'diagnostico_inicio') cerrar(); /* no tapar las preguntas */
    if (activo) window.gtag('event', evento, datos || {});
  };

  function activar() {
    window['ga-disable-' + GA_ID] = false;
    if (activo) return;
    activo = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function desactivar() {
    activo = false;
    window['ga-disable-' + GA_ID] = true;
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('_ga') === 0) {
        document.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
        document.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=.' + location.hostname;
      }
    });
  }

  function cerrar() { if (aviso) { aviso.remove(); aviso = null; } }

  function preguntar() {
    cerrar();
    aviso = document.createElement('section');
    aviso.id = 'aviso-cookies';
    aviso.setAttribute('aria-label', 'Aviso de cookies');
    aviso.innerHTML = '<style>#aviso-cookies{position:fixed;left:16px;right:16px;bottom:16px;z-index:60;max-width:460px;background:#1A2033;color:#EDE6D8;border:1px solid #3A4157;border-radius:14px;padding:18px 20px;box-shadow:0 20px 50px rgba(0,0,0,.4);font:500 15px/1.45 "Inter Tight",Arial,sans-serif}#aviso-cookies p{margin:0;color:#EDE6D8;font-size:15px}#aviso-cookies a{color:inherit}#aviso-cookies div{display:flex;gap:10px;margin-top:14px}#aviso-cookies button{flex:1;min-height:44px;border-radius:999px;border:1.5px solid #EDE6D8;background:transparent;color:#EDE6D8;font:800 15px "Inter Tight",Arial,sans-serif;cursor:pointer}#aviso-cookies button:hover{background:#EDE6D8;color:#0E1220}#aviso-cookies button:focus-visible{outline:3px solid #fff;outline-offset:3px}</style>' +
      '<p>¿Me dejas medir tu visita con Google Analytics? Me ayuda a saber qué te sirve. <a href="/privacidad/">Más información</a></p>' +
      '<div><button type="button" data-v="no">Rechazar</button><button type="button" data-v="si">Aceptar</button></div>';
    aviso.addEventListener('click', function (e) {
      var v = e.target.getAttribute && e.target.getAttribute('data-v');
      if (!v) return;
      guardar(v);
      cerrar();
      if (v === 'si') activar(); else desactivar();
    });
    document.body.appendChild(aviso);
  }

  var d = leer();
  if (d === 'si') activar(); else if (d !== 'no') preguntar();

  var cambiar = document.getElementById('cambiar-cookies');
  if (cambiar) cambiar.addEventListener('click', preguntar);

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var zona = a.closest('section[id]');
    var lugar = a.closest('header') ? 'menu' : zona ? zona.id : 'pagina';
    if (a.href.indexOf('https://wa.me/') === 0) window.medir('clic_whatsapp', { lugar: lugar });
    else if (/\/diagnostico\/$/.test(a.pathname)) window.medir('clic_diagnostico', { lugar: lugar });
  });
})();
