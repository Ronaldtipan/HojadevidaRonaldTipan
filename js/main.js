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
    var acentos = ['#e0a36b', '#8fb0e0', '#7fd6ab', '#c4a3ff'];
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
      '<defs><pattern id="g-' + p.id + '" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#24365a" stroke-width="1"/></pattern>' +
      '<linearGradient id="d-' + p.id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#13203a"/><stop offset="1" stop-color="#0b1322"/></linearGradient></defs>' +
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

  function tarjeta(p, nivel) {
    var h = nivel || 'h3';
    var media = p.imagen
      ? '<img src="' + esc(p.imagen) + '" alt="' + esc(p.alt || ('Captura de ' + p.nombre)) + '" width="640" height="400" loading="lazy" decoding="async">'
      : portada(p);
    var botones = '';
    if (p.demo) botones += '<a class="btn btn--pri btn--sm" href="' + esc(p.demo) + '" target="_blank" rel="noopener">' + ICO_DEMO + 'Ver demo<span class="sr"> de ' + esc(p.nombre) + ' (se abre en una pestaña nueva)</span></a>';
    if (p.codigo) botones += '<a class="btn btn--sm" href="' + esc(p.codigo) + '" target="_blank" rel="noopener">' + ICO_COD + 'Ver código<span class="sr"> de ' + esc(p.nombre) + ' (se abre en una pestaña nueva)</span></a>';
    return '<article class="proyecto' + (p.id === 'arquibot' ? ' proyecto--estrella' : '') + '" data-cats="' + esc(p.categorias.join('|')) + '">' +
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
