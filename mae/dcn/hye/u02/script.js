/* Interacciones del OVA dcn-hye-u02. */

(function() {
    const embed = document.getElementById('ova-embed');

    function getValue(id) {
        const element = document.getElementById(id);
        return element ? (element.value || 'Sin diligenciar') : 'Sin diligenciar';
    }

    function getActivityExportData(scope) {
        const data = {
            a1: {
                title: 'Actividad. Cuénteme una Historia...',
                subtitle: 'Ciencia en Colombia',
                body: `<p><strong>Episodio:</strong> ${getValue('a1-episodio')}</p><p><strong>Formato:</strong> ${getValue('a1-formato')}</p><p><strong>Público:</strong> ${getValue('a1-publico')}</p><h3>Momento histórico y personajes</h3><div class="box">${getValue('a1-momento')}</div><h3>Aportes y controversia(s)</h3><div class="box">${getValue('a1-aportes')}</div><h3>Narrativa creativa</h3><div class="box">${getValue('a1-text')}</div><h3>Reflexión final y grupal</h3><div class="box">${getValue('a1-reflexion')}</div>`
            }
        };
        return data[scope];
    }

    function buildActivityHtml(scope) {
        const activity = getActivityExportData(scope);
        const date = new Date().toLocaleString('es-CO');
        return `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Respuestas HYE Unidad 2</title><style>body{font-family:Arial,sans-serif;color:#263728;line-height:1.55;margin:36px}h1{color:#14532d;margin-bottom:4px}h2{color:#14532d;border-bottom:2px solid #b7791f;padding-bottom:6px;margin-top:28px}h3{color:#6b4f2a;margin-bottom:6px}.meta{color:#5f4a2f;font-size:.95rem;margin-bottom:24px}.box{border:1px solid #d7b98a;background:#fffaf0;border-radius:10px;padding:14px;margin:10px 0 18px;white-space:pre-wrap}.footer{margin-top:36px;font-size:.9rem;color:#5f4a2f;text-align:center}</style></head><body><h1>Respuesta de actividad</h1><div class="meta"><strong>Curso:</strong> Historia y Epistemología de las Ciencias Naturales<br><strong>Unidad 2:</strong> Ciencia en Colombia<br><strong>Fecha de exportación:</strong> ${date}</div><h2>${activity.title}</h2><h3>${activity.subtitle}</h3>${activity.body}<div class="footer">Centro de Innovación en TIC para el apoyo de la Docencia CINTIA - Universidad de Córdoba</div></body></html>`;
    }

    function downloadFile(filename, content) {
        const blob = new Blob([content], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    embed.addEventListener('click', function(e) {
        if (e.target.matches('[data-copy]')) {
            const targetId = e.target.dataset.copy;
            const element = document.getElementById(targetId);
            if (element) {
                element.select();
                document.execCommand('copy');
                alert('Texto copiado al portapapeles');
            }
        }

        if (e.target.matches('.export-toggle')) {
            e.stopPropagation();
            const menu = e.target.nextElementSibling;
            menu.classList.toggle('hidden');
        }

        if (e.target.matches('.export-option')) {
            e.stopPropagation();
            const scope = e.target.dataset.exportScope;
            const format = e.target.dataset.exportFormat;
            const html = buildActivityHtml(scope);
            const filename = `Respuesta_HYE_Unidad2.${format}`;
            downloadFile(filename, html);
            e.target.closest('.export-menu').classList.add('hidden');
        }

        if (e.target.matches('.sidebar-link') || e.target.closest('.sidebar-link')) {
            e.preventDefault();
            const link = e.target.matches('.sidebar-link') ? e.target : e.target.closest('.sidebar-link');
            const target = link.dataset.target;

            document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            document.querySelectorAll('.content-pane').forEach(p => p.classList.remove('active'));
            document.getElementById(target).classList.add('active');
        }
    });

    document.getElementById('mobile-nav').addEventListener('change', function() {
        const target = this.value;
        document.querySelectorAll('.content-pane').forEach(p => p.classList.remove('active'));
        document.getElementById(target).classList.add('active');
    });

    const textareas = embed.querySelectorAll('textarea[maxlength]');
    textareas.forEach(textarea => {
        const counter = embed.querySelector(`[data-counter-for="${textarea.id}"]`);
        if (counter) {
            textarea.addEventListener('input', function() {
                counter.textContent = `${this.value.length}/${this.getAttribute('maxlength')}`;
            });
        }
    });

    const saveKey = 'ova_hye_u2_progress';
    const fieldIds = ['a1-episodio', 'a1-formato', 'a1-publico', 'a1-momento', 'a1-aportes', 'a1-text', 'a1-reflexion'];
    const checkboxIds = ['check-episodio', 'check-narrativa', 'check-reflexion'];

    document.getElementById('save-progress').addEventListener('click', function() {
        const progress = {};
        fieldIds.forEach(id => { progress[id] = getValue(id); });
        checkboxIds.forEach(id => {
            const el = document.getElementById(id);
            progress[id] = el ? el.checked : false;
        });
        localStorage.setItem(saveKey, JSON.stringify(progress));
        const status = document.getElementById('save-status');
        if (status) status.textContent = 'Guardado exitoso.';
    });

    document.getElementById('restore-progress').addEventListener('click', function() {
        const saved = localStorage.getItem(saveKey);
        if (saved) {
            const progress = JSON.parse(saved);
            fieldIds.forEach(id => {
                const el = document.getElementById(id);
                if (el && progress[id]) el.value = progress[id];
                if (el) el.dispatchEvent(new Event('input'));
            });
            checkboxIds.forEach(id => {
                const el = document.getElementById(id);
                if (el) el.checked = progress[id] || false;
            });
            const status = document.getElementById('save-status');
            if (status) status.textContent = 'Avance restaurado.';
        }
    });

    document.getElementById('clear-progress').addEventListener('click', function() {
        localStorage.removeItem(saveKey);
        const textareasAll = embed.querySelectorAll('textarea');
        textareasAll.forEach(t => { t.value = ''; t.dispatchEvent(new Event('input')); });
        const inputs = embed.querySelectorAll('input[type="text"]');
        inputs.forEach(i => i.value = '');
        const selects = embed.querySelectorAll('select');
        selects.forEach(s => s.selectedIndex = 0);
        const checkboxes = embed.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(c => c.checked = false);
        const status = document.getElementById('save-status');
        if (status) status.textContent = 'Guardado eliminado.';
    });

    const questions = [
        { text: 'Un docente de química quiere enseñar las propiedades de los metales a partir de la historia del platino en el Chocó. ¿Qué aporta este episodio a su clase?', options: ['Conecta el concepto con el territorio, sus saberes y su papel en la ciencia mundial', 'Reemplaza la explicación de las propiedades por un relato de hechos coloniales', 'Permite omitir la química del metal y centrarse solo en su valor económico en el mercado actual', 'Muestra que el platino fue descubierto y estudiado únicamente por los europeos'], answer: 0, explicacion: 'Enseñar desde un hito local como el platino une el concepto científico con el territorio, los saberes de quienes lo trabajaban y su lugar en la ciencia y el comercio de la época, con fines didácticos.' },
        { text: '¿Qué papel tuvo José Celestino Mutis en la ciencia del Nuevo Reino de Granada?', options: ['Fundó la primera universidad pública del virreinato para enseñar medicina', 'Viajó por el territorio como explorador independiente al servicio de Prusia', 'Dirigió la Real Expedición Botánica, que formó criollos y estudió la flora', 'Encabezó el movimiento de independencia desde los círculos científicos'], answer: 2, explicacion: 'Mutis dirigió la Real Expedición Botánica del Nuevo Reino de Granada (desde 1783), en la que se formaron científicos criollos como Caldas y se estudió de forma sistemática la flora del territorio.' },
        { text: 'El caso del platino en el Nuevo Reino de Granada muestra, sobre todo, cómo:', options: ['La corona española no tenía interés en los recursos americanos', 'Los metales del Nuevo Reino no tuvieron valor para la ciencia europea', 'Las comunidades locales desconocían el uso de los metales', 'El contexto local influye en la aportación científica global'], answer: 3, explicacion: 'El platino del Chocó pasó de ser un metal desechado a un objeto de estudio y comercio en Europa: el contexto local influyó en la aportación científica global.' },
        { text: 'Durante la Ilustración, los "científicos criollos" vincularon la ciencia principalmente con:', options: ['La traducción de obras europeas sin adaptarlas al contexto local', 'Proyectos de nación y autonomía frente a la metrópoli', 'La defensa de la autoridad de la metrópoli en temas científicos', 'El estudio de la naturaleza separado de los asuntos políticos'], answer: 1, explicacion: 'Los científicos criollos de la Ilustración usaron la ciencia para conocer el territorio y la asociaron con proyectos de nación y autonomía.' },
        { text: 'Reconocer los saberes precolombinos sobre metalurgia como conocimiento cuestiona la idea de que:', options: ['Las comunidades indígenas usaban los metales solo con fines decorativos o rituales', 'La metalurgia precolombina tenía técnicas más avanzadas que las europeas', 'Los saberes tradicionales deben enseñarse en lugar de la ciencia escolar', 'La ciencia solo se produce en Europa y llega a América con la conquista'], answer: 3, explicacion: 'Valorar los saberes precolombinos como conocimiento técnico y científico discute la visión de que la ciencia es solo europea y que América la recibió con la conquista.' },
        { text: 'Los saberes precolombinos sobre metalurgia y materiales son un ejemplo de:', options: ['Técnicas importadas de Europa que se adaptaron al territorio americano', 'Prácticas tradicionales que no tienen relación con la ciencia', 'Conocimiento científico que se transformó tras la colonización', 'Saberes que desaparecieron por completo con la colonización'], answer: 2, explicacion: 'Los saberes precolombinos sobre metalurgia y materiales eran conocimiento técnico y científico; con la colonización algunos se mantuvieron y otros cambiaron.' },
        { text: 'La historia social de la ciencia en Colombia (Física y Química) se ha desarrollado ligada a:', options: ['Los intereses de las academias europeas que financiaban los estudios y definían los temas de investigación', 'El reconocimiento del territorio, la explotación de recursos y la formación de instituciones educativas', 'La formación de científicos en el exterior sin vínculo con el territorio ni con las instituciones del país', 'Los conflictos políticos que interrumpieron la investigación local y cerraron las primeras instituciones'], answer: 1, explicacion: 'La historia social de la física y la química en Colombia está ligada al reconocimiento del territorio, la explotación de recursos y la creación de instituciones educativas.' },
        { text: 'Para presentar un episodio de la ciencia en Colombia de forma crítica, y no como una simple anécdota, conviene incluir:', options: ['Una cronología detallada de fechas, nombres y lugares relacionados con el hecho', 'La biografía completa del personaje principal y sus reconocimientos posteriores', 'Los datos curiosos del episodio que puedan despertar el interés del público', 'El contexto y las controversias del momento, además de personajes y aportes'], answer: 3, explicacion: 'Una lectura crítica sitúa el episodio en su momento histórico y muestra sus controversias, no solo quiénes participaron y qué aportaron; por eso la actividad pide considerar esos aspectos.' },
        { text: 'La Expedición Botánica representa un hito porque:', options: ['Institucionalizó el saber científico y lo vinculó con el desarrollo económico y la ilustración criolla', 'Reunió una gran colección de plantas y láminas para enviarla a los jardines y gabinetes científicos de Europa', 'Fue la primera expedición científica organizada por el nuevo Estado después de la independencia', 'Reemplazó los saberes locales sobre plantas por la clasificación de la botánica europea de la época'], answer: 0, explicacion: 'La Expedición Botánica institucionalizó el saber científico en el Nuevo Reino y lo vinculó con el desarrollo económico y con la ilustración criolla.' },
        { text: 'Analizar la ciencia en Colombia con fines didácticos busca, ante todo:', options: ['Memorizar fechas y nombres para reconocer con precisión los hitos de la ciencia en el país', 'Sustituir la ciencia occidental por los saberes de las tradiciones en los planes de estudio', 'Profundizar un campo de conocimiento a partir de hitos históricos con fines de enseñanza', 'Contar anécdotas de científicos colombianos para motivar a los estudiantes en clase'], answer: 2, explicacion: 'Estudiar la ciencia en Colombia con fines didácticos sirve para profundizar un campo de conocimiento a partir de hitos históricos, no para memorizar ni reemplazar contenidos.' }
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
        quizFeedback.textContent = score >= 8 ? 'Excelente comprensión de la ciencia en Colombia.' : score >= 6 ? 'Buen avance. Revisa los conceptos donde tuviste dudas.' : 'Conviene repasar los ejes de la unidad.';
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
})();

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

/* Plantilla del componente "pantallas de 2 elementos" (criterio 3 de CINTIA).
 * Cómo usarlo en un OVA:
 *   1. Copia este archivo completo al final de script.js del OVA.
 *   2. Copia pantallas.css al final de estilos.css del OVA.
 *   3. Debajo, conéctalo a la actividad. Ejemplos de los OVA ya corregidos:
 *        pantallasDeDosEnLista(document.querySelector('#act-proposal .space-y-5'));
 *        pantallasDeDosEnLista(document.querySelector('#act-evp .space-y-5'), { aplanar: '.grid' });
 *        pantallasDeDosPorHijos(document.getElementById('paradigmas-questions'));
 *        pantallasDeDosPorHijos(document.getElementById('caso-questions'), { porPantalla: 1 });
 *        pantallasDeDosPorHijos(document.getElementById('sim-rows'), { finales: false, alCrecer: 'ultima' });
 *   4. Ábrelo en el navegador y recorre las pantallas: máximo 2 elementos en cada una.
 */

/* ===== Pantallas de 2 elementos =====
 * Criterio 3 de la lista de verificación técnica y pedagógica de CINTIA:
 * las actividades largas se muestran en pantallas consecutivas, con máximo
 * 2 elementos por vista. Los campos ocultos siguen en la página: guardar,
 * exportar y generar el prompt leen todas las respuestas.
 *
 * pantallasDeDos({
 *   grupos:    [elementos o arreglos de elementos],  // cada uno es un "elemento"
 *   finales:   [elementos],   // botones finales: se ven solo en la última pantalla
 *   navDespuesDe: elemento,   // dónde va la barra Anterior / Siguiente (opcional)
 *   paso, siguiente, anterior // si la actividad ya tiene pasos: se usan sus botones
 *   cambiarTexto: false       // no tocar el texto del botón Siguiente (si lleva ícono)
 * })
 * Forma corta: pantallasDeDosEnLista(lista, opciones) toma como elementos los hijos de
 * la lista que tienen un campo, y deja para la última pantalla lo que va después de ella.
 * pantallasDeDosPorHijos(lista, opciones) toma cada hijo de la lista como un elemento
 * (preguntas con botones de opción, objetivos con casillas, filas que se agregan).
 *
 * Qué es un elemento (equipo pedagógico, 26 de noviembre de 2026): cada contenedor horizontal
 * completo, con su enunciado y sus opciones. Se divide la actividad compleja que obliga a
 * hacer scroll; si casi toda cabe en una pantalla, puede quedar en una sola.
 */
function pantallasDeDos(cfg) {
  var POR = cfg.porPantalla || 2;
  var grupos = cfg.grupos.filter(Boolean).map(function (g) { return [].concat(g).filter(Boolean); }).filter(function (g) { return g.length; });
  var finales = (cfg.finales || []).filter(Boolean);
  var paginas = Math.ceil(grupos.length / POR);
  if (paginas <= 1) {
    // Cabe en una pantalla: todo a la vista (por si antes había pantallas y se quitaron elementos).
    grupos.forEach(function (g) { g.forEach(function (el) { el.style.display = ''; }); });
    finales.forEach(function (f) { f.style.display = ''; });
    return null;
  }
  var actual = 0, btnAnt = null, btnSig = null, textoBase = null;

  var aviso = document.createElement('p');
  aviso.className = 'pantallas-aviso';
  aviso.setAttribute('aria-live', 'polite');

  function boton(texto, clase) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = clase; b.textContent = texto;
    return b;
  }
  // cfg.visible: función propia cuando los pasos se muestran con otra clase (por ejemplo, .active).
  function visible() { return cfg.visible ? cfg.visible() : (!cfg.paso || !cfg.paso.classList.contains('hidden')); }

  if (!cfg.siguiente) {
    var nav = document.createElement('div');
    nav.className = 'pantallas-nav';
    btnAnt = boton('← Anterior', 'btn-soft');
    btnSig = boton('Siguiente →', 'btn-main');
    nav.append(btnAnt, aviso, btnSig);
    cfg.aviso = null;
    var ultimo = grupos[grupos.length - 1];
    (cfg.navDespuesDe || ultimo[ultimo.length - 1]).after(nav);
    btnAnt.addEventListener('click', function () { ir(actual - 1, true); });
    btnSig.addEventListener('click', function () { ir(actual + 1, true); });
    cfg.nav = nav;
  } else {
    grupos[0][0].before(aviso);
    cfg.aviso = aviso;
    cfg.siguiente.addEventListener('click', function (e) {
      if (!visible()) return;
      if (actual < paginas - 1) { e.stopImmediatePropagation(); e.preventDefault(); ir(actual + 1, true); }
      else pantallasDeDos.direccion = 1;
    }, true);
    if (cfg.anterior) cfg.anterior.addEventListener('click', function (e) {
      if (!visible()) return;
      if (actual > 0) { e.stopImmediatePropagation(); e.preventDefault(); ir(actual - 1, true); }
      else pantallasDeDos.direccion = -1;
    }, true);
    var estaba = visible();
    new MutationObserver(function () {
      var ahora = visible();
      if (ahora && !estaba) {
        textoBase = cfg.siguiente.textContent;
        ir(pantallasDeDos.direccion === -1 ? paginas - 1 : 0, false);
        pantallasDeDos.direccion = 1;
      }
      estaba = ahora;
    }).observe(cfg.paso, { attributes: true, attributeFilter: ['class'] });
  }

  function ir(n, enfocar) {
    actual = Math.max(0, Math.min(paginas - 1, n));
    grupos.forEach(function (g, i) {
      var ver = Math.floor(i / POR) === actual;
      g.forEach(function (el) { el.style.display = ver ? '' : 'none'; });
    });
    finales.forEach(function (f) { f.style.display = actual === paginas - 1 ? '' : 'none'; });
    aviso.textContent = 'Pantalla ' + (actual + 1) + ' de ' + paginas;
    if (btnAnt) {
      btnAnt.disabled = actual === 0;
      btnSig.disabled = actual === paginas - 1;
      btnSig.style.visibility = actual === paginas - 1 ? 'hidden' : '';
    }
    if (cfg.siguiente && cfg.cambiarTexto !== false && visible()) {
      if (textoBase === null) textoBase = cfg.siguiente.textContent;
      cfg.siguiente.textContent = actual < paginas - 1 ? 'Siguiente' : textoBase;
    }
    if (cfg.anterior && actual > 0 && visible()) cfg.anterior.disabled = false;
    // Si el paso deshabilita Siguiente (por ejemplo, en el último paso), se habilita mientras queden pantallas.
    if (cfg.siguiente && visible()) {
      if (actual < paginas - 1) cfg.siguiente.disabled = false;
      else if (cfg.ultimoPaso) cfg.siguiente.disabled = true;
    }
    if (enfocar) {
      var g = grupos[actual * POR][0];
      var campo = g.querySelector('textarea, select, input') || g.querySelector('button') || g;
      if (campo === g && !g.hasAttribute('tabindex')) g.setAttribute('tabindex', '-1');
      campo.focus({ preventScroll: true });
      g.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
  ir(0, false);
  return { ir: ir, paginas: paginas };
}

/* Igual, pero se vuelve a armar si el script redibuja el formulario (por ejemplo, al limpiar)
 * o si agrega o quita elementos. Con cfg.alCrecer = 'ultima', al agregar un elemento se pasa
 * a la pantalla donde quedó (por ejemplo, "Agregar problema" lleva a la pantalla nueva). */
function pantallasDeDosAlRedibujar(contenedor, armar) {
  var actual = null, armando = false, antes = 0, control = { api: null };
  function rearmar() {
    if (armando) return;
    armando = true;
    if (actual && actual.nav) actual.nav.remove();
    if (actual && actual.aviso) actual.aviso.remove();
    var cfg = armar();
    var api = pantallasDeDos(cfg);
    if (api && cfg.alCrecer === 'ultima' && antes && cfg.grupos.length > antes) api.ir(api.paginas - 1, true);
    antes = cfg.grupos.length;
    actual = cfg; control.api = api;
    armando = false;
  }
  rearmar();
  var propio = function (n) { return n.nodeType === 1 && (n.classList.contains('pantallas-nav') || n.classList.contains('pantallas-aviso')); };
  new MutationObserver(function (m) {
    if (m.some(function (r) {
      return [].some.call(r.addedNodes, function (n) { return n.nodeType === 1 && !propio(n); })
        || [].some.call(r.removedNodes, function (n) { return n.nodeType === 1 && !propio(n); });
    })) rearmar();
  }).observe(contenedor, { childList: true });
  return control;
}
/* Elementos = cada hijo de la lista (una pregunta, un objetivo, un rol...), aunque sus campos
 * sean casillas o botones de opción. Lo que va después de la lista (resumen, Verificar,
 * Reiniciar) se ve en la última pantalla. Reiniciar o Limpiar vuelven a la pantalla 1.
 * opciones.porPantalla: 1 en un caso de estudio (el caso queda arriba, una pregunta por pantalla).
 * opciones.finales: false para dejar a la vista lo que va después de la lista.
 * opciones.alCrecer: 'ultima' para ir a la pantalla nueva cuando se agrega un elemento. */
function pantallasDeDosPorHijos(lista, opciones) {
  if (!lista) return null;
  opciones = opciones || {};
  var despues = [];
  for (var h = lista.nextElementSibling; h; h = h.nextElementSibling)
    if (!h.classList.contains('pantallas-nav') && !h.classList.contains('pantallas-aviso')) despues.push(h);
  var control = pantallasDeDosAlRedibujar(lista, function () {
    var grupos = [].filter.call(lista.children, function (c) {
      return !c.classList.contains('pantallas-nav') && !c.classList.contains('pantallas-aviso');
    });
    var cfg = { grupos: grupos, finales: opciones.finales === false ? [] : despues, navDespuesDe: lista };
    for (var k in opciones) if (k !== 'finales') cfg[k] = opciones[k];
    return cfg;
  });
  despues.forEach(function (d) {
    [].forEach.call(d.querySelectorAll('button'), function (b) {
      if (/reiniciar|limpiar/i.test(b.textContent)) b.addEventListener('click', function () {
        setTimeout(function () { if (control.api) control.api.ir(0, false); });
      });
    });
  });
  return control;
}

/* Elementos = hijos de la lista que tienen un campo (un título suelto va con el elemento que sigue).
 * opciones.aplanar: selector de un hijo cuyos propios hijos son elementos (por ejemplo, una grilla). */
function pantallasEnLista(lista, opciones) {
  opciones = opciones || {};
  var CAMPO = 'textarea, select, input[type=text], input[type=number], input:not([type])';
  var hijos = [];
  [].forEach.call(lista.children, function (c) {
    if (c.classList.contains('pantallas-aviso') || c.classList.contains('pantallas-nav')) return;
    if (opciones.aplanar && c.matches(opciones.aplanar)) [].push.apply(hijos, c.children); else hijos.push(c);
  });
  var grupos = [], suelto = [];
  hijos.forEach(function (c) {
    suelto.push(c);
    if (c.matches(CAMPO) || c.querySelector(CAMPO)) { grupos.push(suelto); suelto = []; }
  });
  if (suelto.length && grupos.length) grupos[grupos.length - 1] = grupos[grupos.length - 1].concat(suelto);
  var finales = [], despues = [];
  for (var h = lista.nextElementSibling; h; h = h.nextElementSibling)
    if (!h.classList.contains('pantallas-nav') && !h.classList.contains('pantallas-aviso')) despues.push(h);
  // En una actividad por pasos, lo que va después de la lista (por ejemplo, un prompt) es su propia pantalla.
  if (opciones.paso) {
    if (despues.some(function (d) { return d.matches(CAMPO) || d.querySelector(CAMPO); })) grupos.push(despues);
  } else finales = despues;
  var cfg = { grupos: grupos, finales: finales, navDespuesDe: lista };
  for (var k in opciones) if (k !== 'aplanar') cfg[k] = opciones[k];
  return cfg;
}
function pantallasDeDosEnLista(lista, opciones) {
  return lista ? pantallasDeDos(pantallasEnLista(lista, opciones)) : null;
}
/* ===== fin de pantallas de 2 elementos ===== */
/* ===== Criterio 3 en las actividades de Historia y Epistemología =====
 * En cada panel de campos, cada campo con su etiqueta es un elemento (la fila de dos
 * campos cuenta como uno) y la barra de guardar/exportar va con el campo que la precede:
 * máximo 2 por pantalla. Limpiar (en Seguimiento) vuelve a la primera pantalla. */
(function () {
  var CAMPO = 'textarea, select, input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"])';
  var apis = [];
  document.querySelectorAll('#actividad .field-panel').forEach(function (panel) {
    var grupos = [], actual = null, etiquetas = [];
    [].forEach.call(panel.children, function (c) {
      if (c.classList.contains('pantallas-aviso') || c.classList.contains('pantallas-nav')) return;
      if (c.matches('label')) { etiquetas.push(c); return; }
      if (c.matches(CAMPO) || c.querySelector(CAMPO)) {
        actual = etiquetas.concat([c]); etiquetas = []; grupos.push(actual); return;
      }
      if (actual) actual.push(c);
    });
    var api = pantallasDeDos({ grupos: grupos });
    if (api) apis.push(api);
  });
  var limpiar = document.getElementById('clear-progress');
  if (limpiar) limpiar.addEventListener('click', function () {
    setTimeout(function () { apis.forEach(function (a) { a.ir(0, false); }); });
  });
})();
/* ===== fin del criterio 3 en las actividades ===== */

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
