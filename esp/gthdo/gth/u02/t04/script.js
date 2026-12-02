/* Interacciones del OVA gthdo-gth-u02-t04. */

    document.addEventListener('DOMContentLoaded', () => {
        const sidebarLinks = document.querySelectorAll('.sidebar-link');
        const contentPanes = document.querySelectorAll('.content-pane');
        const mobileNav = document.getElementById('mobile-nav');

        function switchPane(targetId) {
            contentPanes.forEach(pane => pane.classList.remove('active'));
            const pane = document.getElementById(targetId);
            if (pane) pane.classList.add('active');
            sidebarLinks.forEach(link => link.classList.toggle('active', link.dataset.target === targetId));
            if (mobileNav && mobileNav.value !== targetId) mobileNav.value = targetId;
            const embed = document.getElementById('ova-embed');
            if (embed) embed.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        sidebarLinks.forEach(link => link.addEventListener('click', event => {
            event.preventDefault();
            switchPane(link.dataset.target);
        }));
        if (mobileNav) mobileNav.addEventListener('change', () => switchPane(mobileNav.value));

        // Accordion
        document.querySelectorAll('.accordion-btn').forEach(btn => {
            btn.setAttribute('aria-expanded', 'false');
            btn.addEventListener('click', () => {
                const content = btn.nextElementSibling;
                const icon = btn.querySelector('.fa-chevron-down');
                const opening = content.classList.contains('hidden');
                content.classList.toggle('hidden');
                if (icon) icon.classList.toggle('rotate-180');
                btn.setAttribute('aria-expanded', opening ? 'true' : 'false');
            });
        });

        // Flip cards: toque en celular / teclado
        document.querySelectorAll('.flip-card').forEach(card => {
            card.addEventListener('click', () => card.classList.toggle('flipped'));
            card.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.classList.toggle('flipped'); }
            });
        });

        // ===================== CONTENIDO POR PASOS =====================
        const cSteps = Array.from(document.querySelectorAll('#contenido .content-step'));
        const cDots = Array.from(document.querySelectorAll('#contenido .cstep-dot'));
        const cPrev = document.getElementById('cstepPrev');
        const cNext = document.getElementById('cstepNext');
        let cIdx = 0;
        function goContentStep(i, scroll) {
            cIdx = Math.max(0, Math.min(cSteps.length - 1, i));
            cSteps.forEach((s, k) => s.classList.toggle('active', k === cIdx));
            cDots.forEach((d, k) => {
                d.classList.toggle('current', k === cIdx);
                d.classList.toggle('done', k < cIdx);
                d.setAttribute('aria-current', k === cIdx ? 'step' : 'false');
            });
            document.getElementById('cstepLabel').textContent = `Paso ${cIdx + 1} de ${cSteps.length} · ${cSteps[cIdx].dataset.title}`;
            cPrev.disabled = cIdx === 0;
            const last = cIdx === cSteps.length - 1;
            cNext.classList.toggle('hidden', last);
            document.getElementById('cstepEnd').classList.toggle('hidden', !last);
            if (scroll) document.querySelector('#contenido .cstep-nav').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        if (cSteps.length) {
            cPrev.addEventListener('click', () => goContentStep(cIdx - 1, true));
            cNext.addEventListener('click', () => goContentStep(cIdx + 1, true));
            cDots.forEach(d => d.addEventListener('click', () => goContentStep(Number(d.dataset.go), true)));
            goContentStep(0, false);
        }

        // ===================== AUTOEVALUACIÓN =====================
        const quizQuestions = [
            {
                question: "La norma ISO 30414 se presenta en este tema como:",
                options: [
                    { value: "a", text: "El primer estándar mundial para reportes de capital humano", feedback: "Correcto. Permite que la gestión de personas sea auditable y comparable entre organizaciones globales." },
                    { value: "b", text: "Un marco exclusivo para reportes ambientales", feedback: "Incorrecto. El marco de reportes de sostenibilidad social del tema es el GRI; la ISO 30414 se centra en el capital humano." },
                    { value: "c", text: "Una guía solo para empresas pequeñas", feedback: "Incorrecto. Se plantea como estándar comparable entre organizaciones globales." },
                    { value: "d", text: "Un método para calcular nóminas", feedback: "Incorrecto. Organiza métricas de capital humano; no es un método de nómina." }
                ],
                correct: "a"
            },
            {
                question: "La diferencia entre un KPI y un KVI es que:",
                options: [
                    { value: "a", text: "El KPI mide qué pasó y el KVI mide cómo el capital humano impacta los objetivos estratégicos a largo plazo", feedback: "Correcto. Los KVI conectan el capital humano con resultados estratégicos, como vincular el compromiso con el Net Promoter Score." },
                    { value: "b", text: "El KVI mide únicamente costos", feedback: "Incorrecto. El KVI mide impacto en objetivos estratégicos, no solo costos." },
                    { value: "c", text: "El KPI se usa solo en el área financiera", feedback: "Incorrecto. Los KPI son métricas operativas que se aplican en todas las áreas." },
                    { value: "d", text: "No hay diferencia: son sinónimos", feedback: "Incorrecto. El contenido los distingue explícitamente." }
                ],
                correct: "a"
            },
            {
                question: "En la ISO 30414, un especialista no solo mide la \"rotación\", sino:",
                options: [
                    { value: "a", text: "La tasa de rotación voluntaria en puestos críticos", feedback: "Correcto. Esa precisión da a la junta una visión de la resiliencia y la continuidad operativa." },
                    { value: "b", text: "El número total de empleados contratados", feedback: "Incorrecto. No distingue qué rotación afecta la continuidad del negocio." },
                    { value: "c", text: "El promedio de edad de la plantilla", feedback: "Incorrecto. No es el ejemplo de precisión que plantea el contenido." },
                    { value: "d", text: "La cantidad de reuniones de la junta", feedback: "Incorrecto. No es un indicador de capital humano." }
                ],
                correct: "a"
            },
            {
                question: "Según el contenido, ¿cuál de estos es un indicador clave de sostenibilidad social bajo el marco GRI?",
                options: [
                    { value: "a", text: "La equidad salarial (Equal Pay for Equal Work)", feedback: "Correcto. Junto con las horas de formación y el impacto en la comunidad local, es uno de los indicadores clave del contenido." },
                    { value: "b", text: "El color del logo institucional", feedback: "Incorrecto. No es un indicador de sostenibilidad social." },
                    { value: "c", text: "El precio de la acción de la empresa", feedback: "Incorrecto. Es una medida financiera, no un indicador social del GRI." },
                    { value: "d", text: "El número de dispositivos por colaborador", feedback: "Incorrecto. No es un indicador social del GRI mencionado en el contenido." }
                ],
                correct: "a"
            },
            {
                question: "Ser custodio de los datos ESG es fundamental para el gerente de talento humano porque permite:",
                options: [
                    { value: "a", text: "Cumplir las normativas de debida diligencia en derechos humanos y trabajo justo, acceder a financiamientos sostenibles y fortalecer la Marca Empleadora", feedback: "Correcto. Es la razón que plantea el contenido." },
                    { value: "b", text: "Eliminar la necesidad de reportes de sostenibilidad", feedback: "Incorrecto. Los reportes son justamente el objeto de ese cuidado." },
                    { value: "c", text: "Reemplazar los indicadores de la ISO 30414", feedback: "Incorrecto. Los dos marcos se complementan." },
                    { value: "d", text: "Reducir el compromiso de los colaboradores", feedback: "Incorrecto. El objetivo es lo contrario: coherencia ética que fortalece la marca empleadora." }
                ],
                correct: "a"
            }
        ];

        let currentQuestion = 0;
        let userAnswers = {};
        const quizBox = document.getElementById('quiz-box');
        const quizResults = document.getElementById('quiz-results');
        const quizTitle = document.getElementById('quiz-title');
        const quizProgress = document.getElementById('quiz-progress');
        const quizText = document.getElementById('quiz-text');
        const quizOptions = document.getElementById('quiz-options');
        const quizPrev = document.getElementById('quiz-prev');
        const quizNext = document.getElementById('quiz-next');
        const quizScore = document.getElementById('quiz-score');
        const quizFeedback = document.getElementById('quiz-feedback');
        const quizReview = document.getElementById('quiz-review');
        const quizRestart = document.getElementById('quiz-restart');
        const quizMessage = document.getElementById('quiz-message');

        function renderQuestion() {
            const q = quizQuestions[currentQuestion];
            quizTitle.textContent = `Pregunta ${currentQuestion + 1}`;
            quizProgress.textContent = `${currentQuestion + 1}/${quizQuestions.length}`;
            quizText.textContent = q.question;
            if (quizMessage) quizMessage.textContent = '';
            quizOptions.innerHTML = '';
            quizOptions.setAttribute('role', 'radiogroup');
            q.options.forEach(opt => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'quiz-option';
                btn.setAttribute('role', 'radio');
                btn.setAttribute('aria-checked', userAnswers[currentQuestion] === opt.value ? 'true' : 'false');
                btn.textContent = `${opt.value}) ${opt.text}`;
                if (userAnswers[currentQuestion] === opt.value) btn.classList.add('selected');
                btn.addEventListener('click', () => {
                    userAnswers[currentQuestion] = opt.value;
                    if (quizMessage) quizMessage.textContent = '';
                    quizOptions.querySelectorAll('.quiz-option').forEach(b => { b.classList.remove('selected'); b.setAttribute('aria-checked', 'false'); });
                    btn.classList.add('selected');
                    btn.setAttribute('aria-checked', 'true');
                });
                quizOptions.appendChild(btn);
            });
            quizPrev.disabled = currentQuestion === 0;
            quizNext.textContent = currentQuestion === quizQuestions.length - 1 ? 'Finalizar' : 'Siguiente';
        }

        quizPrev.addEventListener('click', () => {
            if (currentQuestion > 0) { currentQuestion--; renderQuestion(); }
        });
        quizNext.addEventListener('click', () => {
            if (!userAnswers[currentQuestion]) {
                if (quizMessage) quizMessage.textContent = 'Por favor selecciona una respuesta antes de continuar.';
                return;
            }
            if (currentQuestion < quizQuestions.length - 1) { currentQuestion++; renderQuestion(); }
            else showQuizResults();
        });

        function showQuizResults() {
            let score = 0;
            let reviewHTML = '';
            quizQuestions.forEach((q, i) => {
                const userAnswer = userAnswers[i];
                const isCorrect = userAnswer === q.correct;
                if (isCorrect) score++;
                const userOption = q.options.find(opt => opt.value === userAnswer);
                reviewHTML += `
                    <div class="p-4 rounded-lg" style="background: ${isCorrect ? 'var(--surface-soft)' : 'var(--surface)'}; border: 1px solid ${isCorrect ? 'var(--accent)' : 'var(--line)'};">
                        <p class="font-bold" style="color: var(--heading);">Pregunta ${i + 1}</p>
                        <p class="mt-2 text-sm" style="color: var(--text);">${q.question}</p>
                        <p class="mt-2 text-sm" style="color: var(--text);"><strong>Tu respuesta:</strong> ${userOption ? userOption.value + ') ' + userOption.text : 'Sin respuesta'}</p>
                        <p class="mt-2 text-sm" style="color: ${isCorrect ? 'var(--accent)' : '#dc2626'};">${userOption ? userOption.feedback : ''}</p>
                        <p class="mt-1 text-sm font-semibold" style="color: ${isCorrect ? 'var(--accent)' : '#dc2626'};">${isCorrect ? '✓ Correcto' : '✗ Incorrecto'}</p>
                    </div>`;
            });
            quizScore.textContent = score;
            quizFeedback.textContent = score === quizQuestions.length ? '¡Excelente! Has respondido todas las preguntas correctamente.' : score >= quizQuestions.length / 2 ? 'Buen trabajo. Revisa las respuestas incorrectas para mejorar.' : 'Te recomiendo repasar el contenido antes de intentar nuevamente.';
            quizReview.innerHTML = reviewHTML;
            quizBox.classList.add('hidden');
            quizResults.classList.remove('hidden');
        }

        quizRestart.addEventListener('click', () => {
            currentQuestion = 0;
            userAnswers = {};
            quizBox.classList.remove('hidden');
            quizResults.classList.add('hidden');
            renderQuestion();
            document.getElementById('evaluacion').scrollIntoView({ behavior: 'smooth' });
        });
        if (quizBox) renderQuestion();

        // ===================== ACTIVIDAD: CAZA DE ERRORES EN EL INFORME =====================
        const PHRASES = [
            { id: 1, cat: 'Rotación', text: 'La empresa midió una rotación total del 12 % y la presentó como el único indicador de rotación del informe.', err: true,
              exp: 'Un especialista no solo mide la rotación total, sino la tasa de rotación voluntaria en puestos críticos, que muestra el riesgo para la continuidad.',
              model: 'Medimos la rotación total (12 %) y, además, la tasa de rotación voluntaria en puestos críticos, que muestra el riesgo para la continuidad.' },
            { id: 2, cat: 'Cumplimiento y Ética', text: 'El 94 % de los colaboradores completó la capacitación obligatoria en ética.', err: false,
              exp: 'La capacitación en ética es una métrica de la categoría Cumplimiento y Ética de la ISO 30414.' },
            { id: 3, cat: 'Costos', text: 'El costo de la nómina se reportó en la categoría Diversidad del tablero.', err: true,
              exp: 'El costo de la nómina pertenece a la categoría Costos, no a Diversidad.',
              model: 'El costo de la nómina se reportó en la categoría Costos del tablero.' },
            { id: 4, cat: 'Equidad', text: 'Se reportó la brecha salarial de género por nivel de cargo como indicador de equidad salarial (GRI).', err: false,
              exp: 'La equidad salarial (Equal Pay for Equal Work) es uno de los indicadores clave del GRI para la sostenibilidad social.' },
            { id: 5, cat: 'Valor', text: 'El KVI principal del año es el número de horas de formación por colaborador.', err: true,
              exp: 'Las horas de formación por colaborador miden qué pasó: son un KPI. Un KVI mide cómo el capital humano impacta los objetivos estratégicos a largo plazo.',
              model: 'Las horas de formación por colaborador son un KPI (miden qué pasó); un KVI las vincularía con un resultado estratégico a largo plazo.' },
            { id: 6, cat: 'Valor', text: 'Se vinculó el puntaje de compromiso (engagement) de cada equipo con el Net Promoter Score de sus clientes.', err: false,
              exp: 'Es un KVI: vincula el capital humano con la satisfacción del cliente y permite probar el valor del bienestar laboral.' },
            { id: 7, cat: 'Marco', text: 'El informe explica que la ISO 30414 es un marco de reportes de sostenibilidad ambiental.', err: true,
              exp: 'La ISO 30414 es el estándar para reportes de capital humano; la sostenibilidad social se reporta con el marco GRI.',
              model: 'La ISO 30414 es un estándar de reportes de capital humano; la sostenibilidad social se reporta con el marco GRI.' },
            { id: 8, cat: 'ESG', text: 'El área de talento humano custodia los datos ESG y verifica la debida diligencia en derechos humanos y trabajo justo.', err: false,
              exp: 'El gerente de talento humano es el custodio de los datos ESG y asegura la debida diligencia en derechos humanos y trabajo justo.' },
            { id: 9, cat: 'Formación', text: 'Se reportó un único número de horas de formación, sin separar las técnicas de las de habilidades blandas.', err: true,
              exp: 'El GRI plantea medir las horas de formación técnica frente a las de habilidades blandas; un solo número oculta esa diferencia.',
              model: 'Reportamos las horas de formación técnica y las de habilidades blandas por separado, para poder compararlas.' },
            { id: 10, cat: 'Bienestar', text: 'El programa de bienestar se considera un gasto filantrópico y por eso no aparece en el tablero de resultados.', err: true,
              exp: 'Invertir en bienestar laboral no es un acto filantrópico, sino una estrategia de rentabilidad: debe medirse, por ejemplo con un KVI.',
              model: 'El programa de bienestar es una estrategia de rentabilidad; por eso aparece en el tablero con un KVI, como la relación entre compromiso y NPS.' }
        ];
        const TOTAL_ERR = PHRASES.filter(p => p.err).length; // 6
        const MIN_TXT = 30, MAX_TXT = 200;
        const STATES = {
            hit:   { cls: 'st-hit',   icon: 'fa-circle-check',       label: 'Acierto' },
            miss:  { cls: 'st-miss',  icon: 'fa-eye-slash',          label: 'No detectado' },
            fals:  { cls: 'st-false', icon: 'fa-triangle-exclamation', label: 'Falsa alarma: esta frase es correcta' },
            ok:    { cls: 'st-ok',    icon: 'fa-check',              label: 'Correcta' }
        };
        const SUMMARY_TITLE = 'Mi revisión del informe de capital humano';
        const SUMMARY_SUB = 'Gerencia del Talento Humano · Unidad 2 · Tema 4: Aplicación de indicadores de valor y sostenibilidad en procesos de talento humano';

        const $ = id => document.getElementById(id);
        const byId = id => PHRASES.find(p => p.id === id);
        function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

        function freshState() {
            return { marked: new Set(), reviewed: false, result: null, hits: [], chosen: [], texts: {}, sent: false };
        }
        let st = freshState();

        // ---------- Informe ----------
        function renderReport() {
            $('reportList').innerHTML = PHRASES.map(p => `
                <li class="phrase-item" data-id="${p.id}">
                    <button type="button" class="phrase-row" aria-pressed="false" data-id="${p.id}">
                        <span class="phrase-num">${p.id}</span>
                        <span class="phrase-body">
                            <span class="phrase-cat">${esc(p.cat)}</span>
                            <span class="phrase-text">${esc(p.text)}</span>
                        </span>
                        <span class="mark-pill"><i class="fa-regular fa-flag"></i><span>Marcar error</span></span>
                    </button>
                    <div class="phrase-result" aria-live="polite"></div>
                </li>`).join('');
            $('reportList').querySelectorAll('.phrase-row').forEach(btn => {
                btn.addEventListener('click', () => toggleMark(Number(btn.dataset.id)));
            });
        }

        function paintMarks() {
            $('reportList').querySelectorAll('.phrase-item').forEach(li => {
                const id = Number(li.dataset.id);
                const on = st.marked.has(id);
                const btn = li.querySelector('.phrase-row');
                btn.classList.toggle('marked', on);
                btn.setAttribute('aria-pressed', on ? 'true' : 'false');
                btn.querySelector('.mark-pill').innerHTML = on
                    ? '<i class="fa-solid fa-flag"></i><span>Marcada como error</span>'
                    : '<i class="fa-regular fa-flag"></i><span>Marcar error</span>';
            });
            const n = st.marked.size;
            $('huntCount').textContent = `Marcadas: ${n}`;
            $('huntHint').textContent = n === 0 ? 'Marca al menos 1 frase' : (st.reviewed ? 'Puedes cambiar tus marcas y volver a revisar' : 'Cuando termines, revisa el informe');
            $('huntReview').disabled = n === 0;
        }

        function clearReviewView() {
            $('reportList').querySelectorAll('.phrase-item').forEach(li => {
                li.classList.remove('reviewed', 'st-hit', 'st-miss', 'st-false', 'st-ok');
                li.querySelector('.phrase-result').innerHTML = '';
            });
            $('huntSummary').classList.add('hidden');
            $('fixPanel').classList.add('hidden');
            $('exportPanel').classList.add('hidden');
        }

        function toggleMark(id) {
            if (st.marked.has(id)) st.marked.delete(id); else st.marked.add(id);
            if (st.reviewed) {
                st.reviewed = false;
                st.sent = false;
                clearReviewView();
                $('huntMsg').textContent = 'Cambiaste tus marcas. Pulsa «Revisar informe» para actualizar el resultado.';
            } else {
                $('huntMsg').textContent = '';
            }
            paintMarks();
        }

        // ---------- Revisión ----------
        function computeResult() {
            const X = PHRASES.filter(p => p.err && st.marked.has(p.id)).length;
            const Y = PHRASES.filter(p => !p.err && st.marked.has(p.id)).length;
            const Z = TOTAL_ERR - X;
            let key, title, msg;
            if (X === TOTAL_ERR && Y === 0) {
                key = 'full'; title = 'Auditoría completa';
                msg = 'Auditoría completa: encontraste los 6 errores sin marcar ninguna frase correcta.';
            } else if (X >= 4 && Y <= 2) {
                key = 'good'; title = 'Buena revisión';
                msg = `Buena revisión: encontraste ${X} de 6 errores. Repasa las explicaciones de las frases que se te escaparon o que marcaste sin necesidad.`;
            } else {
                key = 'low'; title = 'Revisión insuficiente';
                msg = `Revisión insuficiente: encontraste ${X} de 6 errores y marcaste ${Y} frases correctas. Lee las explicaciones y repasa las categorías de la ISO 30414, el GRI y la diferencia entre KPI y KVI.`;
            }
            return { X, Y, Z, key, title, msg };
        }

        function stateOf(p) {
            const m = st.marked.has(p.id);
            if (p.err) return m ? 'hit' : 'miss';
            return m ? 'fals' : 'ok';
        }

        function reviewReport() {
            if (st.marked.size === 0) return;
            st.reviewed = true;
            st.sent = false;
            const r = computeResult();
            st.result = r;

            $('reportList').querySelectorAll('.phrase-item').forEach(li => {
                const p = byId(Number(li.dataset.id));
                const s = STATES[stateOf(p)];
                li.classList.remove('st-hit', 'st-miss', 'st-false', 'st-ok');
                li.classList.add('reviewed', s.cls);
                li.querySelector('.phrase-result').innerHTML =
                    `<span class="state-badge"><i class="fa-solid ${s.icon}"></i>${esc(s.label)}</span><div>${esc(p.exp)}</div>`;
            });

            $('scoreX').textContent = `${r.X} de 6`;
            $('scoreY').textContent = r.Y;
            $('scoreZ').textContent = r.Z;
            const banner = $('classBanner');
            banner.className = `class-banner ${r.key}`;
            banner.innerHTML = `<strong>${esc(r.title)}</strong>${esc(r.msg)}`;
            $('huntSummary').classList.remove('hidden');

            // Aciertos disponibles para corregir (en el orden del informe)
            st.hits = PHRASES.filter(p => p.err && st.marked.has(p.id)).map(p => p.id);
            Object.keys(st.texts).forEach(k => { if (!st.hits.includes(Number(k))) delete st.texts[k]; });
            st.chosen = st.chosen.filter(id => st.hits.includes(id));
            if (st.hits.length <= 2) st.chosen = st.hits.slice();

            if (r.X === 0) {
                $('huntMsg').textContent = 'No detectaste errores. Lee las explicaciones y vuelve a intentarlo.';
                $('fixPanel').classList.add('hidden');
            } else {
                $('huntMsg').textContent = '';
                renderFix();
                $('fixPanel').classList.remove('hidden');
            }
            $('exportPanel').classList.add('hidden');
            paintMarks();
            $('huntSummary').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // ---------- Corrige el informe ----------
        function needed() { return Math.min(2, st.hits.length); }

        function renderFix() {
            const n = st.hits.length;
            $('fixIntro').textContent = n === 1
                ? 'Encontraste 1 error. Reescribe esa frase para que quede correcta (entre 30 y 200 caracteres).'
                : n === 2
                    ? 'Encontraste 2 errores. Reescribe las dos frases para que queden correctas (entre 30 y 200 caracteres cada una).'
                    : `Encontraste ${n} errores. Elige 2 de ellos y reescribe cada frase para que quede correcta (entre 30 y 200 caracteres cada una).`;

            const choices = $('fixChoices');
            if (n > 2) {
                choices.innerHTML = `<p class="text-xs font-bold uppercase tracking-wide m-0" style="color:#6c757d;">Elige 2 frases (${st.chosen.length}/2)</p>` +
                    st.hits.map(id => {
                        const p = byId(id);
                        const on = st.chosen.includes(id);
                        const dis = !on && st.chosen.length >= 2;
                        return `<button type="button" class="fix-choice${on ? ' on' : ''}" data-id="${id}" aria-pressed="${on}" ${dis || st.sent ? 'disabled' : ''}>
                                    <span class="box">${on ? '<i class="fa-solid fa-check"></i>' : ''}</span>
                                    <span><strong>Frase ${id}.</strong> ${esc(p.text)}</span>
                                </button>`;
                    }).join('');
                choices.querySelectorAll('.fix-choice').forEach(b => b.addEventListener('click', () => {
                    const id = Number(b.dataset.id);
                    if (st.chosen.includes(id)) st.chosen = st.chosen.filter(x => x !== id);
                    else if (st.chosen.length < 2) st.chosen.push(id);
                    st.chosen.sort((a, c) => a - c);
                    renderFix();
                }));
            } else {
                choices.innerHTML = '';
            }

            const editors = $('fixEditors');
            editors.innerHTML = st.chosen.map(id => {
                const p = byId(id);
                const val = st.texts[id] || '';
                return `<div class="fix-card${st.sent ? ' sent' : ''}" data-id="${id}">
                            <p class="fix-orig"><strong>Frase ${id} (con error):</strong> ${esc(p.text)}</p>
                            <label for="fixTxt${id}" class="text-xs font-bold uppercase tracking-wide" style="color:#6c757d;">Reescribe la frase para que quede correcta.</label>
                            <textarea id="fixTxt${id}" data-id="${id}" rows="3" maxlength="${MAX_TXT}" class="mt-2" placeholder="Escribe aquí tu versión corregida (mínimo ${MIN_TXT} caracteres)..." ${st.sent ? 'readonly' : ''}>${esc(val)}</textarea>
                            <div class="counter-bar"><div class="counter-fill" id="fixBar${id}"></div></div>
                            <div class="counter-row"><span id="fixMin${id}">Mínimo ${MIN_TXT} caracteres</span><span id="fixCnt${id}">0/${MAX_TXT} caracteres</span></div>
                            <div class="compare-wrap" id="fixCmp${id}"></div>
                        </div>`;
            }).join('');
            editors.querySelectorAll('textarea').forEach(ta => {
                ta.addEventListener('input', () => {
                    st.texts[Number(ta.dataset.id)] = ta.value;
                    updateCounter(Number(ta.dataset.id));
                    updateSendState();
                });
                updateCounter(Number(ta.dataset.id));
            });
            renderCompare();
            updateSendState();
        }

        function updateCounter(id) {
            const len = (st.texts[id] || '').length;
            const ok = (st.texts[id] || '').trim().length >= MIN_TXT;
            const bar = $(`fixBar${id}`);
            if (!bar) return;
            bar.style.width = Math.min(100, (len / MAX_TXT) * 100) + '%';
            bar.classList.toggle('ok', ok);
            $(`fixCnt${id}`).textContent = `${len}/${MAX_TXT} caracteres`;
            const minEl = $(`fixMin${id}`);
            minEl.textContent = ok ? '✓ Longitud suficiente' : `Mínimo ${MIN_TXT} caracteres`;
            minEl.style.color = ok ? 'var(--accent-deep)' : '#6c757d';
        }

        function canSend() {
            return st.chosen.length === needed() && st.chosen.every(id => (st.texts[id] || '').trim().length >= MIN_TXT);
        }

        function updateSendState() {
            const btn = $('fixSend');
            const hint = $('fixHint');
            if (st.sent) {
                btn.disabled = false;
                btn.className = 'btn-soft w-full sm:w-auto';
                btn.innerHTML = '<i class="fa-solid fa-pen mr-1"></i> Editar mis correcciones';
                hint.textContent = '';
                return;
            }
            btn.className = 'btn-main w-full sm:w-auto';
            btn.innerHTML = '<i class="fa-solid fa-paper-plane mr-1"></i> Enviar correcciones';
            btn.disabled = !canSend();
            if (st.chosen.length < needed()) hint.textContent = needed() === 2 ? 'Elige 2 frases para corregir.' : 'Corrige la frase que encontraste.';
            else if (!canSend()) hint.textContent = `Cada corrección necesita al menos ${MIN_TXT} caracteres.`;
            else hint.textContent = 'Listo: envía tus correcciones para compararlas con la propuesta.';
        }

        function renderCompare() {
            st.chosen.forEach(id => {
                const box = $(`fixCmp${id}`);
                if (!box) return;
                if (!st.sent) { box.innerHTML = ''; return; }
                box.innerHTML = `
                    <div class="compare-grid">
                        <div class="compare-box mine"><h5 style="color: var(--heading);">Tu corrección</h5>${esc(st.texts[id] || '')}</div>
                        <div class="compare-box model"><h5>Corrección propuesta</h5>${esc(byId(id).model)}</div>
                    </div>
                    <p class="text-xs mt-2 m-0 font-semibold" style="color:#1e3a5f;"><i class="fa-solid fa-circle-info mr-1"></i>Compara tu redacción con la propuesta. Tu texto no se califica.</p>`;
            });
        }

        $('fixSend').addEventListener('click', () => {
            if (st.sent) {
                st.sent = false;
                $('exportPanel').classList.add('hidden');
                renderFix();
                return;
            }
            if (!canSend()) return;
            st.sent = true;
            renderFix();
            $('actCopyMsg').textContent = '';
            $('exportPanel').classList.remove('hidden');
            $('fixEditors').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });

        // ---------- Resumen y exportación ----------
        function summaryData() {
            const r = st.result;
            const marked = PHRASES.filter(p => st.marked.has(p.id));
            return [
                { h: 'Frases que marqué como error', lines: marked.map(p => `${p.id}. ${p.text}`) },
                { h: 'Resultado de la revisión', lines: [
                    `Errores encontrados: ${r.X} de 6. Falsas alarmas: ${r.Y}. Errores sin detectar: ${r.Z}.`,
                    r.msg
                ] },
                { h: 'Revisión frase por frase', lines: PHRASES.map(p => `${p.id}. [${STATES[stateOf(p)].label}] ${p.exp}`) },
                { h: 'Mis correcciones', lines: st.chosen.flatMap(id => [
                    `Frase ${id} (con error): ${byId(id).text}`,
                    `Mi corrección: ${st.texts[id] || ''}`,
                    `Corrección propuesta: ${byId(id).model}`,
                    ''
                ]).filter((l, i, arr) => !(l === '' && i === arr.length - 1)) }
            ];
        }
        function buildSummaryText() {
            return `${SUMMARY_TITLE}\n${SUMMARY_SUB}\n\n` + summaryData().map(sec => `${sec.h}\n${sec.lines.join('\n')}`).join('\n\n');
        }
        function copySummary() {
            const text = buildSummaryText();
            const msg = $('actCopyMsg');
            const fallback = () => {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.setAttribute('readonly', '');
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                let ok = false;
                try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
                document.body.removeChild(ta);
                msg.textContent = ok ? 'Resumen copiado al portapapeles.' : 'No se pudo copiar automáticamente; descarga el resumen en Word o PDF.';
            };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(() => { msg.textContent = 'Resumen copiado al portapapeles.'; }).catch(fallback);
            } else fallback();
        }
        function downloadBlob(content, filename, mime) {
            const blob = content instanceof Blob ? content : new Blob([content], { type: mime });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1500);
        }
        function downloadWord() {
            const body = summaryData().map(sec => `<h2 style="color:#3d6a3a;font-size:13pt;">${esc(sec.h)}</h2>` + sec.lines.map(l => `<p>${esc(l)}</p>`).join('')).join('');
            const htmlDoc = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head><meta charset='utf-8'><title>${esc(SUMMARY_TITLE)}</title></head>
<body style="font-family: Calibri, Arial, sans-serif; font-size: 11pt; word-wrap: break-word; overflow-wrap: anywhere;"><h1 style="color:#3d6a3a;font-size:16pt;">${esc(SUMMARY_TITLE)}</h1><p><em>${esc(SUMMARY_SUB)}</em></p><p><em>El informe y sus datos son ficticios y sirven solo para practicar.</em></p>${body}</body></html>`;
            downloadBlob('﻿' + htmlDoc, 'Revision-informe-capital-humano-Tema4.doc', 'application/msword');
        }
        function pdfSafe(s) {
            return String(s).replace(/ /g, ' ').replace(/[−–—]/g, '-').replace(/[“”«»]/g, '"').replace(/[‘’]/g, "'").replace(/•/g, '-').replace(/→/g, '->');
        }
        function downloadPdf() {
            const msg = $('actCopyMsg');
            if (!window.jspdf || !window.jspdf.jsPDF) { msg.textContent = 'No se pudo generar el PDF (revisa tu conexión). Usa la descarga en Word.'; return; }
            const doc = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' });
            const M = 18, W = 210 - M * 2, BOTTOM = 297 - 18;
            let y = M;
            const write = (text, size, style, color, gap) => {
                doc.setFont('helvetica', style);
                doc.setFontSize(size);
                doc.setTextColor(...color);
                const lines = doc.splitTextToSize(pdfSafe(text), W);
                const lh = size * 0.42;
                lines.forEach(line => {
                    if (y + lh > BOTTOM) { doc.addPage(); y = M; }
                    doc.text(line, M, y);
                    y += lh;
                });
                y += gap;
            };
            write(SUMMARY_TITLE, 15, 'bold', [61, 106, 58], 2);
            write(SUMMARY_SUB, 9.5, 'italic', [90, 90, 90], 1);
            write('El informe y sus datos son ficticios y sirven solo para practicar.', 9, 'italic', [90, 90, 90], 4);
            summaryData().forEach(sec => {
                y += 2;
                write(sec.h, 12, 'bold', [86, 145, 81], 1.5);
                sec.lines.forEach(l => { if (l) write(l, 10, 'normal', [55, 65, 81], 1.2); else y += 2; });
            });
            doc.save('Revision-informe-capital-humano-Tema4.pdf');
        }

        function restartActivity() {
            st = freshState();
            clearReviewView();
            $('huntMsg').textContent = '';
            $('fixChoices').innerHTML = '';
            $('fixEditors').innerHTML = '';
            $('actCopyMsg').textContent = '';
            paintMarks();
            $('actividad').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        $('huntReview').addEventListener('click', reviewReport);
        $('actCopy').addEventListener('click', copySummary);
        $('actRestart').addEventListener('click', restartActivity);
        $('huntRestartTop').addEventListener('click', restartActivity);
        $('actDownloadWord').addEventListener('click', downloadWord);
        $('actDownloadPdf').addEventListener('click', downloadPdf);

        renderReport();
        paintMarks();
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
  function visible() { return !cfg.paso || !cfg.paso.classList.contains('hidden'); }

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

/* Criterio 3: las 10 frases del informe se muestran de 2 en 2. */
document.addEventListener('DOMContentLoaded', function () {
    var pantallasFrases = pantallasDeDosPorHijos(document.getElementById('reportList'), { finales: false });
    ['actRestart', 'huntRestartTop'].forEach(function (id) {
        var b = document.getElementById(id);
        if (b) b.addEventListener('click', function () { if (pantallasFrases && pantallasFrases.api) pantallasFrases.api.ir(0, false); });
    });
});
