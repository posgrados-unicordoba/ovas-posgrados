/* Interacciones del OVA dcn-hye-bibliografia. */

    const rawItems = [
      {
        key: 'aduriz_bravo_2005_naturaleza_ciencia',
        type: 'articulo',
        citationHtml: 'Adúriz-Bravo, A. (2005). <em>Una introducción a la naturaleza de la ciencia</em>.',
        url: 'https://rieoei.org/historico/documentos/rie42a07.pdf',
        qr: 'img/qr-01.png'
      },
      {
        key: 'chalmers_1983_que_es_ciencia',
        type: 'libro',
        citationHtml: 'Chalmers, A. (1983). <em>¿Qué es esa cosa llamada ciencia?</em>.',
        url: 'https://archive.org/details/chalmers-cap-12345-digitalizado',
        qr: 'img/qr-02.png'
      },
      {
        key: 'gamow_1960_biografia_fisica',
        type: 'libro',
        citationHtml: 'Gamow, G. (1960). <em>Biografía de la Física</em>. Salvat.',
        url: 'https://archive.org/details/BiografiaDeLaFisicaGGamowBibliotecaCientificaSalvat0731987',
        qr: 'img/qr-03.png'
      },
      {
        key: 'aristizabal_garcia_2014_platino',
        type: 'articulo',
        citationHtml: 'Aristizábal Fúquene, C. A. y García Martínez, Á. (2014). <em>Historia del platino como recurso didáctico en la construcción de la ciudadanía y la identidad cultural</em>. III Conferencia Latinoamericana del IHPST-LA, Santiago de Chile, pp. 34-43.',
        url: 'https://laboratoriogrecia.cl/wp-content/uploads/2015/04/C04-ARISTIZABAL-Y-GARCIA-.pdf',
        qr: 'img/qr-04.png'
      },
      {
        key: 'soto_arango_2008_criollos',
        type: 'libro',
        citationHtml: 'Soto Arango, D., Puig-Samper, M. Á. y González-Ripoll, M. D. (eds.) (2008). <em>Científicos criollos e Ilustración</em>. Madrid: Ediciones Doce Calles.',
        url: 'https://docecalles.com/producto/cientificos-criollos-e-ilustracion/',
        qr: 'img/qr-05.png'
      },
      {
        key: 'colciencias_historia_social_tomo6',
        type: 'libro',
        citationHtml: 'Colciencias. <em>Historia social de la ciencia en Colombia: Física y química</em> (Tomo VI). Bogotá: Colciencias.',
        url: 'https://repositorioslatinoamericanos.uchile.cl/handle/2250/5272360',
        qr: 'img/qr-06.png'
      },
      {
        key: 'matthews_2015_science_teaching',
        type: 'libro',
        citationHtml: 'Matthews, M. R. (2015). <em>Science teaching: The contribution of history and philosophy of science</em>. New York: Routledge.',
        url: 'https://www.routledge.com/Science-Teaching-The-Contribution-of-History-and-Philosophy-of-Science-20th-Anniversary-Revised-and-Expanded-Edition/Matthews/p/book/9780415519342',
        qr: 'img/qr-07.png'
      },
      {
        key: 'mccomas_1998_nos',
        type: 'articulo',
        citationHtml: 'McComas, W. F., Almazroa, H. y Clough, M. P. (1998). The role and character of the nature of science in science education. <em>Science &amp; Education, 7</em>, 511-532.',
        url: 'https://link.springer.com/chapter/10.1007/0-306-47215-5_1',
        qr: 'img/qr-08.png'
      },
      {
        key: 'niaz_2012_science_making',
        type: 'libro',
        citationHtml: 'Niaz, M. (2012). <em>From “science in the making” to understanding the nature of science: An overview for science educators</em>. New York: Routledge.',
        url: 'https://www.routledge.com/From-Science-in-the-Making-to-Understanding-the-Nature-of-Science-An/Niaz/p/book/9780203146477',
        qr: 'img/qr-09.png'
      }
    ];

    function normalizeText(html) {
      const tmp = document.createElement('div');
      tmp.innerHTML = html;
      return (tmp.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
    }

    const dedup = new Map();
    for (const item of rawItems) {
      const n = normalizeText(item.citationHtml);
      if (!dedup.has(n)) {
        dedup.set(n, { ...item });
      }
    }

    const items = Array.from(dedup.values()).filter(it => typeof it.url === 'string' && it.url.trim().length > 0);

    const elList = document.getElementById('references-container');
    const searchInput = document.getElementById('reference-search');
    const pills = Array.from(document.querySelectorAll('.filter-chip[data-type]'));

    const state = {
      type: '',
      query: '',
    };

    const typeMeta = {
      articulo: {
        label: 'Artículo',
        border: 'border-l-4 border-red-700',
        pill: 'bg-red-50 text-red-700'
      },
      libro: {
        label: 'Libro',
        border: 'border-l-4 border-green-500',
        pill: 'bg-green-50 text-green-700'
      },
      documento: {
        label: 'Documento',
        border: 'border-l-4 border-amber-500',
        pill: 'bg-amber-50 text-amber-700'
      }
    };

    function createCard(item, idx) {
      const meta = typeMeta[item.type] || { label: 'Recurso', border: 'border-l-4 border-slate-300', pill: 'bg-slate-50 text-slate-700' };

      const tmp = document.createElement('div');
      tmp.innerHTML = item.citationHtml;
      const em = tmp.querySelector('em');
      const titleText = (em && em.textContent ? em.textContent : '').trim();
      const citationText = (tmp.textContent || '').replace(/\s+/g, ' ').trim();

      const article = document.createElement('article');
      article.className = `reference-card fade-in ${meta.border}`;
      article.dataset.type = item.type;
      article.style.setProperty('--delay', `${idx * 45}ms`);

      const refNum = String(idx + 1).padStart(2, '0');

      article.innerHTML = `
        <div class="flex items-start justify-between gap-2">
          <div class="flex-1">
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Referencia ${refNum}</p>
            <h3 class="text-lg font-bold text-green-900 mt-2">${titleText || ''}</h3>
            <p class="card-citation text-slate-600 text-sm mt-3">${citationText}</p>
          </div>
          <span class="type-pill uppercase ${meta.pill} px-2 py-1 rounded-full">${meta.label}</span>
        </div>
        <div class="card-actions flex items-center justify-between gap-4 mt-auto">
          <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="text-green-700 text-sm font-semibold underline hover:text-green-900">Ver fuente</a>
          <img src="${item.qr}" alt="Código QR para acceder a la fuente" class="h-16 w-16 rounded-xl border border-slate-200 bg-white p-1" />
        </div>
      `;

      return article;
    }

    function render(list) {
      elList.innerHTML = '';

      if (!list.length) {
        const empty = document.createElement('div');
        empty.className = 'col-span-full rounded-2xl border border-slate-200 bg-white/80 p-8 text-center text-slate-600 shadow-sm';
        empty.textContent = 'No hay referencias para mostrar con los filtros seleccionados.';
        elList.appendChild(empty);
        return;
      }

      list.forEach((item, idx) => {
        elList.appendChild(createCard(item, idx));
      });
    }

    function applyFilters() {
      const type = state.type;
      const query = (state.query || '').trim().toLowerCase();
      const filtered = items.filter((it) => {
        if (type && it.type !== type) return false;
        if (query) {
          const haystack = normalizeText(it.citationHtml);
          if (!haystack.includes(query)) return false;
        }
        return true;
      });

      filtered.sort((a, b) => normalizeText(a.citationHtml).localeCompare(normalizeText(b.citationHtml)));
      render(filtered);
    }

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const t = pill.getAttribute('data-type') || '';
        state.type = t;
        pills.forEach(p => {
          const active = p === pill;
          p.classList.toggle('is-active', active);
          p.setAttribute('aria-pressed', String(active));
        });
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
