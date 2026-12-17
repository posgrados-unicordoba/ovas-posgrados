/* Interacciones del OVA dcn-hye-u01. */

document.addEventListener('DOMContentLoaded', () => {
    const storageKey = 'hye-unidad1-progreso';
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const contentPanes = document.querySelectorAll('.content-pane');
    const mobileNav = document.getElementById('mobile-nav');
    const activityButtons = document.querySelectorAll('.activity-subnav-btn');
    const activitySections = document.querySelectorAll('.activity-section');

    function switchPane(targetId) {
        contentPanes.forEach(pane => pane.classList.remove('active'));
        const pane = document.getElementById(targetId);
        if (pane) pane.classList.add('active');
        sidebarLinks.forEach(link => link.classList.toggle('active', link.dataset.target === targetId));
        if (mobileNav && mobileNav.value !== targetId) mobileNav.value = targetId;
    }

    sidebarLinks.forEach(link => link.addEventListener('click', event => {
        event.preventDefault();
        switchPane(link.dataset.target);
    }));

    if (mobileNav) mobileNav.addEventListener('change', event => switchPane(event.target.value));

    function switchActivity(sectionId) {
        activitySections.forEach(section => section.classList.toggle('hidden', section.id !== sectionId));
        activityButtons.forEach(button => {
            const active = button.dataset.activitySection === sectionId;
            button.classList.toggle('btn-main', active);
            button.classList.toggle('btn-soft', !active);
        });
    }

    activityButtons.forEach(button => button.addEventListener('click', () => switchActivity(button.dataset.activitySection)));
    switchActivity('act-a1');

    document.querySelectorAll('textarea[maxlength]').forEach(textarea => {
        const counter = document.querySelector(`[data-counter-for="${textarea.id}"]`);
        const update = () => {
            if (counter) counter.textContent = `${textarea.value.length}/${textarea.maxLength}`;
            textarea.style.height = 'auto';
            textarea.style.height = `${textarea.scrollHeight}px`;
        };
        textarea.addEventListener('input', update);
        update();
    });

    document.querySelectorAll('[data-copy]').forEach(button => {
        button.addEventListener('click', async () => {
            const target = document.getElementById(button.dataset.copy);
            if (!target) return;
            await navigator.clipboard.writeText(target.value || '');
            button.textContent = 'Copiado';
            setTimeout(() => button.textContent = 'Copiar texto', 1400);
        });
    });

    function collectProgress() {
        const data = {};
        document.querySelectorAll('textarea, input, select').forEach(element => {
            if (!element.id) return;
            data[element.id] = element.type === 'checkbox' ? element.checked : element.value;
        });
        return data;
    }

    function restoreProgress(data) {
        Object.entries(data || {}).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (!element) return;
            if (element.type === 'checkbox') element.checked = value;
            else element.value = value;
            element.dispatchEvent(new Event('input'));
        });
    }

    const status = document.getElementById('save-status');
    document.getElementById('save-progress')?.addEventListener('click', () => {
        localStorage.setItem(storageKey, JSON.stringify(collectProgress()));
        if (status) status.textContent = 'Progreso guardado.';
    });
    document.getElementById('restore-progress')?.addEventListener('click', () => {
        const saved = localStorage.getItem(storageKey);
        if (!saved) {
            if (status) status.textContent = 'No hay progreso guardado.';
            return;
        }
        restoreProgress(JSON.parse(saved));
        if (status) status.textContent = 'Progreso restaurado.';
    });
    document.getElementById('clear-progress')?.addEventListener('click', () => {
        localStorage.removeItem(storageKey);
        if (status) status.textContent = 'Guardado eliminado.';
    });

    function getValue(id) {
        const element = document.getElementById(id);
        return element ? (element.value || 'Sin diligenciar') : 'Sin diligenciar';
    }

    function getActivityExportData(scope) {
        const data = {
            a1: {
                title: 'Actividad 1. Foro de análisis',
                subtitle: 'El mito del observador neutral',
                body: `<div class="box">${getValue('a1-text')}</div>`
            },
            a2: {
                title: 'Actividad 2. Mapeo de obstáculos epistemológicos',
                subtitle: 'Análisis de obstáculo epistemológico',
                body: `
                    <p><strong>Obstáculo seleccionado:</strong> ${getValue('a2-obstacle')}</p>
                    <p><strong>Episodio o autor relacionado:</strong> ${getValue('a2-author')}</p>
                    <div class="box">${getValue('a2-text')}</div>
                `
            },
            a3: {
                title: 'Actividad 3. Taller de transposición didáctica',
                subtitle: 'Diseño de actividad de aula',
                body: `
                    <p><strong>Episodio histórico:</strong> ${getValue('a3-episode')}</p>
                    <div class="box">${getValue('a3-text')}</div>
                `
            }
        };
        return data[scope];
    }

    function buildActivityHtml(scope) {
        const activity = getActivityExportData(scope);
        const date = new Date().toLocaleString('es-CO');
        return `
            <!DOCTYPE html>
            <html lang="es">
            <head>
                <meta charset="UTF-8">
                <title>Respuestas HYE Unidad 1</title>
                <style>
                    body { font-family: Arial, sans-serif; color: #263728; line-height: 1.55; margin: 36px; }
                    h1 { color: #14532d; margin-bottom: 4px; }
                    h2 { color: #14532d; border-bottom: 2px solid #b7791f; padding-bottom: 6px; margin-top: 28px; }
                    h3 { color: #6b4f2a; margin-bottom: 6px; }
                    .meta { color: #5f4a2f; font-size: 0.95rem; margin-bottom: 24px; }
                    .box { border: 1px solid #d7b98a; background: #fffaf0; border-radius: 10px; padding: 14px; margin: 10px 0 18px; white-space: pre-wrap; }
                    .footer { margin-top: 36px; font-size: 0.9rem; color: #5f4a2f; text-align: center; }
                </style>
            </head>
            <body>
                <h1>Respuesta de actividad</h1>
                <div class="meta">
                    <strong>Curso:</strong> Historia y Epistemología de las Ciencias Naturales<br>
                    <strong>Unidad 1:</strong> Un recorrido histórico por las visiones de ciencia<br>
                    <strong>Fecha de exportación:</strong> ${date}
                </div>

                <h2>${activity.title}</h2>
                <h3>${activity.subtitle}</h3>
                ${activity.body}

                <div class="footer">
                    Centro de Innovación en TIC para el apoyo de la Docencia CINTIA<br>
                    Universidad de Córdoba
                </div>
            </body>
            </html>
        `;
    }

    function exportWord(scope) {
        const html = buildActivityHtml(scope);
        const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Respuesta_${scope.toUpperCase()}_HYE_Unidad1.doc`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    function exportPdf(scope) {
        const printWindow = window.open('', '_blank');
        if (!printWindow) {
            alert('Permite las ventanas emergentes para guardar como PDF.');
            return;
        }
        printWindow.document.open();
        printWindow.document.write(buildActivityHtml(scope));
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => printWindow.print(), 350);
    }

    document.querySelectorAll('.export-toggle').forEach(button => {
        button.addEventListener('click', event => {
            event.stopPropagation();
            const menu = button.parentElement?.querySelector('.export-menu');
            document.querySelectorAll('.export-menu').forEach(item => {
                if (item !== menu) item.classList.add('hidden');
            });
            menu?.classList.toggle('hidden');
        });
    });

    document.querySelectorAll('[data-export-format]').forEach(button => {
        button.addEventListener('click', () => {
            const scope = button.dataset.exportScope;
            button.closest('.export-menu')?.classList.add('hidden');
            if (button.dataset.exportFormat === 'word') exportWord(scope);
            if (button.dataset.exportFormat === 'pdf') exportPdf(scope);
        });
    });

    document.addEventListener('click', event => {
        if (!event.target.closest('.export-menu-wrap')) {
            document.querySelectorAll('.export-menu').forEach(menu => menu.classList.add('hidden'));
        }
    });

    const questions = [
        { text: '¿Cuál es la crítica principal de Popper al inductivismo?', options: ['Que exige demasiadas observaciones antes de aceptar cualquier ley', 'Que confía en la intuición del científico más que en los datos', 'Que no existe observación pura y la ciencia debe intentar refutar hipótesis', 'Que solo admite teorías que ya fueron verificadas por toda la comunidad científica'], answer: 2, explicacion: 'Popper sostiene que toda observación está cargada de teoría y que ninguna cantidad de casos confirma una ley; por eso la ciencia avanza proponiendo hipótesis audaces e intentando refutarlas.' },
        { text: 'Un docente presenta el experimento como la forma de «descubrir la verdad» observando sin ideas previas. Desde Popper, ¿qué le objetaría?', options: ['Que los experimentos solo sirven para ilustrar lo que ya está en el libro de texto', 'Que la observación debe repetirse muchas veces antes de aceptar cualquier conclusión', 'Que la ciencia avanza por consenso de la comunidad y no por la observación de cada investigador', 'Que toda observación parte de hipótesis previas y que el experimento las pone a prueba'], answer: 3, explicacion: 'Para Popper no hay observación pura: miramos desde hipótesis y teorías. El experimento no «descubre» la verdad, sino que somete a prueba una hipótesis que podría ser refutada.' },
        { text: 'El descubrimiento del VIH por dos comunidades científicas distintas sirve, en la mirada de Kuhn, para mostrar que:', options: ['El conocimiento se produce en comunidades con marcos, intereses y disputas propias', 'Los descubrimientos importantes siempre los hace un solo investigador aislado', 'La ciencia avanza sin controversias cuando los datos experimentales son claros', 'La prioridad de un descubrimiento la decide siempre el país que financia la investigación'], answer: 0, explicacion: 'El caso del VIH muestra que la ciencia la hacen comunidades que comparten marcos de trabajo y que pueden disputar resultados y reconocimientos; no es obra de individuos aislados ni está libre de controversia.' },
        { text: '¿Qué ocurre cuando se acumulan anomalías dentro de un paradigma?', options: ['Los científicos descartan de inmediato el paradigma vigente', 'Las anomalías se ignoran porque no afectan la ciencia normal', 'Puede surgir una crisis y una revolución científica', 'Se vuelve al paradigma anterior hasta resolver las anomalías'], answer: 2, explicacion: 'Según Kuhn, las anomalías acumuladas que el paradigma no logra explicar generan una crisis, y esta puede abrir paso a una revolución con un paradigma nuevo.' },
        { text: 'En Lakatos, el núcleo firme se protege mediante:', options: ['La comprobación experimental de cada una de sus predicciones', 'El cinturón protector de hipótesis auxiliares', 'La eliminación de las hipótesis que entran en conflicto con él', 'La aceptación unánime de la comunidad científica que lo propuso'], answer: 1, explicacion: 'En un programa de investigación de Lakatos, el núcleo firme no se somete a refutación: las hipótesis auxiliares del cinturón protector absorben las anomalías y se ajustan.' },
        { text: 'Desde el empirismo, los estudios de Darwin sobre la evolución se leen como un caso en que la teoría surge de:', options: ['Una intuición repentina que luego se confirmó con un único experimento decisivo', 'La aplicación de una teoría anterior que ya explicaba el origen de las especies', 'Un consenso previo de los naturalistas de su época sobre la transformación de las especies', 'Observaciones sistemáticas de especies, fósiles y variaciones recogidas durante años'], answer: 3, explicacion: 'El empirismo destaca que Darwin reunió durante años observaciones sistemáticas antes de proponer su teoría. Popper matizaría que esas observaciones también estaban guiadas por preguntas e hipótesis.' },
        { text: 'Un modelo científico es:', options: ['Una representación simplificada y útil', 'Una copia exacta de la realidad tal como la observamos', 'Una descripción completa de todos los detalles del fenómeno', 'Una teoría ya comprobada que no admite cambios'], answer: 0, explicacion: 'Un modelo selecciona y simplifica aspectos de la realidad para explicarla y predecir; no es una copia exacta y puede revisarse.' },
        { text: '¿Por qué la observación del eclipse de 1919 realizada por Eddington es un ejemplo de falsacionismo?', options: ['Porque demostró de manera definitiva y para siempre que la teoría de Einstein era verdadera', 'Porque reemplazó la física de Newton por consenso de la comunidad científica', 'Porque la relatividad predijo algo que podía fallar, no falló y quedó corroborada', 'Porque fue la primera vez que se usó un telescopio para estudiar un eclipse solar'], answer: 2, explicacion: 'La relatividad hizo una predicción arriesgada (la desviación de la luz de las estrellas cerca del Sol) que el eclipse podía refutar. Al no refutarla, la teoría quedó corroborada, no demostrada para siempre.' },
        { text: 'Humanizar la enseñanza de la ciencia implica:', options: ['Presentarla como un conjunto de verdades definitivas', 'Mostrarla como construcción histórica, social y cultural', 'Enfocarla en las fórmulas y los resultados más recientes del campo', 'Separarla de los debates sociales y de sus protagonistas'], answer: 1, explicacion: 'Humanizar la enseñanza de la ciencia es mostrarla como una construcción histórica, social y cultural, hecha por personas, con controversias y errores.' },
        { text: 'Una ruptura epistemológica se evidencia cuando:', options: ['Se agregan datos nuevos a una teoría que sigue igual', 'Se repite una definición con otras palabras más precisas', 'Se confirma una hipótesis con un experimento adicional', 'Un marco explicativo cambia profundamente'], answer: 3, explicacion: 'Bachelard llama ruptura epistemológica al cambio profundo del marco con el que se explica un fenómeno; no es acumular datos ni repetir definiciones.' }
    ];
    let current = 0;
    let answers = Array(questions.length).fill(null);
    const quizTitle = document.getElementById('quiz-title');
    const quizProgress = document.getElementById('quiz-progress');
    const quizText = document.getElementById('quiz-text');
    const quizOptions = document.getElementById('quiz-options');
    const quizPrev = document.getElementById('quiz-prev');
    const quizNext = document.getElementById('quiz-next');
    const quizResults = document.getElementById('quiz-results');
    const quizScore = document.getElementById('quiz-score');
    const quizFeedback = document.getElementById('quiz-feedback');
    const quizReview = document.getElementById('quiz-review');

    function renderQuiz() {
        const q = questions[current];
        quizTitle.textContent = `Pregunta ${current + 1}`;
        quizProgress.textContent = `${current + 1}/${questions.length}`;
        quizText.textContent = q.text;
        quizOptions.innerHTML = '';
        q.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = `quiz-option ${answers[current] === index ? 'selected' : ''}`;
            button.textContent = option;
            button.addEventListener('click', () => {
                answers[current] = index;
                renderQuiz();
            });
            quizOptions.appendChild(button);
        });
        quizPrev.disabled = current === 0;
        quizNext.textContent = current === questions.length - 1 ? 'Finalizar' : 'Siguiente';
    }

    function finishQuiz() {
        const score = questions.reduce((total, q, index) => total + (answers[index] === q.answer ? 1 : 0), 0);
        quizScore.textContent = score;
        quizFeedback.textContent = score >= 8 ? 'Excelente comprensión epistemológica.' : score >= 6 ? 'Buen avance. Revisa los conceptos donde tuviste dudas.' : 'Conviene repasar los ejes conceptuales de la unidad.';
        quizReview.innerHTML = '';
        questions.forEach((q, index) => {
            const ok = answers[index] === q.answer;
            const item = document.createElement('div');
            item.className = `p-4 rounded-xl border ${ok ? 'bg-white border-green-300' : 'bg-red-50 border-red-200'}`;
            item.innerHTML = `<p class="font-bold ${ok ? 'text-green-800' : 'text-red-700'}">${ok ? 'Correcta' : 'Incorrecta'} - Pregunta ${index + 1}</p><p class="mt-1 text-slate-700">${q.text}</p><p class="mt-2 text-sm text-slate-600"><strong>Tu respuesta:</strong> ${answers[index] === null ? 'Sin responder' : q.options[answers[index]]}</p><p class="text-sm text-slate-600"><strong>Respuesta correcta:</strong> ${q.options[q.answer]}</p>${q.explicacion ? `<p class="mt-2 text-sm text-slate-700">${q.explicacion}</p>` : ''}`;
            quizReview.appendChild(item);
        });
        document.getElementById('quiz-box').style.display = 'none';
        quizResults.classList.remove('hidden');
    }

    quizPrev.addEventListener('click', () => {
        if (current > 0) {
            current--;
            renderQuiz();
        }
    });
    quizNext.addEventListener('click', () => {
        if (answers[current] === null) {
            alert('Selecciona una respuesta antes de continuar.');
            return;
        }
        if (current < questions.length - 1) {
            current++;
            renderQuiz();
        } else {
            finishQuiz();
        }
    });
    document.getElementById('quiz-restart').addEventListener('click', () => {
        current = 0;
        answers = Array(questions.length).fill(null);
        document.getElementById('quiz-box').style.display = '';
        quizResults.classList.add('hidden');
        renderQuiz();
    });
    renderQuiz();
});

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
