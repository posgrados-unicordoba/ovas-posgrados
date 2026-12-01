/* Interacciones del OVA gthdo-gth-bibliografia. */

  const items = [
    {
      tema: "t04",
      title: "Investing in People: Financial Impact of Human Resource Initiatives",
      type: "libro",
      accent: "",
      citationHtml: "Cascio, W. F., &amp; Boudreau, J. W. (2011). <em>Investing in People: Financial Impact of Human Resource Initiatives</em> (2.ª ed.). FT Press / Pearson.",
      note: "Vista previa gratuita en Google Books.",
      url: "https://books.google.com/books/about/Investing_in_People.html?id=1ZlhBAAAQBAJ",
      qr: 'img/qr-01.png'
    },
    {
      tema: "t04",
      title: "People Analytics en Recursos Humanos: Evidencias, Avances y Desafíos desde una Revisión Sistemática (2015–2025)",
      type: "articulo",
      accent: "teal",
      citationHtml: "Vargas Vargas, G. (2025). People Analytics en Recursos Humanos: Evidencias, Avances y Desafíos desde una Revisión Sistemática (2015–2025). <em>Ciencia y Reflexión</em>, 4(3), 1147-1176. https://doi.org/10.70747/cr.v4i3.499",
      note: "",
      url: "https://cienciayreflexion.org/index.php/Revista/article/view/499",
      qr: 'img/qr-02.png'
    },
    {
      tema: "t04",
      title: "Ley 2466 de 2025: reforma laboral para el trabajo decente y digno en Colombia",
      type: "norma",
      accent: "deep",
      citationHtml: "Congreso de la República de Colombia. (2025). <em>Ley 2466 de 2025, por medio de la cual se modifica parcialmente normas laborales y se adopta una reforma laboral para el trabajo decente y digno en Colombia</em>. Diario Oficial 53.160.",
      note: "",
      url: "https://sidn.ramajudicial.gov.co/SIDN/NORMATIVA/TEXTOS_COMPLETOS/7_LEYES/LEYES%202025/Ley%202466%20de%202025.pdf",
      qr: 'img/qr-03.png'
    },
    {
      tema: "t04",
      title: "Reforma Laboral en Colombia 2025: cambios clave que toda empresa debe conocer",
      type: "web",
      accent: "aqua",
      citationHtml: "Pluxee Colombia. (2025, 8 de agosto). <em>Reforma Laboral en Colombia 2025: cambios clave que toda empresa debe conocer</em>. Pluxee.",
      note: "Según el texto oficial de la ley, la jornada nocturna va de 7:00 p. m. a 6:00 a. m.",
      url: "https://www.pluxee.co/blog/cambios-reforma-laboral-2025-colombia/",
      qr: 'img/qr-04.png'
    },
    {
      tema: "t05",
      title: "HR from the outside in: Six competencies for the future of human resources",
      type: "libro",
      accent: "",
      citationHtml: "Ulrich, D., Younger, J., Brockbank, W., y Ulrich, M. (2012). <em>HR from the outside in: Six competencies for the future of human resources</em>. McGraw-Hill.",
      note: "",
      url: "https://books.google.com/books/about/HR_from_the_Outside_In_Six_Competencies.html?id=7VM8GGARML8C",
      qr: 'img/qr-05.png'
    },
    {
      tema: "t05",
      title: "¿Por qué la alineación estratégica es esencial para la planificación del cambio empresarial?",
      type: "articulo",
      accent: "teal",
      citationHtml: "Firth, D. (s. f.). ¿Por qué la alineación estratégica es esencial para la planificación del cambio empresarial? <em>Blog de Prosci</em>.",
      note: "",
      url: "https://www.prosci.com/es/blog/alineacion-estrategica-planificacion-cambio-empresarial",
      qr: 'img/qr-06.png'
    },
    {
      tema: "t05",
      title: "HR Trends 2025: Talento, tecnología y propósito",
      type: "informe",
      accent: "aqua",
      citationHtml: "Cornerstone. (2025). <em>HR Trends 2025: Talento, tecnología y propósito</em>. Cornerstone Perú.",
      note: "En la página del estudio está el botón para descargarlo.",
      url: "https://cornerstone.com.pe/hr-trends-2025/",
      qr: 'img/qr-07.png'
    },
    {
      tema: "t05",
      title: "Tendencias del software de Recursos Humanos en México para 2025",
      type: "articulo",
      accent: "deep",
      citationHtml: "Mora, C. (2025, 26 de agosto). Tendencias del software de Recursos Humanos en México para 2025. <em>Softland</em>.",
      note: "",
      url: "https://softland.com/mx/tendencias-del-software-de-recursos-humanos-en-mexico/",
      qr: 'img/qr-08.png'
    }
  ];

  const temaMeta = {
    t04: 'Unidad 1 · Tema 4',
    t05: 'Unidad 1 · Tema 5'
  };

  const typeMeta = {
    libro: { label: 'Libro', pill: 'type-pill--libro' },
    articulo: { label: 'Artículo', pill: 'type-pill--articulo' },
    norma: { label: 'Normativa', pill: 'type-pill--norma' },
    web: { label: 'Guía web', pill: 'type-pill--web' },
    informe: { label: 'Informe', pill: 'type-pill--informe' }
  };

  const elList = document.getElementById('references-container');
  const searchInput = document.getElementById('reference-search');
  const chips = Array.from(document.querySelectorAll('.filter-chip[data-type]'));
  const temaChips = Array.from(document.querySelectorAll('.filter-chip[data-tema]'));
  const state = { type: '', tema: '', query: '' };

  function plainText(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return (tmp.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function createCard(item, idx) {
    const meta = typeMeta[item.type];
    const article = document.createElement('article');
    article.className = 'reference-card fade-in' + (item.accent ? ' reference-card--' + item.accent : '');
    article.style.setProperty('--delay', (idx * 45) + 'ms');
    const refNum = String(items.indexOf(item) + 1).padStart(2, '0');
    article.innerHTML = `
      <div class="flex items-start justify-between gap-2">
        <div class="flex-1 min-w-0">
          <p class="ref-eyebrow">Referencia ${refNum} · ${temaMeta[item.tema]}</p>
          <h3 class="ref-title">${item.title}</h3>
        </div>
        <span class="type-pill ${meta.pill}">${meta.label}</span>
      </div>
      <p class="ref-citation">${plainText(item.citationHtml)}</p>
      ${item.note ? `<p class="ref-note"><i class="fa-solid fa-circle-info"></i> ${item.note}</p>` : ''}
      <div class="ref-actions">
        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="ref-link">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> Ver fuente
        </a>
        <div class="qr-box">
          <img src="${item.qr}" alt="Código QR para acceder a la fuente">
        </div>
      </div>`;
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
    const query = state.query.trim().toLowerCase();
    render(items.filter((it) => {
      if (state.type && it.type !== state.type) return false;
      if (state.tema && it.tema !== state.tema) return false;
      if (query && !(it.title + ' ' + plainText(it.citationHtml)).toLowerCase().includes(query)) return false;
      return true;
    }));
  }

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      state.type = chip.dataset.type || '';
      chips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      applyFilters();
    });
  });

  temaChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      state.tema = chip.dataset.tema || '';
      temaChips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      applyFilters();
    });
  });

  searchInput.addEventListener('input', () => {
    state.query = searchInput.value || '';
    applyFilters();
  });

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
