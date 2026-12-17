/* Interacciones del OVA dcn-pe-bibliografia. */

    const rawItems = [
      {
        key: 'perales_1998_resolucion_problemas',
        type: 'articulo',
        citationHtml: 'Perales, F. J. (1998). <em>La resolución de problemas en la didáctica de las ciencias</em>. Revista Educación y Pedagogía.',
        url: 'https://digibug.ugr.es/handle/10481/18967',
        qr: 'img/qr-01.png'
      },
      {
        key: 'andrade_2019_self_assessment',
        type: 'articulo',
        citationHtml: 'Andrade, H. L. (2019). <em>A Critical Review of Research on Student Self-Assessment</em>. Frontiers in Education.',
        url: 'https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2019.00087/full',
        qr: 'img/qr-02.png'
      },
      {
        key: 'fox_riconscente_2008_metacognition',
        type: 'articulo',
        citationHtml: 'Fox, E. &amp; Riconscente, M. (2008). <em>Metacognition and Self-Regulation in James, Piaget, and Vygotsky</em>.',
        url: 'https://link.springer.com/article/10.1007/s10648-008-9079-2',
        qr: 'img/qr-03.png'
      },
      {
        key: 'jorba_sanmarti_funcion',
        type: 'documento',
        citationHtml: 'Jorba, J. &amp; Sanmartí, N. (s. f.). <em>Función pedagógica de la evaluación</em>.',
        url: 'https://ddd.uab.cat/pub/artpub/1993/187512/aulinnedu_a1993n20aJorba.pdf',
        qr: 'img/qr-04.png'
      },
      {
        key: 'sanmarti_10_ideas_clave_u2',
        type: 'libro',
        citationHtml: 'Sanmartí, N. (2007). <em>10 ideas clave: Evaluar para aprender</em>. Graó.',
        url: 'https://www.grao.com/libros/10-ideas-clave-evaluar-para-aprender-2080',
        qr: 'img/qr-05.png'
      },
      {
        key: 'estrategias_ev_formativa',
        type: 'documento',
        citationHtml: '<em>Estrategias de evaluación formativa</em>.',
        url: 'https://educrea.cl/wp-content/uploads/2017/12/DOC1-ev-formativa.pdf',
        qr: 'img/qr-06.png'
      },
      {
        key: 'anijovich_cappelletti_2017_oportunidad_u3',
        type: 'libro',
        citationHtml: 'Anijovich, R. &amp; Cappelletti, G. (2017). <em>La evaluación como oportunidad</em>. Paidós.',
        url: 'https://www.redalyc.org/journal/1531/153151864008/html/',
        qr: 'img/qr-07.png'
      },
      {
        key: 'dino_morales_tobon_2017_portafolio_evidencias',
        type: 'articulo',
        citationHtml: 'Dino-Morales, L. I. &amp; Tobón, S. (2017). <em>El Portafolio de evidencias como una modalidad de titulación en las escuelas normales</em>. Revista de Investigación Educativa de la REDIECH.',
        url: 'https://revistas.rediech.org/index.php/ie_rie_rediech/article/view/46',
        qr: 'img/qr-08.png'
      },
      {
        key: 'tobon_2013_formacion_integral',
        type: 'libro',
        citationHtml: 'Tobón, S. (2013). <em>Formación integral y competencias: Pensamiento complejo, currículo, didáctica y evaluación</em>. ECOE.',
        url: 'https://www.ecoeediciones.com/libro/formacion-integral-y-competencias/',
        qr: 'img/qr-09.png'
      },
      {
        key: 'tobon_2014_rubricas_socioformativas',
        type: 'libro',
        citationHtml: 'Tobón, S. (2014). <em>Rúbricas socioformativas (Mapas de aprendizaje)</em>. CIFE.',
        url: 'https://cife.edu.mx/recursos/evaluacion-socioformativa/',
        qr: 'img/qr-10.png'
      },
      {
        key: 'wiggins_mctighe_2005_ubd',
        type: 'libro',
        citationHtml: 'Wiggins, G. &amp; McTighe, J. (2005). <em>Understanding by Design</em>. ASCD.',
        url: 'https://www.ascd.org/books/understanding-by-design-expanded-2nd-edition',
        qr: 'img/qr-11.png'
      },
      {
        key: 'catalogo_rubricas',
        type: 'documento',
        citationHtml: 'Centro Universitario de Desarrollo Intelectual (CUDI). <em>Catálogo de rúbricas para la evaluación del aprendizaje</em>. Educrea.',
        url: 'https://educrea.cl/wp-content/uploads/2015/06/Documento-Destacado-Cat-Rubrica.pdf',
        qr: 'img/qr-12.png'
      },
      {
        key: 'evaluacion_aprendizajes_como_evaluar',
        type: 'documento',
        citationHtml: '<em>¿Cómo evaluar? Métodos de evaluación en el aula y estrategias para realizar una evaluación formativa</em> (capítulo 3). Educrea.',
        url: 'https://educrea.cl/wp-content/uploads/2018/03/DOC1-como-evaluar.pdf',
        qr: 'img/qr-13.png'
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
        border: 'border-sky-500',
        pill: 'bg-sky-50 text-sky-700'
      },
      libro: {
        label: 'Libro',
        border: 'border-emerald-500',
        pill: 'bg-emerald-50 text-emerald-700'
      },
      documento: {
        label: 'Documento',
        border: 'border-amber-500',
        pill: 'bg-amber-50 text-amber-700'
      }
    };

    function createCard(item, idx) {
      const meta = typeMeta[item.type] || { label: 'Recurso', border: 'border-slate-300', pill: 'bg-slate-50 text-slate-700' };

      const tmp = document.createElement('div');
      tmp.innerHTML = item.citationHtml;
      const em = tmp.querySelector('em');
      const titleText = (em && em.textContent ? em.textContent : '').trim();
      const citationText = (tmp.textContent || '').replace(/\s+/g, ' ').trim();

      const article = document.createElement('article');
      article.className = `reference-card fade-in bg-white rounded-xl p-6 border-l-4 ${meta.border}`;
      article.dataset.type = item.type;
      article.style.setProperty('--delay', `${idx * 45}ms`);

      const refNum = String(idx + 1).padStart(2, '0');

      article.innerHTML = `
        <div class="flex items-start justify-between gap-2">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Referencia ${refNum}</p>
            <h3 class="title-font text-lg text-emerald-900 mt-2">${titleText || ''}</h3>
          </div>
          <span class="type-pill uppercase ${meta.pill} px-2 py-1 rounded-full">${meta.label}</span>
        </div>
        <p class="card-citation text-slate-600 text-sm mt-3">${citationText}</p>
        <div class="card-actions flex items-center justify-between gap-4">
          <div class="flex items-center gap-4">
            <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="text-emerald-700 text-sm font-semibold underline hover:text-emerald-900">Ver fuente</a>
            <img src="${item.qr}" alt="Código QR para acceder a la fuente" class="h-16 w-16 rounded-xl border border-slate-200 bg-white p-1" />
          </div>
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
