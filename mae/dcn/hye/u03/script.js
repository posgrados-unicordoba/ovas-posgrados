/* Interacciones del OVA dcn-hye-u03. */

(function() {
    const embed = document.getElementById('ova-embed');

    function getValue(id) {
        const element = document.getElementById(id);
        return element ? (element.value || 'Sin diligenciar') : 'Sin diligenciar';
    }

    const reconstructionQuestions = [
        ['1. Condiciones sociales, económicas, culturales y políticas', 'a1-p1'],
        ['2. Origen y construcción del conocimiento científico', 'a1-p2'],
        ['3. Hechos que le antecedieron y precedieron', 'a1-p3'],
        ['4. Teorías, leyes y conceptos que abarca', 'a1-p4'],
        ['5. Desarrollo, experimentos y formas de producción', 'a1-p5'],
        ['6. Científicos involucrados', 'a1-p6'],
        ['7. Lenguaje de las ciencias empleado o creado', 'a1-p7'],
        ['8. Campos en que aportaron', 'a1-p8'],
        ['9. Obstáculos y dificultades superados', 'a1-p9'],
        ['10. Instrumentos desarrollados o creados', 'a1-p10'],
        ['11. Otros fundamentos considerados', 'a1-p11'],
        ['12. Aportes y reflexiones como profesor', 'a1-p12']
    ];

    function getActivityExportData(scope) {
        const data = {
            a1: {
                title: 'Actividad. Que no te cuenten la historia, reconstrúyela',
                subtitle: 'Reconstrucción histórica',
                body: `<p><strong>Concepto o descubrimiento:</strong> ${getValue('a1-concepto')}</p><p><strong>Periodo histórico clave:</strong> ${getValue('a1-periodo')}</p>` +
                    reconstructionQuestions.map(([label, id]) => `<h3>${label}</h3><div class="box">${getValue(id)}</div>`).join('') +
                    `<h3>Cuéntalo con 10 imágenes</h3><div class="box">${getValue('a1-imagenes')}</div>`
            },
            cartilla: {
                title: 'Actividad. Que no te cuenten la historia, reconstrúyela',
                subtitle: 'Cartilla Digital con Inteligencia Artificial',
                body: `<p><strong>Tema de la cartilla:</strong> ${getValue('cart-tema')}</p><p><strong>Nivel educativo:</strong> ${getValue('cart-nivel')}</p>` +
                    `<h3>Estructura de la cartilla</h3><div class="box">${getValue('cart-estructura')}</div>` +
                    `<h3>Uso de Inteligencia Artificial</h3><div class="box">${getValue('cart-ia')}</div>` +
                    `<h3>Enlace a la cartilla digital terminada</h3><div class="box">${getValue('cart-enlace')}</div>` +
                    `<h3>¿Qué aportes y reflexiones generó este análisis en su rol como profesor?</h3><div class="box">${getValue('cart-reflexion1')}</div>` +
                    `<h3>¿Cómo incidió esta reconstrucción en sus formas de pensar, sentir y actuar?</h3><div class="box">${getValue('cart-reflexion2')}</div>`
            },
            foro: {
                title: 'Foro',
                subtitle: 'Reflexión sobre reconstruir y analizar',
                body: `<div class="box">${getValue('foro-text')}</div>`
            }
        };
        return data[scope];
    }

    function buildActivityHtml(scope) {
        const activity = getActivityExportData(scope);
        const date = new Date().toLocaleString('es-CO');
        return `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Respuestas HYE Unidad 3</title><style>body{font-family:Arial,sans-serif;color:#263728;line-height:1.55;margin:36px}h1{color:#14532d;margin-bottom:4px}h2{color:#14532d;border-bottom:2px solid #b7791f;padding-bottom:6px;margin-top:28px}h3{color:#6b4f2a;margin-bottom:6px}.meta{color:#5f4a2f;font-size:.95rem;margin-bottom:24px}.box{border:1px solid #d7b98a;background:#fffaf0;border-radius:10px;padding:14px;margin:10px 0 18px;white-space:pre-wrap}.footer{margin-top:36px;font-size:.9rem;color:#5f4a2f;text-align:center}</style></head><body><h1>Respuesta de actividad</h1><div class="meta"><strong>Curso:</strong> Historia y Epistemología de las Ciencias Naturales<br><strong>Unidad 3:</strong> Reconstrucciones Históricas<br><strong>Fecha de exportación:</strong> ${date}</div><h2>${activity.title}</h2><h3>${activity.subtitle}</h3>${activity.body}<div class="footer">Centro de Innovación en TIC para el apoyo de la Docencia CINTIA - Universidad de Córdoba</div></body></html>`;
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
            const filename = `Respuesta_HYE_Unidad3.${format}`;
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

        if (e.target.matches('.activity-subnav-btn')) {
            const section = e.target.dataset.activitySection;
            document.querySelectorAll('.activity-subnav-btn').forEach(b => {
                b.classList.remove('btn-main');
                b.classList.add('btn-soft');
            });
            e.target.classList.remove('btn-soft');
            e.target.classList.add('btn-main');

            document.querySelectorAll('.activity-section').forEach(s => s.classList.add('hidden'));
            document.getElementById(section).classList.remove('hidden');
        }

        if (e.target.matches('.step-subnav-btn')) {
            const step = e.target.dataset.stepSection;
            const group = e.target.closest('.activity-ledger') || document;
            group.querySelectorAll('.step-subnav-btn').forEach(b => {
                b.classList.remove('btn-main');
                b.classList.add('btn-soft');
            });
            e.target.classList.remove('btn-soft');
            e.target.classList.add('btn-main');

            group.querySelectorAll('.step-section').forEach(s => s.classList.add('hidden'));
            document.getElementById(step).classList.remove('hidden');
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

    const saveKey = 'ova_hye_u3_progress';
    const fieldIds = ['a1-concepto', 'a1-periodo', 'a1-p1', 'a1-p2', 'a1-p3', 'a1-p4', 'a1-p5', 'a1-p6', 'a1-p7', 'a1-p8', 'a1-p9', 'a1-p10', 'a1-p11', 'a1-p12', 'a1-imagenes', 'cart-tema', 'cart-nivel', 'cart-estructura', 'cart-ia', 'cart-enlace', 'cart-reflexion1', 'cart-reflexion2', 'foro-text'];
    const checkboxIds = ['check-reconstruccion', 'check-imagenes', 'check-cartilla', 'check-foro'];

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
        { text: '¿Desde qué enfoque busca esta unidad reconstruir hechos científicos?', options: ['La biografía de los científicos más reconocidos del campo', 'La cronología de fechas y descubrimientos importantes', 'La comparación entre la ciencia de distintos países', 'La Naturaleza de la Ciencia (NOS) con fines didácticos'], answer: 3, explicacion: 'La unidad reconstruye hechos científicos desde la Naturaleza de la Ciencia (NOS), es decir, mirando cómo se produce el conocimiento, con fines didácticos.' },
        { text: 'Un libro de texto presenta la teoría celular como el hallazgo de una persona que miró por un microscopio. ¿Qué haría una reconstrucción histórica desde la NOS?', options: ['Mostraría antecedentes, instrumentos, controversias y la comunidad que la construyó', 'Confirmaría el relato y agregaría la fecha exacta del hallazgo y el nombre del microscopio usado', 'Reemplazaría la historia por una explicación actual de la célula y sus funciones', 'Eliminaría los errores de los científicos para no confundir a los estudiantes'], answer: 0, explicacion: 'Reconstruir desde la NOS es mostrar que un concepto se construyó con antecedentes, instrumentos, debates y muchas personas, en lugar del relato del genio aislado que descubre de golpe.' },
        { text: 'Desde una mirada historiográfica, el origen de una teoría o modelo científico:', options: ['Surge de la genialidad individual de un científico que trabaja aislado', 'Depende de un descubrimiento accidental sin antecedentes en su época', 'Responde a condiciones sociales, económicas, culturales y políticas', 'Se explica solo por los experimentos que la confirmaron en el laboratorio'], answer: 2, explicacion: 'El Expediente A muestra que las teorías y modelos se originan en condiciones sociales, económicas, culturales y políticas de su época.' },
        { text: 'En una reconstrucción histórica, el desarrollo de un concepto científico aparece ligado a:', options: ['Las ideas que un científico propuso sin necesidad de comprobarlas ni someterlas a prueba', 'Los instrumentos y experimentos que permitieron producir y validar ese conocimiento', 'Las decisiones políticas que financiaron la investigación de la época', 'Las opiniones de la comunidad que aceptó o rechazó la teoría en su momento histórico'], answer: 1, explicacion: 'El Expediente C relaciona el desarrollo de un concepto con los instrumentos y experimentos que permitieron producirlo y validarlo.' },
        { text: 'El lenguaje que un campo científico emplea o crea es evidencia de:', options: ['Una costumbre de escribir en latín los textos científicos', 'Una forma de hacer el conocimiento inaccesible al público', 'Un cambio de nombres sin efecto en las ideas científicas', 'La apropiación conceptual del conocimiento'], answer: 3, explicacion: 'Crear o adoptar un lenguaje propio muestra que la comunidad se apropió de los conceptos; las palabras nuevas acompañan ideas nuevas.' },
        { text: 'Estudiar cómo se consolida una teoría científica implica preguntarse, sobre todo:', options: ['Cómo evolucionan las teorías o modelos científicos y qué factores influyen en su consolidación', 'Qué científicos recibieron reconocimiento por sus descubrimientos y qué premios o cargos obtuvieron', 'Cuánto tiempo tardó cada teoría en ser aceptada por la comunidad y cuántos la defendieron', 'Qué países lideraron la producción científica en cada época y cómo financiaron la investigación'], answer: 0, explicacion: 'La pregunta central indaga cómo evolucionan las teorías o modelos científicos y qué factores sociales, culturales, políticos y económicos influyen en su consolidación.' },
        { text: '¿Qué riesgo hay que evitar al reconstruir un hecho científico del pasado?', options: ['Usar fuentes de la época, porque pueden contener ideas que hoy se consideran erróneas', 'Incluir el contexto social y político, porque desvía la atención del concepto científico', 'Juzgarlo con los conceptos de hoy, como si sus protagonistas debieran saber lo actual', 'Mencionar las teorías abandonadas, porque transmiten una imagen negativa de la ciencia'], answer: 2, explicacion: 'El anacronismo, juzgar el pasado con lo que sabemos hoy, impide entender por qué las ideas tenían sentido en su momento. La rúbrica valora las relaciones de tiempo y espacio diacrónicas, no anacrónicas.' },
        { text: 'Vincular la Naturaleza de la Ciencia (NOS) como argumento de discusión busca, sobre todo:', options: ['Mostrar que la ciencia llega a verdades definitivas e indiscutibles', 'Valorar el conocimiento científico, sus alcances y limitaciones', 'Reemplazar los contenidos científicos por debates filosóficos', 'Resaltar los errores de los científicos para restarles autoridad'], answer: 1, explicacion: 'Usar la NOS como argumento de discusión busca valorar el conocimiento científico reconociendo tanto sus alcances como sus limitaciones.' },
        { text: '¿Por qué incluir la historia de las ciencias en la enseñanza puede contribuir al cambio social y cultural?', options: ['Porque permite que los estudiantes memoricen los nombres y las fechas de los grandes científicos', 'Porque sustituye los contenidos científicos por debates sobre política y sociedad', 'Porque demuestra que la ciencia occidental es superior a otros tipos de saber', 'Porque muestra la ciencia como obra humana situada y ayuda a valorarla con sus límites'], answer: 3, explicacion: 'La unidad plantea la historia de las ciencias como un operador de cambio: al mostrar la ciencia como construcción humana y situada, los estudiantes la valoran con sus alcances y sus limitaciones.' },
        { text: '"Problematizar la ciencia" en esta unidad significa analizarla desde:', options: ['Las anomalías que se presentan en las teorías o modelos científicos', 'Los aciertos que confirmaron cada teoría sin necesidad de revisarla después', 'Las opiniones personales de quienes enseñan las teorías científicas', 'Los resultados finales, sin tener en cuenta cómo se obtuvieron'], answer: 0, explicacion: 'Problematizar la ciencia es analizarla desde las anomalías que van apareciendo en las teorías y modelos, porque ahí se ven sus límites y sus cambios.' }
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
        quizFeedback.textContent = score >= 8 ? 'Excelente comprensión de la reconstrucción histórica.' : score >= 6 ? 'Buen avance. Revisa los conceptos donde tuviste dudas.' : 'Conviene repasar los ejes de la unidad.';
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
