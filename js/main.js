/* =========================================================
   Ronald Tipán · Portafolio — comportamiento del sitio
   (sin frameworks; los datos de proyectos están en proyectos.js)
   ========================================================= */
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  /* ---------- Datos de contacto (cámbialos solo aquí) ---------- */
  var CONTACTO = {
    correo: 'ronaldtc1119@gmail.com',
    whatsapp: '593987028021' // código de país + número, sin + ni espacios
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ---------- Enlaces de WhatsApp y correo con mensaje predefinido ----------
     <a data-wa="Mensaje">   -> https://wa.me/NUMERO?text=Mensaje
     <a data-mail="Asunto">  -> mailto:correo?subject=Asunto            */
  $$('[data-wa]').forEach(function (a) {
    a.href = 'https://wa.me/' + CONTACTO.whatsapp + '?text=' + encodeURIComponent(a.getAttribute('data-wa'));
  });
  $$('[data-mail]').forEach(function (a) {
    var cuerpo = a.getAttribute('data-mail-cuerpo') || 'Hola Ronald,\n\n';
    a.href = 'mailto:' + CONTACTO.correo + '?subject=' + encodeURIComponent(a.getAttribute('data-mail')) + '&body=' + encodeURIComponent(cuerpo);
  });

  /* ---------- Menú móvil ---------- */
  var btn = $('.menu-btn'), nav = $('#nav');
  if (btn && nav) {
    var cerrar = function () { nav.classList.remove('abierto'); btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', function () {
      var abierto = nav.classList.toggle('abierto');
      btn.setAttribute('aria-expanded', String(abierto));
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) cerrar(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('abierto')) { cerrar(); btn.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth > 860) cerrar(); });
  }

  /* ---------- Año del pie de página ---------- */
  $$('[data-anio]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Portada automática (cuando un proyecto no tiene captura) ---------- */
  function portada(p) {
    var h = 0; for (var i = 0; i < p.id.length; i++) h = (h * 31 + p.id.charCodeAt(i)) >>> 0;
    var acentos = ['#e46bdf', '#9c9eff', '#c58bff', '#f29cee'];
    var ac = acentos[h % acentos.length];
    var palabras = p.nombre.split(' '), l1 = '', l2 = '';
    palabras.forEach(function (w) { if ((l1 + ' ' + w).trim().length <= 20 && !l2) l1 = (l1 + ' ' + w).trim(); else l2 = (l2 + ' ' + w).trim(); });
    if (l2.length > 24) l2 = l2.slice(0, 23) + '…';
    var nodos = '';
    for (var k = 0; k < 6; k++) {
      var x = 420 + ((h >> (k * 3)) % 6) * 30, y = 40 + k * 32;
      nodos += '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + ac + '" opacity=".55"/>';
      if (k) nodos += '<line x1="' + x + '" y1="' + y + '" x2="' + (420 + ((h >> ((k - 1) * 3)) % 6) * 30) + '" y2="' + (y - 32) + '" stroke="' + ac + '" stroke-opacity=".25" stroke-width="2"/>';
    }
    return '<svg viewBox="0 0 640 400" role="img" aria-label="Portada del proyecto ' + esc(p.nombre) + '" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><pattern id="g-' + p.id + '" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#2a2858" stroke-width="1"/></pattern>' +
      '<linearGradient id="d-' + p.id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a1840"/><stop offset="1" stop-color="#07070f"/></linearGradient></defs>' +
      '<rect width="640" height="400" fill="url(#d-' + p.id + ')"/><rect width="640" height="400" fill="url(#g-' + p.id + ')" opacity=".6"/>' +
      '<g>' + nodos + '</g>' +
      '<text x="44" y="78" font-family="JetBrains Mono, monospace" font-size="22" fill="' + ac + '">// ' + esc((p.categorias[0] || '').toLowerCase()) + '</text>' +
      '<text x="44" y="' + (l2 ? 268 : 300) + '" font-family="Space Grotesk, system-ui, sans-serif" font-weight="700" font-size="44" fill="#e9eef7">' + esc(l1) + '</text>' +
      (l2 ? '<text x="44" y="322" font-family="Space Grotesk, system-ui, sans-serif" font-weight="700" font-size="44" fill="#e9eef7">' + esc(l2) + '</text>' : '') +
      '<rect x="44" y="346" width="64" height="5" rx="2.5" fill="' + ac + '"/></svg>';
  }

  /* ---------- Tarjeta de proyecto ---------- */
  var ICO_DEMO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3h7v7M21 3l-9 9M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/></svg>';
  var ICO_COD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>';

  var ICO_GAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>';

  function tarjeta(p, nivel) {
    var h = nivel || 'h3';
    var caps = p.capturas || [];
    var foto = p.imagen || (caps[0] && caps[0].src);
    var media = foto
      ? '<img src="' + esc(foto) + '" alt="' + esc(p.alt || (caps[0] && caps[0].texto) || ('Captura de ' + p.nombre)) + '" width="640" height="400" loading="lazy" decoding="async">'
      : portada(p);
    var botones = '';
    if (p.demo) botones += '<a class="btn btn--pri btn--sm" href="' + esc(p.demo) + '" target="_blank" rel="noopener">' + ICO_DEMO + 'Ver demo<span class="sr"> de ' + esc(p.nombre) + ' (se abre en una pestaña nueva)</span></a>';
    if (caps.length) botones += '<button type="button" class="btn btn--sm" data-galeria="' + esc(p.id) + '" data-indice="0">' + ICO_GAL + 'Ver capturas (' + caps.length + ')<span class="sr"> de ' + esc(p.nombre) + '</span></button>';
    if (p.codigo) botones += '<a class="btn btn--sm" href="' + esc(p.codigo) + '" target="_blank" rel="noopener">' + ICO_COD + 'Ver código<span class="sr"> de ' + esc(p.nombre) + ' (se abre en una pestaña nueva)</span></a>';
    return '<article class="proyecto' + (p.destacado && p === lista[0] ? ' proyecto--estrella' : '') + '" data-cats="' + esc(p.categorias.join('|')) + '">' +
      '<div class="proyecto__media">' + media + '</div>' +
      '<div class="proyecto__cuerpo">' +
        '<div class="proyecto__meta">' + p.categorias.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + (p.estado ? '<span class="est">' + esc(p.estado) + '</span>' : '') + '</div>' +
        '<' + h + '>' + esc(p.nombre) + '</' + h + '>' +
        '<p class="desc" title="' + esc(p.descripcion) + '">' + esc(p.descripcion) + '</p>' +
        '<p class="rol"><b>Mi rol:</b> ' + esc(p.rol) + '</p>' +
        '<ul class="tags" aria-label="Tecnologías">' + p.tecnologias.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        (botones ? '<div class="acciones">' + botones + '</div>' : '') +
      '</div></article>';
  }

  var lista = (window.PROYECTOS || []).filter(function (p) { return p.visible !== false; });

  /* ---------- Inicio: 3 trabajos destacados ---------- */
  var dest = $('#destacados');
  if (dest) {
    var top = lista.filter(function (p) { return p.destacado; });
    if (top.length < 3) top = top.concat(lista.filter(function (p) { return !p.destacado; }));
    dest.innerHTML = top.slice(0, 3).map(function (p) { return tarjeta(p); }).join('');
  }

  /* ---------- Sobre mí: cuadrícula con filtros ---------- */
  var grid = $('#gridTrabajos'), filtros = $('#filtros'), conteo = $('#conteo');
  if (grid) {
    grid.innerHTML = lista.map(function (p) { return tarjeta(p); }).join('');
    var aplicar = function (cat) {
      var n = 0;
      $$('.proyecto', grid).forEach(function (t) {
        var ok = cat === 'Todos' || t.getAttribute('data-cats').split('|').indexOf(cat) > -1;
        t.hidden = !ok; if (ok) n++;
      });
      if (conteo) conteo.textContent = 'Mostrando ' + n + (n === 1 ? ' trabajo' : ' trabajos') + (cat === 'Todos' ? '' : ' de ' + cat);
    };
    if (filtros) {
      filtros.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        $$('button', filtros).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        aplicar(b.getAttribute('data-cat'));
      });
    }
    aplicar('Todos');
  }

  /* ---------- Galería de capturas (ventana con anterior / siguiente) ---------- */
  var gal = null, galFotos = [], galI = 0, galNombre = '';
  function crearGaleria() {
    gal = document.createElement('dialog');
    gal.className = 'galeria';
    gal.setAttribute('aria-labelledby', 'galTitulo');
    gal.innerHTML =
      '<div class="galeria__cab"><h2 id="galTitulo"></h2><span class="galeria__num" aria-live="polite"></span>' +
      '<button type="button" class="galeria__btn" data-g="cerrar" aria-label="Cerrar galería"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg></button></div>' +
      '<figure class="galeria__fig"><img alt=""><figcaption></figcaption></figure>' +
      '<div class="galeria__nav"><button type="button" class="btn btn--sm" data-g="ant"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>Anterior</button>' +
      '<button type="button" class="btn btn--sm" data-g="sig">Siguiente<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg></button></div>';
    document.body.appendChild(gal);
    gal.addEventListener('click', function (e) {
      if (e.target === gal) return gal.close();
      var b = e.target.closest('[data-g]'); if (!b) return;
      var a = b.getAttribute('data-g');
      if (a === 'cerrar') gal.close(); else mostrar(galI + (a === 'sig' ? 1 : -1));
    });
    gal.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') mostrar(galI + 1);
      if (e.key === 'ArrowLeft') mostrar(galI - 1);
    });
  }
  function mostrar(i) {
    galI = (i + galFotos.length) % galFotos.length;
    var f = galFotos[galI], img = $('img', gal);
    img.src = f.src; img.alt = f.texto || ('Captura de ' + galNombre);
    $('figcaption', gal).textContent = f.texto || '';
    $('.galeria__num', gal).textContent = (galI + 1) + ' de ' + galFotos.length;
    $$('.galeria__nav button', gal).forEach(function (b) { b.disabled = galFotos.length < 2; });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-galeria]'); if (!b) return;
    var p = (window.PROYECTOS || []).filter(function (x) { return x.id === b.getAttribute('data-galeria'); })[0];
    if (!p || !p.capturas || !p.capturas.length || typeof HTMLDialogElement !== 'function') return; // sin soporte: el enlace abre la imagen
    e.preventDefault();
    if (!gal) crearGaleria();
    galFotos = p.capturas; galNombre = p.nombre;
    $('#galTitulo', gal).textContent = p.nombre;
    mostrar(+b.getAttribute('data-indice') || 0);
    gal.showModal();
  });

  /* ---------- Animación suave al aparecer (respeta "reducir movimiento") ---------- */
  var reducir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var anim = $$('.aparece');
  if (!reducir && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    anim.forEach(function (el) { io.observe(el); });
  } else {
    anim.forEach(function (el) { el.classList.add('visible'); });
  }
})();
