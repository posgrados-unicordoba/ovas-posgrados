/* Interacciones del OVA gthdo-pobh-bibliografia. */

    const units = {
      UA01: 'Atracción, Selección y Retención del Talento Humano',
      UA02: 'Gestión de la cultura organizacional y clima laboral',
      UA03: 'Liderazgo disruptivo y gestión del cambio'
    };

    const platformMeta = {
      ebookcentral: { label: 'EbookCentral', color: 'bg-[#0097a7]/10 text-[#006978] border-[#0097a7]/20 hover:bg-[#0097a7]/20' },
      google: { label: 'Google Scholar', color: 'bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100' },
      dialnet: { label: 'Dialnet', color: 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100' },
      researchgate: { label: 'ResearchGate', color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' },
      repositorio: { label: 'Repositorio', color: 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100' }
    };

    // Códigos QR guardados en img/ (uno por referencia, apuntan al primer enlace).
// Si agregas una referencia o cambias su título, genera su QR y agrégalo aquí.
const QR_LOCALES = {
  werther_administracion_personal: 'img/qr-01.png',
  chiavenato_gestion_talento_humano: 'img/qr-02.png',
  vivanco_talento_humano_implicaciones: 'img/qr-03.png',
  chiavenato_comportamiento_organizacional: 'img/qr-04.png',
  robbins_comportamiento_organizacional: 'img/qr-05.png',
  davis_comportamiento_humano_trabajo: 'img/qr-06.png',
  aguirre_clima_laboral_hospital: 'img/qr-07.png',
  muchinsky_psicologia_aplicada_trabajo: 'img/qr-08.png',
  papalia_desarrollo_humano: 'img/qr-09.png',
  kaufmann_introduccion_comportamiento_humano: 'img/qr-10.png'
};

function buildLink(platform, author, title) {
      const q = encodeURIComponent(title);
      const aq = encodeURIComponent(`${author} ${title}`);
      switch (platform) {
        case 'ebookcentral':
          return `https://ezproxyucor.unicordoba.edu.co/login?url=https://ebookcentral.proquest.com/lib/unicordobasp/search.action?query=${q}`;
        case 'google':
          return `https://scholar.google.com/scholar?q=${aq}`;
        case 'dialnet':
          return `https://dialnet.unirioja.es/servlet/busqueda?tipo=1&query=${q}`;
        case 'researchgate':
          return `https://www.researchgate.net/search/publication?q=${q}`;
        case 'repositorio':
          return `https://repositorio.unicordoba.edu.co/busqueda?search=${q}`;
        default:
          return '#';
      }
    }

    const rawItems = [
      {
        key: 'werther_administracion_personal',
        unit: 'UA01',
        author: 'Werther, W. B.',
        title: 'Administración de personal y recursos humanos',
        type: 'libro',
        platforms: ['ebookcentral', 'google']
      },
      {
        key: 'chiavenato_gestion_talento_humano',
        unit: 'UA01',
        author: 'Chiavenato, I.',
        title: 'Gestión del talento humano',
        type: 'libro',
        platforms: ['ebookcentral', 'google', 'researchgate']
      },
      {
        key: 'vivanco_talento_humano_implicaciones',
        unit: 'UA01',
        author: 'Vivanco Vargas, M.',
        title: 'El talento humano y sus implicaciones en el trabajo',
        type: 'libro',
        platforms: ['google']
      },
      {
        key: 'chiavenato_comportamiento_organizacional',
        unit: 'UA02',
        author: 'Chiavenato, I.',
        title: 'Comportamiento organizacional',
        type: 'libro',
        platforms: ['ebookcentral', 'google', 'researchgate']
      },
      {
        key: 'robbins_comportamiento_organizacional',
        unit: 'UA02',
        author: 'Robbins, S. P.',
        title: 'Comportamiento organizacional',
        type: 'libro',
        platforms: ['ebookcentral', 'google', 'researchgate']
      },
      {
        key: 'davis_comportamiento_humano_trabajo',
        unit: 'UA02',
        author: 'Davis, K.',
        title: 'El comportamiento humano en el trabajo',
        type: 'libro',
        platforms: ['ebookcentral', 'google', 'researchgate']
      },
      {
        key: 'aguirre_clima_laboral_hospital',
        unit: 'UA02',
        author: 'Aguirre Sierra, M. C.',
        title: 'Evaluación clima laboral – E.S.E. Hospital San Jerónimo, Montería 2016',
        type: 'documento',
        platforms: ['researchgate', 'google']
      },
      {
        key: 'muchinsky_psicologia_aplicada_trabajo',
        unit: 'UA03',
        author: 'Muchinsky, P. M.',
        title: 'Psicología aplicada al trabajo',
        type: 'libro',
        platforms: ['ebookcentral', 'google', 'researchgate']
      },
      {
        key: 'papalia_desarrollo_humano',
        unit: 'UA03',
        author: 'Papalia, D. E.',
        title: 'Desarrollo humano',
        type: 'libro',
        platforms: ['ebookcentral', 'google', 'researchgate']
      },
      {
        key: 'kaufmann_introduccion_comportamiento_humano',
        unit: 'UA03',
        author: 'Kaufmann, H.',
        title: 'Introducción al estudio del comportamiento humano',
        type: 'libro',
        platforms: ['google', 'researchgate']
      }
    ];

    function normalizeText(text) {
      return (text || '').replace(/\s+/g, ' ').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    const items = rawItems.map(it => ({ ...it, searchText: normalizeText(`${it.author} ${it.title} ${it.unit} ${units[it.unit]}`) }));

    const container = document.getElementById('references-container');
    const searchInput = document.getElementById('reference-search');
    const unitPills = Array.from(document.querySelectorAll('.filter-chip[data-unit]'));
    const typePills = Array.from(document.querySelectorAll('.filter-chip[data-type]'));

    const state = {
      unit: '',
      type: '',
      query: ''
    };

    const typeMeta = {
      libro: {
        label: 'Libro',
        border: 'border-[#2e7d32]',
        pill: 'bg-[#f0f9f0] text-[#1a472a]'
      },
      documento: {
        label: 'Documento',
        border: 'border-[#0097a7]',
        pill: 'bg-[#e0f2f1] text-[#006978]'
      }
    };

    function createPlatformLinks(platforms, author, title) {
      return platforms.map(p => {
        const meta = platformMeta[p] || { label: p, color: 'bg-slate-50 text-slate-700 border-slate-200' };
        const url = buildLink(p, author, title);
        return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="platform-chip inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${meta.color}"><span class="w-1.5 h-1.5 rounded-full"></span>${meta.label}</a>`;
      }).join('');
    }

    function createCard(item, idx) {
      const meta = typeMeta[item.type] || { label: 'Recurso', border: 'border-slate-300', pill: 'bg-slate-50 text-slate-700' };
      const article = document.createElement('article');
      article.className = `reference-card fade-in bg-white rounded-xl p-5 border-l-4 ${meta.border}`;
      article.dataset.type = item.type;
      article.dataset.unit = item.unit;
      article.style.setProperty('--delay', `${idx * 45}ms`);

      const refNum = String(idx + 1).padStart(2, '0');
      const links = createPlatformLinks(item.platforms, item.author, item.title);
      const primaryUrl = buildLink(item.platforms[0], item.author, item.title);
      const qrUrl = QR_LOCALES[item.key] || '';

      article.innerHTML = `
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Referencia ${refNum}</p>
            <h3 class="title-font text-lg text-[#1a472a] mt-1 leading-snug">${item.title}</h3>
            <p class="text-slate-700 text-sm font-medium mt-1">${item.author}</p>
          </div>
          <span class="type-pill uppercase shrink-0 ${meta.pill} px-2 py-1 rounded-full">${meta.label}</span>
        </div>
        <div class="card-actions mt-auto pt-4 flex items-end justify-between gap-3">
          <div class="flex flex-wrap gap-2">
            ${links}
          </div>
          <a href="${primaryUrl}" target="_blank" rel="noopener noreferrer" title="Abrir recurso principal / Código QR" class="shrink-0">
            <img src="${qrUrl}" alt="Código QR para ${item.title}" class="h-20 w-20 rounded-xl border border-slate-200 bg-white p-1 hover:scale-105 transition-transform" />
          </a>
        </div>
      `;

      return article;
    }

    function render(list) {
      container.innerHTML = '';

      if (!list.length) {
        const empty = document.createElement('div');
        empty.className = 'rounded-2xl border border-slate-200 bg-white/80 p-8 text-center text-slate-600 shadow-sm';
        empty.textContent = 'No hay referencias para mostrar con los filtros seleccionados.';
        container.appendChild(empty);
        return;
      }

      // Sin filtro de unidad: un único grid sin headers de unidad.
      if (!state.unit) {
        const grid = document.createElement('div');
        grid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5';
        list.forEach((item, idx) => {
          grid.appendChild(createCard(item, idx));
        });
        container.appendChild(grid);
        return;
      }

      // Con unidad filtrada: mostrar solo esa sección con su header.
      const section = document.createElement('section');
      section.className = 'unit-section';
      section.setAttribute('aria-labelledby', `unit-${state.unit}`);

      const header = document.createElement('div');
      header.className = 'unit-header rounded-r-xl px-5 py-4 mb-5';
      header.innerHTML = `
        <p class="text-xs font-bold uppercase tracking-widest text-[#0097a7]">${state.unit}</p>
        <h2 id="unit-${state.unit}" class="title-font text-xl md:text-2xl text-[#1a472a] mt-1">${units[state.unit]}</h2>
      `;
      section.appendChild(header);

      const grid = document.createElement('div');
      grid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5';
      list.forEach((item, idx) => {
        grid.appendChild(createCard(item, idx));
      });
      section.appendChild(grid);
      container.appendChild(section);
    }

    function applyFilters() {
      const query = normalizeText(state.query || '');
      const filtered = items.filter((it) => {
        if (state.unit && it.unit !== state.unit) return false;
        if (state.type && it.type !== state.type) return false;
        if (query && !it.searchText.includes(query)) return false;
        return true;
      });

      filtered.sort((a, b) => a.unit.localeCompare(b.unit) || a.author.localeCompare(b.author));
      render(filtered);
    }

    function updatePills(pills, activeValue, key) {
      pills.forEach(p => {
        const val = p.getAttribute(`data-${key}`) || '';
        const active = val === activeValue;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-pressed', String(active));
      });
    }

    unitPills.forEach(pill => {
      pill.addEventListener('click', () => {
        state.unit = pill.getAttribute('data-unit') || '';
        updatePills(unitPills, state.unit, 'unit');
        applyFilters();
      });
    });

    typePills.forEach(pill => {
      pill.addEventListener('click', () => {
        state.type = pill.getAttribute('data-type') || '';
        updatePills(typePills, state.type, 'type');
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.query = searchInput.value || '';
        applyFilters();
      });
    }

    applyFilters();

/* ===== Navegación con teclado (criterio 1 de CINTIA) =====
   Complementa las interacciones de arriba sin cambiarlas:
   - al cambiar de sección o de paso, el foco pasa al contenido nuevo;
   - acordeones y coach avisan si están abiertos (aria-expanded);
   - las tarjetas giratorias y las tarjetas de ambientación se usan con Tab y Enter;
   - en la autoevaluación, las opciones dicen cuál está elegida y el foco sigue a la pregunta;
   - las pestañas de las actividades se recorren con las flechas.
   Lo agrega scripts/migrar-ova.mjs (plantilla: scripts/accesibilidad/teclado.js).
   Cada parte solo actúa si el OVA tiene ese componente. */
(function () {
    // Lleva el foco a un elemento que normalmente no lo recibe (un título).
    function enfocar(el) {
        if (!el) return;
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
        el.setAttribute('data-foco-titulo', '');
        el.focus({ preventScroll: false });
    }
    const tituloDe = (contenedor) => contenedor && contenedor.querySelector('h2, h3, h4');

    document.addEventListener('DOMContentLoaded', () => {
        // Secciones: aria-current en el menú y foco en el título de la sección.
        const links = document.querySelectorAll('.sidebar-link');
        const marcarActual = () => links.forEach(l => {
            if (l.classList.contains('active')) l.setAttribute('aria-current', 'page');
            else l.removeAttribute('aria-current');
        });
        marcarActual();
        links.forEach(link => link.addEventListener('click', () => {
            marcarActual();
            enfocar(tituloDe(document.getElementById(link.dataset.target)));
        }));
        const mobileNav = document.getElementById('mobile-nav');
        if (mobileNav) mobileNav.addEventListener('change', () => {
            marcarActual();
            enfocar(tituloDe(document.getElementById(mobileNav.value)));
        });

        // Acordeones: aria-expanded y aria-controls.
        document.querySelectorAll('.accordion-btn').forEach((btn, i) => {
            const panel = btn.nextElementSibling;
            if (!panel) return;
            if (!panel.id) panel.id = `acordeon-${i + 1}`;
            btn.setAttribute('aria-controls', panel.id);
            const actualizar = () => btn.setAttribute('aria-expanded', String(!panel.classList.contains('hidden')));
            actualizar();
            btn.addEventListener('click', actualizar);
        });

        // Botones del coach del taller: aria-expanded.
        document.querySelectorAll('[onclick^="toggleCoach("]').forEach(btn => {
            const n = btn.getAttribute('onclick').match(/\d+/);
            const coach = n && document.getElementById(`coach-${n[0]}`);
            if (!coach) return;
            btn.setAttribute('aria-controls', coach.id);
            const actualizar = () => btn.setAttribute('aria-expanded', String(!coach.classList.contains('hidden')));
            actualizar();
            btn.addEventListener('click', actualizar);
        });

        // Tarjetas giratorias: se enfocan con Tab y se giran con Enter o Espacio.
        document.querySelectorAll('.flip-card').forEach(card => {
            const frente = card.querySelector('.flip-card-front');
            const nombre = frente ? frente.textContent.replace(/\s+/g, ' ').trim() : 'Tarjeta';
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'button');
            card.setAttribute('aria-pressed', 'false');
            card.setAttribute('aria-label', `${nombre}. Presiona Enter para ver el detalle.`);
            // Si el OVA ya gira la tarjeta al hacer clic, no se gira dos veces.
            let antes = false;
            card.addEventListener('click', () => { antes = card.classList.contains('flipped'); }, true);
            card.addEventListener('click', () => {
                if (card.classList.contains('flipped') === antes) card.classList.toggle('flipped');
                card.setAttribute('aria-pressed', String(card.classList.contains('flipped')));
            });
            card.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
            });
        });

        // Pestañas de actividades: rol de pestaña, cuál está activa y flechas para moverse.
        const grupos = new Map();
        document.querySelectorAll('.act-tab[data-act-target]').forEach(tab => {
            const g = tab.parentElement;
            if (!grupos.has(g)) grupos.set(g, []);
            grupos.get(g).push(tab);
        });
        grupos.forEach((tabs, contenedor) => {
            contenedor.setAttribute('role', 'tablist');
            const marcar = () => tabs.forEach(t => {
                const activa = t.classList.contains('active');
                t.setAttribute('aria-selected', String(activa));
                t.setAttribute('tabindex', activa ? '0' : '-1');
            });
            tabs.forEach((tab, i) => {
                const panel = document.getElementById(tab.dataset.actTarget);
                tab.setAttribute('role', 'tab');
                if (panel) { tab.setAttribute('aria-controls', panel.id); panel.setAttribute('role', 'tabpanel'); }
                tab.addEventListener('click', () => setTimeout(marcar));
                tab.addEventListener('keydown', e => {
                    const paso = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
                    if (!paso) return;
                    e.preventDefault();
                    const otra = tabs[(i + paso + tabs.length) % tabs.length];
                    otra.focus();
                    otra.click();
                });
            });
            marcar();
        });

        // Tarjetas de ambientación: su detalle se revela al enfocarlas (ver estilos.css).
        document.querySelectorAll('.mini-card').forEach(card => card.setAttribute('tabindex', '0'));

        // Autoevaluación: opción elegida (aria-pressed) y foco en la pregunta nueva.
        const opciones = document.getElementById('quiz-options');
        const marcarOpciones = () => opciones && opciones.querySelectorAll('.quiz-option').forEach(b => {
            b.type = 'button';
            b.setAttribute('aria-pressed', String(b.classList.contains('selected')));
        });
        if (opciones) {
            marcarOpciones();
            opciones.addEventListener('click', () => setTimeout(marcarOpciones));
            new MutationObserver(marcarOpciones).observe(opciones, { childList: true });
        }
        const texto = document.getElementById('quiz-text');
        if (texto) texto.setAttribute('aria-live', 'polite');
        ['quiz-prev', 'quiz-next'].forEach(id => {
            const btn = document.getElementById(id);
            if (btn) btn.addEventListener('click', () => setTimeout(() => {
                const resultados = document.getElementById('quiz-results');
                if (resultados && !resultados.classList.contains('hidden')) enfocar(resultados.querySelector('h3, h4, p'));
                else enfocar(document.getElementById('quiz-title'));
            }));
        });
        const reiniciar = document.getElementById('quiz-restart');
        if (reiniciar) reiniciar.addEventListener('click', () => setTimeout(() => enfocar(document.getElementById('quiz-title'))));
    });

    // Taller por pasos: el foco pasa al título del paso que se muestra.
    const enfocarPaso = () => setTimeout(() => {
        const panel = document.querySelector('#tallerStepper .step-panel:not(.hidden)');
        enfocar(tituloDe(panel));
    }, 50);
    ['nextTallerStep', 'prevTallerStep', 'reiniciarTaller'].forEach(nombre => {
        const original = window[nombre];
        if (typeof original === 'function') window[nombre] = function (...args) {
            const r = original.apply(this, args);
            enfocarPaso();
            return r;
        };
    });
})();

/* ===== Altura automática dentro de Moodle ===== */
/* Cuando el OVA se abre dentro de un iframe (por ejemplo, en un área de texto de Moodle), le
 * avisa a la página cuánto mide, para que el iframe tome ese alto y no haya scroll dentro del OVA.
 * La página de Moodle necesita el script del área de texto (ver scripts/accesibilidad/altura-moodle.html).
 * Fuera de un iframe no hace nada. */
(function () {
  if (window.self === window.top || window.__ovaAltura) return;
  window.__ovaAltura = true;
  // Dentro del iframe, nada debe depender del alto de la pantalla: si no, el OVA nunca se achica.
  // Solo se quita el scroll cuando Moodle confirma que tiene el script que ajusta el iframe.
  // Con un iframe sin ese script, el OVA conserva su scroll de siempre.
  var conMoodle = false;
  function ajustarParaMoodle() {
    if (conMoodle) return; conMoodle = true;
    var estilo = document.createElement('style');
    estilo.textContent = 'html,body{height:auto!important;min-height:0!important;overflow:hidden!important}'
      + '#ova-embed,#ova-embed .layout,.min-h-screen{min-height:0!important}';
    (document.head || document.documentElement).appendChild(estilo);
  }
  var ultimo = 0, pendiente = false;
  function medir() {
    var alto = 0;
    [].forEach.call(document.body ? document.body.children : [], function (el) {
      var cs = getComputedStyle(el);
      if (cs.position === 'fixed' || cs.display === 'none' || el.tagName === 'SCRIPT') return;
      var r = el.getBoundingClientRect();
      alto = Math.max(alto, r.bottom + window.scrollY + (parseFloat(cs.marginBottom) || 0));
    });
    // El margen inferior del body y los bordes también cuentan.
    var cb = document.body ? getComputedStyle(document.body) : null;
    if (cb) alto += (parseFloat(cb.paddingBottom) || 0) + (parseFloat(cb.marginBottom) || 0);
    // Unos píxeles de holgura por los márgenes que se salen del último bloque.
    return Math.ceil(alto) + 8;
  }
  function avisar(forzar) { if (!conMoodle) { pendiente = false; return; }
    pendiente = false;
    var alto = medir();
    if (!alto || (!forzar && Math.abs(alto - ultimo) < 2)) return;
    ultimo = alto;
    window.parent.postMessage({ tipo: 'ova-altura', alto: alto }, '*');
  }
  function pedir() { if (!pendiente) { pendiente = true; requestAnimationFrame(function () { avisar(false); }); } }
  // Al cambiar de sección, la página de Moodle sube hasta el comienzo del OVA.
  function arriba() { if (!conMoodle) return; window.parent.postMessage({ tipo: 'ova-arriba' }, '*'); }
  function iniciar() {
    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(pedir);
      ro.observe(document.body);
      [].forEach.call(document.body.children, function (el) { ro.observe(el); });
    }
    new MutationObserver(function (cambios) {
      pedir();
      cambios.forEach(function (c) {
        if (c.type === 'attributes' && c.target.classList && c.target.classList.contains('content-pane')
          && c.target.classList.contains('active') && !(c.oldValue || '').split(/\s+/).includes('active')) arriba();
      });
    }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'open'], attributeOldValue: true });
    window.addEventListener('load', function () { avisar(true); });
    [].forEach.call(document.images, function (img) { if (!img.complete) img.addEventListener('load', pedir); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(pedir);
    avisar(true);
  }
  window.addEventListener('message', function (e) {
    if (e.source === window.parent && e.data && e.data.tipo === 'ova-pedir-altura') { ajustarParaMoodle(); avisar(true); }
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
/* ===== fin de altura automática ===== */

/* ===== Bordes en alto contraste (criterio 2 de CINTIA) =====
   Complementa la regla de estilos.css que oscurece --line: los bordes tenues que quedan
   (cajas, campos, controles y notas) pasan a #8a96a3, con contraste de 3:1 sobre fondo
   claro como el botón "Anterior" que el equipo pedagógico tomó de modelo, y todos los
   bordes quedan de al menos 2 px. Los colores de selección y de estado no se tocan.
   También revisa lo que el OVA crea después (opciones de la autoevaluación, resultados...).
   Plantilla: scripts/accesibilidad/bordes.js */
(function () {
    var COLOR = '#8a96a3';
    function rgb(c) { var m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) return null; var p = m[1].split(',').map(parseFloat); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; }
    function lum(c) { return [c.r, c.g, c.b].map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce(function (s, v, i) { return s + v * [0.2126, 0.7152, 0.0722][i]; }, 0); }
    function fondo(el) {
        for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
            var f = rgb(getComputedStyle(n).backgroundColor);
            if (f && f.a > 0.5) return f;
        }
        return { r: 255, g: 255, b: 255, a: 1 };
    }
    function contraste(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
    var LADOS = ['top', 'right', 'bottom', 'left'];
    // Franjas gruesas de acento (4 px o más): se usa el color del curso, no el gris, para que no
    // se vean como un borde pesado. Si el color del curso no alcanza 3:1, se usa su tono oscuro.
    function franja(f) {
        var raiz = getComputedStyle(document.getElementById('ova-embed') || document.documentElement);
        var opciones = ['--accent', '--accent-deep'].map(function (v) { return raiz.getPropertyValue(v).trim(); }).filter(Boolean);
        for (var i = 0; i < opciones.length; i++) {
            var prueba = document.createElement('span'); prueba.style.color = opciones[i]; document.body.appendChild(prueba);
            var c = rgb(getComputedStyle(prueba).color); prueba.remove();
            if (c && contraste(c, f) >= 3) return opciones[i];
        }
        return COLOR;
    }
    // Modo «suave» (se activa con --bordes-suaves: 1 en estilos.css del OVA): las cajas blancas que
    // solo agrupan contenido van sin borde y con sombra; lo que se toca o se llena, y las cajas de
    // las actividades, llevan el borde en el color del curso en vez del gris.
    var SUAVE = null;
    function suave() {
        if (SUAVE === null) SUAVE = getComputedStyle(document.getElementById('ova-embed') || document.documentElement).getPropertyValue('--bordes-suaves').trim() === '1';
        return SUAVE;
    }
    var INTERACTIVO = 'a, button, input, select, textarea, label, summary, details, [tabindex], [onclick], [role="button"]';
    function esContenedor(el, cs) {
        if (el.matches(INTERACTIVO) || el.closest('button, label, a') || cs.cursor === 'pointer') return false;
        var b = rgb(cs.backgroundColor);
        return !!(b && b.a > 0.5 && lum(b) > 0.96 && parseFloat(cs.borderTopLeftRadius) > 0 && el.offsetHeight > 60);
    }
    function revisar(el) {
        if (el.closest('.sidebar, .hero, iframe, svg, .flip-card-front')) return;
        var cs = getComputedStyle(el), f = null;
        if (suave()) {
            if (el.tagName === 'IMG') { if (parseFloat(cs.borderTopWidth) > 0) el.style.setProperty('border', '1px solid #dee2e6', 'important'); return; }
            if ((el.closest('.content-pane') || !document.querySelector('.content-pane')) && esContenedor(el, cs)) { // en recursos (bibliografía, mapa, rúbrica) no hay secciones: aplica a toda la página
                var franjaIzq = parseFloat(cs.borderLeftWidth) >= 4 && cs.borderLeftStyle !== 'none';
                ['top', 'right', 'bottom'].concat(franjaIzq ? [] : ['left']).forEach(function (l) { el.style.setProperty('border-' + l + '-width', '0', 'important'); });
                if (franjaIzq) el.style.setProperty('border-left-color', franja(fondo(el.parentElement || el)), 'important');
                el.style.setProperty('box-shadow', '0 4px 20px rgba(0, 0, 0, 0.09)', 'important');
                return;
            }
        }
        LADOS.forEach(function (lado) {
            var w = parseFloat(cs.getPropertyValue('border-' + lado + '-width'));
            var estilo = cs.getPropertyValue('border-' + lado + '-style');
            if (!w || estilo === 'none' || estilo === 'hidden') return;
            var c = rgb(cs.getPropertyValue('border-' + lado + '-color'));
            if (!c || c.a === 0) return; // borde transparente: es un espacio reservado, no una línea
            f = f || fondo(el.parentElement || el);
            var negro = c.r === c.g && c.g === c.b && c.r < 40; // color por defecto (currentColor): se ve tosco
            if (suave() && c.r === 138 && c.g === 150 && c.b === 163) el.style.setProperty('border-' + lado + '-color', franja(f)); // el gris del modelo pasa al color del curso
            else if (c.a < 1 || negro || contraste(c, f) < 3) el.style.setProperty('border-' + lado + '-color', (w >= 4 || suave()) ? franja(f) : COLOR);
            if (w < 2) el.style.setProperty('border-' + lado + '-width', '2px');
        });
    }
    // Cajas sin borde que solo se distinguen por un fondo claro (preguntas, notas, campos):
    // se les pone el borde del modelo para que no dependan de un cambio de color casi invisible.
    function cajaSinBorde(el) {
        if (el.closest('.sidebar, .hero, iframe, svg, .flip-card-front, .flip-card-back')) return;
        if (!el.closest('.content-pane')) return;
        var cs = getComputedStyle(el);
        if (['top', 'right', 'bottom', 'left'].some(function (l) { return parseFloat(cs.getPropertyValue('border-' + l + '-width')) > 0 && cs.getPropertyValue('border-' + l + '-style') !== 'none'; })) return;
        if (!(parseFloat(cs.borderTopLeftRadius) > 0) || el.offsetHeight < 24) return;
        var b = rgb(cs.backgroundColor);
        if (!b || b.a < 0.5 || lum(b) < 0.6) return; // sin fondo propio, o de color fuerte (botón principal)
        var f = fondo(el.parentElement || el);
        if (contraste(b, f) < 1.02) return; // mismo fondo que lo que la rodea: no es una caja
        el.style.setProperty('border', '2px solid ' + (suave() ? franja(f) : COLOR));
    }
    // Modo suave: el verde institucional (--accent) se conserva en títulos grandes, franjas y bordes;
    // el texto pequeño en ese verde y los botones verdes con letra blanca pasan al verde oscuro de la
    // plantilla (--accent-deep), para llegar a 4.5:1 en texto normal.
    var VERDES = null;
    function verdes() {
        if (VERDES) return VERDES;
        var raiz = getComputedStyle(document.getElementById('ova-embed') || document.documentElement);
        var conv = function (v) { var s = document.createElement('span'); s.style.color = v; document.body.appendChild(s); var c = rgb(getComputedStyle(s).color); s.remove(); return c; };
        var a = raiz.getPropertyValue('--accent').trim(), d = raiz.getPropertyValue('--accent-deep').trim();
        VERDES = { accent: a && conv(a), deep: d, deepRgb: d && conv(d) };
        return VERDES;
    }
    function igual(a, b) { return a && b && Math.abs(a.r - b.r) < 2 && Math.abs(a.g - b.g) < 2 && Math.abs(a.b - b.b) < 2; }
    function verdeTexto(el) {
        if (!suave() || el.closest('.sidebar, .hero, svg')) return;
        var v = verdes(); if (!v.accent || !v.deep) return;
        var cs = getComputedStyle(el);
        var tieneTexto = [].some.call(el.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); });
        var b = rgb(cs.backgroundColor);
        if (b && b.a > 0.5 && igual(b, v.accent)) { // botón o etiqueta verde con letra clara
            var c0 = rgb(cs.color); if (c0 && lum(c0) > 0.8) ajustar(el, 'background-color', v.deep);
            return;
        }
        if (!tieneTexto) return;
        var fs = parseFloat(cs.fontSize), fw = parseInt(cs.fontWeight, 10);
        var minimo = (fs >= 24 || (fs >= 18.66 && fw >= 700)) ? 3 : 4.5;
        var c = rgb(cs.color), f = fondo(el);
        if (!c || c.a < 1 || degradado(el) || contraste(c, f) >= minimo) return;
        if (igual(c, v.accent) && contraste(v.deepRgb, f) >= minimo) { ajustar(el, 'color', v.deep); return; }
        // Otros colores de texto que no alcanzan: el mismo tono, un poco más oscuro, hasta cumplir.
        for (var k = 0.9; k > 0.2; k -= 0.05) {
            var o = { r: Math.round(c.r * k), g: Math.round(c.g * k), b: Math.round(c.b * k) };
            if (contraste(o, f) >= minimo) { ajustar(el, 'color', 'rgb(' + o.r + ', ' + o.g + ', ' + o.b + ')'); return; }
        }
    }
    function ajustar(el, prop, valor) { // guarda el valor original del autor para poder restaurarlo si cambia el estado
        var clave = 'data-orig-' + prop;
        if (!el.hasAttribute(clave)) el.setAttribute(clave, el.style.getPropertyValue(prop) + '|' + el.style.getPropertyPriority(prop));
        el.style.setProperty(prop, valor, 'important');
    }
    function restaurar(el) {
        ['color', 'background-color'].forEach(function (prop) {
            var clave = 'data-orig-' + prop; if (!el.hasAttribute(clave)) return;
            var o = el.getAttribute(clave).split('|'); el.removeAttribute(clave);
            if (o[0]) el.style.setProperty(prop, o[0], o[1]); else el.style.removeProperty(prop);
        });
    }
    function degradado(el) {
        for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
            var s = getComputedStyle(n);
            if (s.backgroundImage && s.backgroundImage.indexOf('gradient') >= 0) return true;
            var b = rgb(s.backgroundColor); if (b && b.a > 0.5) return false;
        }
        return false;
    }
    function todo(raiz) {
        if (!raiz || raiz.nodeType !== 1) return;
        revisar(raiz); cajaSinBorde(raiz); verdeTexto(raiz);
        raiz.querySelectorAll('*').forEach(function (el) { revisar(el); cajaSinBorde(el); verdeTexto(el); });
    }
    function iniciar() {
        var raiz = document.getElementById('ova-embed') || document.body;
        todo(raiz);
        var pendientes = [], programado = false;
        new MutationObserver(function (cambios) {
            cambios.forEach(function (c) {
                if (c.type === 'attributes') { if (suave() && c.target.nodeType === 1 && c.target.closest('.content-pane')) { restaurar(c.target); pendientes.push(c.target); } return; }
                c.addedNodes.forEach(function (n) { if (n.nodeType === 1) pendientes.push(n); });
            });
            if (programado || !pendientes.length) return;
            programado = true;
            requestAnimationFrame(function () { var l = pendientes; pendientes = []; programado = false; l.forEach(todo); });
        }).observe(raiz, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); // en modo suave, también cuando cambia el estado (pasos, opciones)
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
/* ===== fin de los bordes en alto contraste ===== */
