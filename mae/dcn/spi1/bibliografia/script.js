/* Interacciones del OVA dcn-spi1-bibliografia. */

  const rawItems = [
    {
      key: 'phillips_pugh_2008_tesis_doctoral',
      type: 'libro',
      accent: '',
      citationHtml: 'Phillips, E. M., &amp; Pugh, D. S. (2008). <em>La tesis doctoral: Claves para la investigación y su defensa</em>. Barcelona: Amat Editorial.',
      url: 'https://books.google.com/books/about/LA_TESIS_DOCTORAL.html?id=t5gXv3g_A78C',
      qr: 'img/qr-01.png'
    },
    {
      key: 'rivera_camino_2014_tesis_doctoral',
      type: 'libro',
      accent: 'info',
      citationHtml: 'Rivera Camino, J. (2014). <em>Cómo escribir y publicar una tesis doctoral</em>. Madrid: ESIC Editorial.',
      url: 'https://books.google.com/books?id=dBaoAwAAQBAJ&printsec=copyright',
      qr: 'img/qr-02.png'
    },
    {
      key: 'kamler_thomson_2006_helping_doctoral',
      type: 'libro',
      accent: 'warm',
      citationHtml: 'Kamler, B., &amp; Thomson, P. (2006). <em>Helping doctoral students write: Pedagogies for supervision</em>. London: Routledge.',
      url: 'https://archive.org/details/helpingdoctorals0000kaml',
      qr: 'img/qr-03.png'
    },
    {
      key: 'zobel_gruba_evans_2014_better_thesis',
      type: 'libro',
      accent: 'teal',
      citationHtml: 'Zobel, J., Gruba, P., &amp; Evans, D. (2014). <em>How to write a better thesis</em> (3.ª ed.). Cham: Springer International Publishing.',
      url: 'https://books.google.com/books/about/How_to_Write_a_Better_Thesis.html?id=XwG7BAAAQBAJ',
      qr: 'img/qr-04.png'
    },
    {
      key: 'flick_2015_diseno_cualitativo',
      type: 'libro',
      accent: 'plum',
      citationHtml: 'Flick, U. (2015). <em>El diseño de investigación cualitativa</em>. Madrid: Ediciones Morata.',
      url: 'https://edmorata.es/wp-content/uploads/2020/06/Flick.Disen%CC%83oInvestigacionCualitativa.PR_.pdf',
      qr: 'img/qr-05.png'
    },
    {
      key: 'decid_mendez_sandoval_2007_investigacion',
      type: 'libro',
      accent: '',
      citationHtml: 'De Cid, A., Méndez, R., &amp; Sandoval, F. (2007). <em>Investigación. Fundamentos y metodología</em>. México: Pearson Educación.',
      url: 'https://biblioteca.unach.edu.ec/cgi-bin/koha/opac-detail.pl?biblionumber=7659',
      qr: 'img/qr-06.png'
    },
    {
      key: 'creswell_planoclark_2017_mixed_methods',
      type: 'libro',
      accent: 'info',
      citationHtml: 'Creswell, J. W., &amp; Plano Clark, V. L. (2017). <em>Designing and conducting mixed methods research</em> (3.ª ed.). Thousand Oaks, CA: SAGE Publications.',
      url: 'https://books.google.com/books/about/Designing_and_Conducting_Mixed_Methods_R.html?id=eTwmDwAAQBAJ',
      qr: 'img/qr-07.png'
    },
    {
      key: 'sautu_2015_marco_teorico',
      type: 'articulo',
      accent: 'warm',
      citationHtml: 'Sautu, R. (2015). Requisitos formales teórico-metodológicos para la construcción del marco teórico de una investigación en Ciencias Sociales. <em>Revista Latinoamericana de Metodología de la Investigación Social (ReLMIS)</em>, (10), 7-20.',
      url: 'http://relmis.com.ar/ojs/index.php/relmis/article/view/84/',
      qr: 'img/qr-08.png'
    }
  ];

  function normalizeText(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return (tmp.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
  }

  const items = rawItems.filter(it => typeof it.url === 'string' && it.url.trim().length > 0);

  const elList = document.getElementById('references-container');
  const searchInput = document.getElementById('reference-search');
  const chips = Array.from(document.querySelectorAll('.filter-chip[data-type]'));

  const state = { type: '', query: '' };

  const typeMeta = {
    libro: { label: 'Libro', pill: 'type-pill--libro' },
    articulo: { label: 'Artículo', pill: 'type-pill--articulo' }
  };

  function createCard(item, idx) {
    const meta = typeMeta[item.type] || { label: 'Recurso', pill: 'type-pill--libro' };

    const tmp = document.createElement('div');
    tmp.innerHTML = item.citationHtml;
    const em = tmp.querySelector('em');
    const titleText = (em && em.textContent ? em.textContent : '').trim();
    const citationText = (tmp.textContent || '').replace(/\s+/g, ' ').trim();

    const article = document.createElement('article');
    const accentClass = item.accent ? ` reference-card--${item.accent}` : '';
    article.className = `reference-card fade-in${accentClass}`;
    article.dataset.type = item.type;
    article.style.setProperty('--delay', `${idx * 45}ms`);

    const refNum = String(idx + 1).padStart(2, '0');

    article.innerHTML = `
      <div class="flex items-start justify-between gap-2">
        <div class="flex-1 min-w-0">
          <p class="ref-eyebrow">Referencia ${refNum}</p>
          <h3 class="ref-title">${titleText || ''}</h3>
        </div>
        <span class="type-pill ${meta.pill}">${meta.label}</span>
      </div>
      <p class="ref-citation">${citationText}</p>
      <div class="ref-actions">
        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="ref-link">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> Ver fuente
        </a>
        <div class="qr-box">
          <img src="${item.qr}" alt="Código QR para acceder a la fuente" />
        </div>
      </div>
    `;

    return article;
  }

  function render(list) {
    elList.innerHTML = '';

    if (!list.length) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'No hay referencias para mostrar con los filtros seleccionados.';
      elList.appendChild(empty);
      return;
    }

    list.forEach((item, idx) => elList.appendChild(createCard(item, idx)));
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
    render(filtered);
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const t = chip.getAttribute('data-type') || '';
      state.type = t;
      chips.forEach(c => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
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
