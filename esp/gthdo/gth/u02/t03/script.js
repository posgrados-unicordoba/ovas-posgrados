/* Interacciones del OVA gthdo-gth-u02-t03. */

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

        // ===================== AUTOEVALUACIÓN =====================
        const quizQuestions = [
            {
                question: "En el modelo TDABC, el principal inductor de costo utilizado es:",
                options: [
                    { value: "a", text: "El número de empleados de la empresa", feedback: "Incorrecto. El TDABC no se basa en el tamaño de la plantilla." },
                    { value: "b", text: "El tiempo", feedback: "Correcto. El TDABC calcula el costo de un proceso a partir del costo por minuto del recurso y el tiempo estándar de la tarea." },
                    { value: "c", text: "La ubicación geográfica", feedback: "Incorrecto. La ubicación no es el inductor que usa el modelo." },
                    { value: "d", text: "El nivel jerárquico del cargo", feedback: "Incorrecto. El costo depende del tiempo que toma cada tarea, no del nivel jerárquico." }
                ],
                correct: "b"
            },
            {
                question: "El ajuste en el inicio de la jornada nocturna y el aumento del recargo dominical de la normativa laboral vigente impactan directamente:",
                options: [
                    { value: "a", text: "El costo de los recargos", feedback: "Correcto. Al iniciar antes la jornada nocturna y subir el recargo dominical, aumenta el costo laboral de las organizaciones con turnos nocturnos y de fin de semana." },
                    { value: "b", text: "El número de vacaciones anuales", feedback: "Incorrecto. Esos cambios no modifican los días de vacaciones." },
                    { value: "c", text: "El proceso de selección exclusivamente", feedback: "Incorrecto. Afectan la estructura de costos de la firma, no solo la selección." },
                    { value: "d", text: "La estructura accionaria de la empresa", feedback: "Incorrecto. No tiene relación con los recargos laborales." }
                ],
                correct: "a"
            },
            {
                question: "Los \"costos ocultos de la rotación\" incluyen, además del reclutamiento:",
                options: [
                    { value: "a", text: "La pérdida de memoria institucional y la caída en la satisfacción del cliente durante la curva de aprendizaje", feedback: "Correcto. Estos costos ocultos suelen subestimarse frente al costo visible de reclutamiento." },
                    { value: "b", text: "Únicamente el salario del nuevo empleado", feedback: "Incorrecto. El salario es un costo visible; los costos ocultos son otros." },
                    { value: "c", text: "El costo de la nómina electrónica", feedback: "Incorrecto. No es un costo asociado a la rotación." },
                    { value: "d", text: "El precio de las acciones de la empresa", feedback: "Incorrecto. No es un costo de rotación." }
                ],
                correct: "a"
            },
            {
                question: "El análisis marginal en la gestión de costos de talento humano ayuda a decidir entre:",
                options: [
                    { value: "a", text: "Invertir en horas extras versus contratar personal adicional", feedback: "Correcto. El análisis marginal compara el costo adicional de cada alternativa bajo los límites legales vigentes." },
                    { value: "b", text: "Cambiar de proveedor de nómina", feedback: "Incorrecto. Esa decisión no es el ejemplo de análisis marginal del contenido." },
                    { value: "c", text: "Elegir el color corporativo de la empresa", feedback: "Incorrecto. No es una decisión de costos de talento humano." },
                    { value: "d", text: "Definir el logo de la marca empleadora", feedback: "Incorrecto. No es una decisión de costos de talento humano." }
                ],
                correct: "a"
            },
            {
                question: "La \"capacidad no utilizada\" identificada por el TDABC se reasigna preferentemente a:",
                options: [
                    { value: "a", text: "Tareas administrativas repetitivas", feedback: "Incorrecto. Esas son las tareas que conviene automatizar, no las destinatarias del tiempo liberado." },
                    { value: "b", text: "Actividades estratégicas de alto valor, como liderazgo y cultura", feedback: "Correcto. Automatizar tareas repetitivas libera tiempo para que el equipo de RR. HH. se enfoque en iniciativas de mayor impacto." },
                    { value: "c", text: "Reducir la plantilla de RR. HH.", feedback: "Incorrecto. El contenido plantea reasignar la capacidad liberada, no recortarla." },
                    { value: "d", text: "Aumentar el ausentismo permitido", feedback: "Incorrecto. No tiene relación con el uso de la capacidad liberada." }
                ],
                correct: "b"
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

        // ===================== ACTIVIDAD: ¿AUTOMATIZAMOS LA SELECCIÓN? =====================
        const COSTO_MES = 6000000;
        const CAPACIDAD = 7500;
        const VOLUMEN = 18;
        const CPM = COSTO_MES / CAPACIDAD;            // 800
        const MIN_VACANTE = 360;
        const COSTO_VACANTE = MIN_VACANTE * CPM;     // 288.000
        const COSTO_PROCESO = COSTO_VACANTE * VOLUMEN; // 5.184.000
        const MIN_USADOS = MIN_VACANTE * VOLUMEN;    // 6.480

        const ACTS = [
            { id: 1, name: 'Revisar hojas de vida', t: 90, ta: 30, tool: 600000, peso: '25,0' },
            { id: 2, name: 'Entrevista de filtro', t: 60, ta: 40, tool: 500000, peso: '16,7' },
            { id: 3, name: 'Entrevista a profundidad', t: 90, ta: null, tool: null, peso: '25,0' },
            { id: 4, name: 'Verificación de referencias', t: 45, ta: 25, tool: 350000, peso: '12,5' },
            { id: 5, name: 'Seguimiento y comunicación a candidatos', t: 30, ta: 5, tool: 150000, peso: '8,3' },
            { id: 6, name: 'Coordinación de agenda con jefaturas', t: 45, ta: 5, tool: 200000, peso: '12,5' }
        ];
        ACTS.forEach(a => {
            a.auto = a.ta !== null;
            if (a.auto) {
                a.freedVac = a.t - a.ta;
                a.freedMes = a.freedVac * VOLUMEN;
                a.value = a.freedMes * CPM;
                a.roi = (a.value - a.tool) / a.tool * 100;
                a.neto = a.value - a.tool;
                a.good = a.roi > 0;
            }
        });
        const actById = id => ACTS.find(a => a.id === id);
        const OPTIMA = [1, 5, 6];

        const STEP_LABELS = ['Costo por minuto', 'Costo del proceso', 'Propuesta', 'ROI y decisión', 'Justificación'];
        const STEP_SHORT = ['Costo/min', 'Proceso', 'Propuesta', 'ROI', 'Justifica'];

        const DECISIONS = [
            { key: 'A', text: 'A. Implementar la propuesta tal como la armé.' },
            { key: 'B', text: 'B. Ajustar la propuesta: dejar solo las actividades cuyo valor del tiempo liberado supera el costo de la herramienta y volver a calcular.' },
            { key: 'C', text: 'C. No automatizar y mantener el proceso actual.' }
        ];
        const DESTINOS = [
            { key: 'lid', text: 'Programa de desarrollo de liderazgo.', ok: true },
            { key: 'cul', text: 'Diseño de actividades de cultura organizacional.', ok: true },
            { key: 'adm', text: 'Más tareas administrativas de otras áreas.', ok: false },
            { key: 'sin', text: 'Mantener la capacidad liberada sin asignarle un uso.', ok: false }
        ];

        // ---------- Formato ----------
        function groupThousands(n) {
            return Math.round(Math.abs(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        }
        function fmtMoney(n) { return (n < 0 ? '−' : '') + '$' + groupThousands(n); }
        function fmtInt(n) { return (n < 0 ? '−' : '') + groupThousands(n); }
        function fmtDec(n, d = 1) {
            const s = Math.abs(n).toFixed(d).split('.');
            const neg = n < 0 && Math.abs(n).toFixed(d) !== (0).toFixed(d);
            return (neg ? '−' : '') + s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (s[1] ? ',' + s[1] : '');
        }
        function fmtPct(n) { return fmtDec(n, 1) + '\u00a0%'; }
        function joinList(arr) {
            if (arr.length <= 1) return arr.join('');
            return arr.slice(0, -1).join(', ') + ' y ' + arr[arr.length - 1];
        }
        function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

        // ---------- Lectura de números (sección F) ----------
        // Devuelve número o NaN. mode 'money': puntos = miles. mode 'pct': un solo punto = decimal.
        function parseNum(raw, mode) {
            if (raw === undefined || raw === null) return NaN;
            let s = String(raw).replace(/\s+/g, '').replace(/\$/g, '').replace(/[−–]/g, '-');
            if (!s) return NaN;
            if (!/^-?[\d.,]+$/.test(s) || !/\d/.test(s)) return NaN;
            const neg = s.startsWith('-');
            if (neg) s = s.slice(1);
            if ((s.match(/,/g) || []).length > 1) return NaN;
            if (s.includes(',')) {
                s = s.replace(/\./g, '').replace(',', '.');
            } else if (s.includes('.')) {
                const dots = (s.match(/\./g) || []).length;
                if (mode === 'pct' && dots === 1) {
                    // punto decimal
                } else if (/^\d{1,3}(\.\d{3})+$/.test(s)) {
                    s = s.replace(/\./g, '');
                } else if (dots === 1) {
                    // punto decimal
                } else {
                    return NaN;
                }
            }
            const v = parseFloat(s);
            if (isNaN(v)) return NaN;
            return neg ? -v : v;
        }

        // ---------- Estado ----------
        let st;
        function freshState() {
            return {
                step: 0,
                p1: { raw: '', ok: false, att: 0, revealed: false },
                p2: { a: '', b: '', okA: false, okB: false, att: 0, revealed: false },
                sel: new Set(),
                evaluated: false,
                p4: { raw: '', dec: null, okRoi: false, okDec: false, att: 0, revealed: false },
                p5: { dest: null, just: '', done: false }
            };
        }
        st = freshState();

        function stepDone(i) {
            if (i === 0) return st.p1.ok || st.p1.revealed;
            if (i === 1) return (st.p2.okA && st.p2.okB) || st.p2.revealed;
            if (i === 2) return st.evaluated && st.sel.size > 0;
            if (i === 3) return (st.p4.okRoi && st.p4.okDec) || st.p4.revealed;
            if (i === 4) return st.p5.done;
            return false;
        }
        function reachable(i) {
            for (let k = 0; k < i; k++) if (!stepDone(k)) return false;
            return true;
        }

        // ---------- Cálculos de la propuesta ----------
        function proposal(selSet) {
            const ids = [...(selSet || st.sel)].sort((x, y) => x - y);
            const acts = ids.map(actById);
            const freed = acts.reduce((s, a) => s + a.freedMes, 0);
            const value = freed * CPM;
            const cost = acts.reduce((s, a) => s + a.tool, 0);
            const roi = cost > 0 ? (value - cost) / cost * 100 : 0;
            const good = acts.filter(a => a.good);
            const bad = acts.filter(a => !a.good);
            const usoDespues = (MIN_USADOS - freed) / CAPACIDAD * 100;
            return { ids, acts, freed, value, cost, roi, neto: value - cost, good, bad, usoDespues };
        }
        function classify(p) {
            if (p.roi <= 0) return { key: 'No recomendable', color: '#dc2626', msg: 'Propuesta no recomendable: en conjunto, el valor del tiempo liberado no cubre el costo de las herramientas.' };
            if (p.bad.length) return { key: 'Mejorable', color: '#d97706', msg: `Propuesta mejorable: incluiste ${joinList(p.bad.map(a => a.name))}, donde el valor del tiempo liberado es menor que el costo de la herramienta. Calcula el ROI en el siguiente paso.` };
            if (p.ids.length === OPTIMA.length && OPTIMA.every(id => p.ids.includes(id))) return { key: 'Óptima', color: '#3d6a3a', msg: 'Propuesta óptima: automatizaste todas las actividades donde el tiempo liberado vale más que lo que cuesta la herramienta, y ninguna donde no se justifica.' };
            const missing = ACTS.filter(a => a.auto && a.good && !p.ids.includes(a.id)).map(a => a.name);
            return { key: 'Buena', color: '#569151', msg: `Propuesta buena: cada herramienta que elegiste se paga sola. Dejaste fuera ${joinList(missing)}, que también habrían aportado beneficio neto.` };
        }
        function correctDecision(p) {
            if (!p.bad.length) return 'A';
            if (p.good.length) return 'B';
            return 'C';
        }
        function decisionMessage(choice, p) {
            const correct = correctDecision(p);
            const withRoi = arr => joinList(arr.map(a => `${a.name} (${fmtPct(a.roi)})`));
            const ok = choice === correct;
            if (choice === 'A') {
                return ok ? { ok, msg: 'Correcto. Todas las actividades que elegiste se pagan solas: el valor del tiempo liberado supera el costo de cada herramienta.' }
                          : { ok, msg: `Revisa. Hay actividades en tu propuesta con ROI individual negativo (${withRoi(p.bad)}); implementarlas tal cual reduce el beneficio neto.` };
            }
            if (choice === 'B') {
                if (ok) {
                    const netoGood = p.good.reduce((s, a) => s + a.neto, 0);
                    return { ok, msg: `Correcto. Tu propuesta mezcla actividades rentables con otras que no lo son (${withRoi(p.bad)}). Ajustarla sube el beneficio neto mensual de ${fmtMoney(p.neto)} a ${fmtMoney(netoGood)}.` };
                }
                if (!p.good.length) return { ok, msg: 'Revisa. Ninguna actividad de tu propuesta tiene ROI positivo; quitar todas equivale a no automatizar.' };
                return { ok, msg: 'Revisa. Tus actividades tienen ROI individual positivo, así que no hace falta quitar ninguna.' };
            }
            return ok ? { ok, msg: 'Correcto. Ninguna de las actividades que elegiste recupera el costo de su herramienta. Antes de descartar la automatización, revisa las demás opciones de la tabla.' }
                      : { ok, msg: `Revisa. Hay actividades en tu propuesta con ROI individual positivo (${joinList(p.good.map(a => a.name))}); descartar la automatización deja ese beneficio sin aprovechar.` };
        }

        // ---------- Referencias DOM ----------
        const $ = id => document.getElementById(id);
        const stepEls = document.querySelectorAll('.act-step');
        const dotsEl = $('stepDots');
        const actPrev = $('actPrev');
        const actNext = $('actNext');
        const actNextHint = $('actNextHint');
        const actFlow = $('actFlow');
        const actResults = $('actResults');

        function setFb(el, text, kind) {
            if (!el) return;
            el.textContent = text || '';
            el.className = 'fb' + (kind ? ' ' + kind : '');
        }
        function markField(input, kind) {
            const wrap = input.closest('.num-field');
            if (!wrap) return;
            wrap.classList.remove('is-ok', 'is-bad');
            if (kind) wrap.classList.add(kind === 'ok' ? 'is-ok' : 'is-bad');
        }


        // Barras "Dónde se va el tiempo"
        $('timeBars').innerHTML = ACTS.map(a => `
            <div class="tbar-row">
                <span class="tbar-name">${a.id}. ${a.name}</span>
                <div class="tbar-track"><div class="tbar-fill${a.id === 1 || a.id === 3 ? ' hl' : ''}" data-w="${(a.t / MIN_VACANTE * 100).toFixed(1)}" style="width:0"></div></div>
                <span class="tbar-pct">${a.peso} %</span>
            </div>`).join('');

        // ---------- Stepper ----------
        function renderDots() {
            dotsEl.innerHTML = STEP_LABELS.map((l, i) => {
                const cls = ['step-dot'];
                if (stepDone(i)) cls.push('done');
                if (i === st.step) cls.push('current');
                const canGo = reachable(i) && i !== st.step;
                if (canGo) cls.push('reachable');
                return `<li><button type="button" class="${cls.join(' ')}" data-go="${i}" ${canGo ? '' : 'tabindex="-1"'} aria-label="Paso ${i + 1}: ${l}${stepDone(i) ? ' (completado)' : ''}" ${i === st.step ? 'aria-current="step"' : ''}>
                    <span class="dot">${stepDone(i) && i !== st.step ? '<i class="fa-solid fa-check"></i>' : i + 1}</span>
                    <span class="lbl">${STEP_SHORT[i]}</span></button></li>`;
            }).join('');
            dotsEl.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => {
                const i = parseInt(b.dataset.go, 10);
                if (i !== st.step && reachable(i)) goTo(i);
            }));
        }

        function updateNav() {
            actPrev.disabled = st.step === 0;
            const last = st.step === STEP_LABELS.length - 1;
            actNext.classList.toggle('hidden', last);
            actNext.disabled = !stepDone(st.step);
            const hints = [
                'Verifica tu respuesta para continuar.',
                'Verifica los dos valores para continuar.',
                st.sel.size === 0 ? 'Activa al menos una actividad y pulsa "Evaluar propuesta".' : 'Pulsa "Evaluar propuesta" para continuar.',
                'Verifica tu ROI y tu decisión para continuar.',
                ''
            ];
            actNextHint.textContent = (!last && !stepDone(st.step)) ? hints[st.step] : '';
            renderDots();
        }

        function goTo(i) {
            st.step = i;
            stepEls.forEach(el => el.classList.toggle('hidden', parseInt(el.dataset.step, 10) !== i));
            $('actStepTitle').textContent = `Paso ${i + 1} de ${STEP_LABELS.length} — ${STEP_LABELS[i]}`;
            $('actProgressBar').style.width = `${((i + 1) / STEP_LABELS.length) * 100}%`;
            if (i === 3) renderStep4Data();
            updateNav();
            actFlow.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        actPrev.addEventListener('click', () => { if (st.step > 0) goTo(st.step - 1); });
        actNext.addEventListener('click', () => { if (stepDone(st.step) && st.step < STEP_LABELS.length - 1) goTo(st.step + 1); });

        function showRevealBtn(stepIdx, show) {
            const b = document.querySelector(`[data-reveal="${stepIdx}"]`);
            if (b) b.classList.toggle('hidden', !show);
        }

        // ---------- Paso 1 ----------
        const p1Input = $('p1Input');
        function verify1() {
            const v = parseNum(p1Input.value, 'money');
            st.p1.raw = p1Input.value.trim();
            if (isNaN(v)) { setFb($('p1Fb'), 'Escribe solo números.', 'bad'); markField(p1Input, 'bad'); return; }
            if (Math.abs(v - CPM) <= 1) {
                st.p1.ok = true;
                setFb($('p1Fb'), 'Correcto. El costo por minuto es $800: costo mensual del recurso ÷ capacidad práctica en minutos ($6.000.000 ÷ 7.500).', 'ok');
                markField(p1Input, 'ok');
            } else {
                st.p1.ok = false;
                st.p1.att++;
                setFb($('p1Fb'), 'Revisa: el costo por minuto se obtiene dividiendo el costo mensual del recurso entre su capacidad práctica en minutos.', 'bad');
                markField(p1Input, 'bad');
            }
            showRevealBtn(0, st.p1.att >= 2 && !st.p1.ok);
            updateNav();
        }
        function reveal1() {
            st.p1.revealed = true;
            const box = $('p1Reveal');
            box.innerHTML = '<strong>Así se calcula:</strong> costo por minuto = costo mensual del recurso ÷ capacidad práctica = $6.000.000 ÷ 7.500 minutos = <strong>$800 por minuto</strong>.';
            box.classList.remove('hidden');
            updateNav();
        }

        // ---------- Paso 2 ----------
        const p2a = $('p2aInput');
        const p2b = $('p2bInput');
        function showStep2Reading() {
            const read = $('p2Read');
            if (!read.classList.contains('hidden')) return;
            read.classList.remove('hidden');
            requestAnimationFrame(() => {
                read.querySelectorAll('.tbar-fill').forEach(f => { f.style.width = f.dataset.w + '%'; });
            });
        }
        function verify2() {
            const va = parseNum(p2a.value, 'money');
            const vb = parseNum(p2b.value, 'money');
            st.p2.a = p2a.value.trim();
            st.p2.b = p2b.value.trim();
            let invalid = false;
            if (isNaN(va)) { setFb($('p2aFb'), 'Escribe solo números.', 'bad'); markField(p2a, 'bad'); invalid = true; }
            if (isNaN(vb)) { setFb($('p2bFb'), 'Escribe solo números.', 'bad'); markField(p2b, 'bad'); invalid = true; }
            if (invalid) return;
            st.p2.okA = Math.abs(va - COSTO_VACANTE) <= 1;
            st.p2.okB = Math.abs(vb - COSTO_PROCESO) <= 1;
            setFb($('p2aFb'), st.p2.okA ? 'Correcto. 360 minutos × $800 = $288.000 por vacante.' : 'Revisa: suma los minutos de las seis actividades (360) y multiplícalos por el costo por minuto.', st.p2.okA ? 'ok' : 'bad');
            setFb($('p2bFb'), st.p2.okB ? 'Correcto. $288.000 × 18 vacantes = $5.184.000 al mes.' : 'Revisa: multiplica el costo de una vacante por las 18 vacantes del mes.', st.p2.okB ? 'ok' : 'bad');
            markField(p2a, st.p2.okA ? 'ok' : 'bad');
            markField(p2b, st.p2.okB ? 'ok' : 'bad');
            if (st.p2.okA && st.p2.okB) showStep2Reading();
            else st.p2.att++;
            showRevealBtn(1, st.p2.att >= 2 && !(st.p2.okA && st.p2.okB));
            updateNav();
        }
        function reveal2() {
            st.p2.revealed = true;
            const box = $('p2Reveal');
            box.innerHTML = '<strong>Así se calcula:</strong><br>(a) Minutos por vacante = 90 + 60 + 90 + 45 + 30 + 45 = 360. Costo por vacante = 360 × $800 = <strong>$288.000</strong>.<br>(b) Costo mensual del proceso = $288.000 × 18 vacantes = <strong>$5.184.000</strong>.';
            box.classList.remove('hidden');
            showStep2Reading();
            updateNav();
        }

        // ---------- Paso 3 ----------
        const p3List = $('p3List');
        function renderP3List() {
            p3List.innerHTML = ACTS.map(a => {
                if (!a.auto) {
                    return `<div>
                        <button type="button" class="auto-card locked" data-lock="${a.id}" aria-describedby="lockNote${a.id}">
                            <span class="auto-num">${a.id}</span>
                            <span class="auto-body">
                                <p class="auto-name">${a.name}</p>
                                <p class="auto-meta">${a.t} min por vacante · <strong>No automatizable</strong></p>
                            </span>
                            <span class="lock-ico"><i class="fa-solid fa-lock"></i></span>
                        </button>
                        <div id="lockNote${a.id}" class="lock-note hidden">La entrevista a profundidad no se automatiza: depende del juicio y la conversación entre personas. Es una actividad de alto valor, no una tarea administrativa repetitiva.</div>
                    </div>`;
                }
                const on = st.sel.has(a.id);
                return `<button type="button" class="auto-card${on ? ' on' : ''}" data-act="${a.id}" role="switch" aria-checked="${on}">
                    <span class="auto-num">${a.id}</span>
                    <span class="auto-body">
                        <p class="auto-name">${a.name}</p>
                        <p class="auto-meta">${a.t} → <strong>${a.ta} min</strong> por vacante · libera <strong>${a.freedVac} min</strong><br>Herramienta: <strong>${fmtMoney(a.tool)}</strong> al mes</p>
                    </span>
                    <span class="switch" aria-hidden="true"></span>
                </button>`;
            }).join('');
            p3List.querySelectorAll('[data-act]').forEach(btn => btn.addEventListener('click', () => toggleAct(parseInt(btn.dataset.act, 10))));
            p3List.querySelectorAll('[data-lock]').forEach(btn => btn.addEventListener('click', () => {
                const note = $('lockNote' + btn.dataset.lock);
                note.classList.toggle('hidden');
            }));
        }
        function updateLivePanel() {
            const p = proposal();
            $('lvCount').textContent = p.ids.length;
            $('lvMin').textContent = fmtInt(p.freed);
            $('lvHours').textContent = fmtDec(p.freed / 60, 1);
            $('lvCost').textContent = fmtMoney(p.cost);
            $('lvCap').textContent = fmtPct(p.usoDespues);
            $('lvCapBar').style.width = Math.max(0, p.usoDespues) + '%';
            $('p3Eval').disabled = p.ids.length === 0;
        }
        function resetStep4() {
            st.p4 = { raw: '', dec: null, okRoi: false, okDec: false, att: 0, revealed: false };
            $('p4Roi').value = '';
            markField($('p4Roi'), null);
            setFb($('p4RoiFb'), '');
            setFb($('p4DecFb'), '');
            $('p4Reveal').classList.add('hidden');
            $('p4Reveal').innerHTML = '';
            $('p4Marg').classList.add('hidden');
            showRevealBtn(3, false);
            renderDecisions();
        }
        function toggleAct(id) {
            if (st.sel.has(id)) st.sel.delete(id); else st.sel.add(id);
            const btn = p3List.querySelector(`[data-act="${id}"]`);
            if (btn) { btn.classList.toggle('on', st.sel.has(id)); btn.setAttribute('aria-checked', st.sel.has(id)); }
            updateLivePanel();
            // Si la selección cambia, el Paso 4 se reinicia (sección F). Lo del Paso 5 se conserva.
            resetStep4();
            if (st.p5.done) { st.p5.done = false; hideExport(); }
            const fb = $('p3Fb');
            if (st.evaluated) {
                fb.innerHTML = '<span style="color:#b45309;font-weight:600;">Cambiaste tu selección: pulsa "Evaluar propuesta" para ver la nueva clasificación.</span>';
                fb.classList.remove('hidden');
            }
            updateNav();
        }
        function evaluate3() {
            if (!st.sel.size) return;
            st.evaluated = true;
            const p = proposal();
            const c = classify(p);
            const fb = $('p3Fb');
            fb.innerHTML = `<span class="tag" style="background:${c.color};">${c.key}</span><p class="m-0" style="color: var(--text);">${esc(c.msg)}</p>`;
            fb.style.borderColor = c.color;
            fb.classList.remove('hidden');
            updateNav();
        }

        // ---------- Paso 4 ----------
        function renderStep4Data() {
            const p = proposal();
            $('p4Val').textContent = fmtMoney(p.value);
            $('p4ValSub').textContent = `${fmtInt(p.freed)} min liberados × $800`;
            $('p4Cost').textContent = fmtMoney(p.cost);
        }
        function renderDecisions() {
            const box = $('p4Dec');
            box.innerHTML = DECISIONS.map(d => `<button type="button" class="quiz-option${st.p4.dec === d.key ? ' selected' : ''}" role="radio" aria-checked="${st.p4.dec === d.key}" data-dec="${d.key}">${d.text}</button>`).join('');
            box.querySelectorAll('[data-dec]').forEach(b => b.addEventListener('click', () => {
                st.p4.dec = b.dataset.dec;
                box.querySelectorAll('[data-dec]').forEach(x => { x.classList.toggle('selected', x === b); x.setAttribute('aria-checked', x === b); });
                setFb($('p4DecFb'), '');
            }));
        }
        function renderMarginal(p) {
            $('p4MargList').innerHTML = p.acts.map(a => `
                <div class="marg-card ${a.good ? 'good' : 'bad'}">
                    <p class="auto-name">${a.id}. ${a.name}</p>
                    <div class="marg-row"><span>Valor del tiempo liberado</span><span>${fmtMoney(a.value)}</span></div>
                    <div class="marg-row"><span>Costo de la herramienta</span><span>${fmtMoney(a.tool)}</span></div>
                    <div class="marg-row"><span>ROI individual</span><span style="color:${a.good ? 'var(--accent-deep)' : '#dc2626'};">${fmtPct(a.roi)}</span></div>
                    <div class="marg-row"><span>¿Conviene?</span><span style="color:${a.good ? 'var(--accent-deep)' : '#dc2626'};">${a.good ? 'Sí' : 'No'}</span></div>
                </div>`).join('');
            $('p4Marg').classList.remove('hidden');
        }
        function verify4() {
            const p = proposal();
            const input = $('p4Roi');
            st.p4.raw = input.value.trim();
            const v = parseNum(input.value, 'pct');
            if (isNaN(v)) { setFb($('p4RoiFb'), 'Escribe solo números.', 'bad'); markField(input, 'bad'); return; }
            if (!st.p4.dec) { setFb($('p4DecFb'), 'Elige una decisión antes de verificar.', 'bad'); return; }
            if (Math.abs(v - p.roi) <= 0.5) {
                st.p4.okRoi = true;
                setFb($('p4RoiFb'), `Correcto. Tu propuesta tiene un ROI de ${fmtPct(p.roi)}: el valor del tiempo liberado (${fmtMoney(p.value)}) frente al costo de las herramientas (${fmtMoney(p.cost)}).`, 'ok');
                markField(input, 'ok');
            } else if (Math.abs(v * 100 - p.roi) <= 0.5) {
                st.p4.okRoi = false;
                setFb($('p4RoiFb'), 'Expresa el ROI en porcentaje: multiplica por 100.', 'info');
                markField(input, 'bad');
            } else {
                st.p4.okRoi = false;
                setFb($('p4RoiFb'), 'Revisa: ROI = (incremento en productividad − costo del programa) ÷ costo del programa × 100, con los dos datos que se muestran arriba.', 'bad');
                markField(input, 'bad');
            }
            const dm = decisionMessage(st.p4.dec, p);
            st.p4.okDec = dm.ok;
            setFb($('p4DecFb'), dm.msg, dm.ok ? 'ok' : 'bad');
            if (!(st.p4.okRoi && st.p4.okDec)) st.p4.att++;
            renderMarginal(p);
            showRevealBtn(3, st.p4.att >= 2 && !(st.p4.okRoi && st.p4.okDec));
            updateNav();
        }
        function reveal4() {
            const p = proposal();
            st.p4.revealed = true;
            const correct = correctDecision(p);
            const dm = decisionMessage(correct, p);
            const box = $('p4Reveal');
            box.innerHTML = `<strong>Así se calcula:</strong><br>Incremento en productividad = ${fmtInt(p.freed)} min × $800 = ${fmtMoney(p.value)}.<br>ROI = [(${fmtMoney(p.value)} − ${fmtMoney(p.cost)}) ÷ ${fmtMoney(p.cost)}] × 100 = <strong>${fmtPct(p.roi)}</strong>.<br><br><strong>Decisión que corresponde: ${correct}.</strong> ${esc(dm.msg)}`;
            box.classList.remove('hidden');
            renderMarginal(p);
            updateNav();
        }
        $('p4Sign').addEventListener('click', () => {
            const inp = $('p4Roi');
            const v = inp.value.trim();
            inp.value = /^[-−]/.test(v) ? v.replace(/^[-−]\s*/, '') : '-' + v;
            inp.focus();
        });

        // ---------- Paso 5 ----------
        function renderDest() {
            const box = $('p5Dest');
            box.innerHTML = DESTINOS.map(d => `<button type="button" class="quiz-option${st.p5.dest === d.key ? ' selected' : ''}" role="radio" aria-checked="${st.p5.dest === d.key}" data-dest="${d.key}">${d.text}</button>`).join('');
            box.querySelectorAll('[data-dest]').forEach(b => b.addEventListener('click', () => {
                st.p5.dest = b.dataset.dest;
                if (st.p5.done) { st.p5.done = false; hideExport(); updateNav(); }
                box.querySelectorAll('[data-dest]').forEach(x => { x.classList.toggle('selected', x === b); x.setAttribute('aria-checked', x === b); });
                setFb($('p5DestFb'), '');
            }));
        }
        const p5Just = $('p5Just');
        function updateJustCounter() {
            const len = p5Just.value.length;
            $('p5Counter').textContent = `${len}/800 caracteres`;
            const inRange = len >= 400 && len <= 800;
            $('p5Counter').style.color = inRange ? 'var(--accent-deep)' : (len >= 800 ? '#dc2626' : '#6c757d');
            $('p5Hint').textContent = len < 400 ? `Faltan ${400 - len} caracteres para el mínimo (400)` : 'Longitud adecuada';
            $('p5Hint').style.color = inRange ? 'var(--accent-deep)' : '#6c757d';
            const bar = $('p5Bar');
            bar.style.width = Math.min(100, len / 800 * 100) + '%';
            bar.classList.toggle('ok', inRange);
        }
        p5Just.addEventListener('input', () => {
            st.p5.just = p5Just.value;
            if (st.p5.done) { st.p5.done = false; hideExport(); updateNav(); }
            setFb($('p5JustFb'), '');
            updateJustCounter();
        });
        function verify5() {
            let destOk = false;
            if (!st.p5.dest) {
                setFb($('p5DestFb'), 'Elige a qué destinarás el tiempo liberado.', 'bad');
            } else {
                destOk = DESTINOS.find(d => d.key === st.p5.dest).ok;
                setFb($('p5DestFb'), destOk
                    ? 'Correcto. El TDABC permite reasignar la capacidad no utilizada a actividades estratégicas de alto valor, como el desarrollo de liderazgo o la cultura organizacional.'
                    : 'Revisa: la capacidad liberada se reasigna a actividades estratégicas de alto valor; sumar tareas administrativas o dejar el tiempo sin uso desaprovecha la inversión.', destOk ? 'ok' : 'bad');
            }
            const txt = p5Just.value;
            const len = txt.length;
            let justOk = false;
            if (len < 400) setFb($('p5JustFb'), `Tu justificación tiene ${len} caracteres; escribe mínimo 400.`, 'bad');
            else if (len > 800) setFb($('p5JustFb'), 'Tu justificación supera los 800 caracteres.', 'bad');
            else if (!/\d/.test(txt)) setFb($('p5JustFb'), 'Incluye al menos un dato numérico de tu cálculo.', 'bad');
            else { justOk = true; setFb($('p5JustFb'), 'Justificación completa.', 'ok'); }
            st.p5.done = destOk && justOk;
            updateNav();
            if (st.p5.done) {
                setFb($('p5Fb'), '');
                showResults();
            } else {
                hideExport();
                const missing = [];
                if (!destOk) missing.push(st.p5.dest ? 'elegir un destino válido para el tiempo liberado' : 'elegir a qué destinarás el tiempo liberado');
                if (!justOk) missing.push('completar la justificación (400 a 800 caracteres, con al menos un número)');
                setFb($('p5Fb'), 'Para finalizar y exportar tu análisis en Word o PDF te falta: ' + joinList(missing) + '. Revisa los mensajes de arriba.', 'bad');
            }
        }

        // ---------- Botones Verificar / Ver cómo ----------
        document.querySelectorAll('[data-verify]').forEach(b => b.addEventListener('click', () => {
            const i = parseInt(b.dataset.verify, 10);
            [verify1, verify2, null, verify4, verify5][i]();
        }));
        document.querySelectorAll('[data-reveal]').forEach(b => b.addEventListener('click', () => {
            const i = parseInt(b.dataset.reveal, 10);
            ({ 0: reveal1, 1: reveal2, 3: reveal4 })[i]();
            b.classList.add('hidden');
        }));
        $('p3Eval').addEventListener('click', evaluate3);
        [p1Input, p2a, p2b, $('p4Roi')].forEach(inp => {
            inp.addEventListener('input', () => markField(inp, null));
            inp.addEventListener('keydown', e => {
                if (e.key === 'Enter') { e.preventDefault(); ({ p1Input: verify1, p2aInput: verify2, p2bInput: verify2, p4Roi: verify4 })[inp.id](); }
            });
        });

        // ---------- Resumen ----------
        function summaryData() {
            const p = proposal();
            const c = classify(p);
            const correct = correctDecision(p);
            const dest = DESTINOS.find(d => d.key === st.p5.dest);
            const how = (ok, rev) => ok ? 'verificado como correcto' : (rev ? 'resuelto con "Ver cómo se calcula"' : 'sin verificar');
            return [
                { h: 'Caso', lines: [
                    'Una analista de selección con dedicación exclusiva. Costo mensual: $6.000.000. Capacidad práctica: 7.500 min/mes. Volumen: 18 vacantes/mes. Tiempo estándar por vacante: 360 min.',
                    'Los costos, tiempos y volúmenes de este ejercicio son ficticios y sirven solo para practicar.'
                ] },
                { h: 'Paso 1. Costo por minuto', lines: [
                    `Mi respuesta: ${st.p1.raw || '—'} (${how(st.p1.ok, st.p1.revealed)}).`,
                    'Valor correcto: $6.000.000 ÷ 7.500 = $800 por minuto.'
                ] },
                { h: 'Paso 2. Costo del proceso y capacidad', lines: [
                    `(a) Costo por vacante — mi respuesta: ${st.p2.a || '—'}. Correcto: 360 × $800 = $288.000.`,
                    `(b) Costo mensual — mi respuesta: ${st.p2.b || '—'}. Correcto: $288.000 × 18 = $5.184.000.`,
                    `Estado: ${how(st.p2.okA && st.p2.okB, st.p2.revealed)}.`,
                    'Capacidad usada: 6.480 de 7.500 minutos (86,4 %); capacidad no utilizada: 1.020 minutos (13,6 %).'
                ] },
                { h: 'Paso 3. Propuesta de automatización', lines: [
                    `Actividades automatizadas: ${joinList(p.acts.map(a => `${a.id}. ${a.name}`))}.`,
                    `Minutos liberados al mes: ${fmtInt(p.freed)} (${fmtDec(p.freed / 60, 1)} horas). Costo mensual de las herramientas: ${fmtMoney(p.cost)}.`,
                    `Uso de capacidad después de automatizar: ${fmtPct(p.usoDespues)}.`,
                    `Clasificación: ${c.key}. ${c.msg}`
                ] },
                { h: 'Paso 4. ROI y decisión', lines: [
                    `Incremento en productividad: ${fmtMoney(p.value)}. Costo del programa: ${fmtMoney(p.cost)}. Beneficio neto mensual: ${fmtMoney(p.neto)}.`,
                    `Mi ROI: ${st.p4.raw ? st.p4.raw + '\u00a0%' : '—'}. ROI de la propuesta: ${fmtPct(p.roi)}.`,
                    `Mi decisión: ${st.p4.dec ? DECISIONS.find(d => d.key === st.p4.dec).text : '—'} Decisión que corresponde: ${correct}. Estado: ${how(st.p4.okRoi && st.p4.okDec, st.p4.revealed)}.`,
                    'Análisis marginal:',
                    ...p.acts.map(a => `• ${a.id}. ${a.name}: valor ${fmtMoney(a.value)}, costo ${fmtMoney(a.tool)}, ROI ${fmtPct(a.roi)} — ${a.good ? 'conviene' : 'no conviene'}.`)
                ] },
                { h: 'Paso 5. Destino del tiempo liberado y justificación', lines: [
                    `Destino: ${dest ? dest.text : '—'}`,
                    `Justificación a la gerencia: ${st.p5.just.trim()}`
                ] }
            ];
        }
        const SUMMARY_TITLE = 'Mi análisis de automatización — ¿Automatizamos la selección?';
        const SUMMARY_SUB = 'Gerencia del Talento Humano · Unidad 2 · Tema 3: Modelos de gestión de costos aplicados a la toma de decisiones organizacionales';

        function showResults() {
            const data = summaryData();
            $('actReview').innerHTML = data.map(sec => `
                <div class="summary-block">
                    <h4>${esc(sec.h)}</h4>
                    ${sec.lines.map(l => `<p class="m-0 mt-1 whitespace-pre-wrap">${esc(l)}</p>`).join('')}
                </div>`).join('');
            actResults.classList.remove('hidden');
            $('exportPanel').classList.remove('hidden');
            $('actCopyMsg').textContent = '';
            $('exportPanel').scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        function hideExport() {
            $('exportPanel').classList.add('hidden');
            actResults.classList.add('hidden');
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
<head><meta charset='utf-8'><title>Mi análisis de automatización</title></head>
<body style="font-family: Calibri, Arial, sans-serif; font-size: 11pt; word-wrap: break-word; overflow-wrap: anywhere;"><h1 style="color:#3d6a3a;font-size:16pt;">${esc(SUMMARY_TITLE)}</h1><p><em>${esc(SUMMARY_SUB)}</em></p>${body}</body></html>`;
            downloadBlob('﻿' + htmlDoc, 'Analisis-automatizacion-Tema3.doc', 'application/msword');
        }
        function pdfSafe(s) {
            return String(s).replace(/\u00a0/g, ' ').replace(/[−–—]/g, '-').replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/•/g, '-').replace(/→/g, '->');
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
            write(SUMMARY_SUB, 9.5, 'italic', [90, 90, 90], 4);
            summaryData().forEach(sec => {
                y += 2;
                write(sec.h, 12, 'bold', [86, 145, 81], 1.5);
                sec.lines.forEach(l => write(l, 10, 'normal', [55, 65, 81], 1.2));
            });
            doc.save('Analisis-automatizacion-Tema3.pdf');
        }
        function restartActivity() {
            st = freshState();
            [p1Input, p2a, p2b, $('p4Roi')].forEach(inp => { inp.value = ''; markField(inp, null); });
            ['p1Fb', 'p2aFb', 'p2bFb', 'p5DestFb', 'p5JustFb'].forEach(id => setFb($(id), ''));
            ['p1Reveal', 'p2Reveal'].forEach(id => { $(id).classList.add('hidden'); $(id).innerHTML = ''; });
            [0, 1].forEach(i => showRevealBtn(i, false));
            const read = $('p2Read');
            read.classList.add('hidden');
            read.querySelectorAll('.tbar-fill').forEach(f => { f.style.width = '0'; });
            $('p3Fb').classList.add('hidden');
            $('p3Fb').innerHTML = '';
            p5Just.value = '';
            updateJustCounter();
            renderP3List();
            updateLivePanel();
            resetStep4();
            renderDest();
            hideExport();
            setFb($('p5Fb'), '');
            goTo(0);
        }

        $('actCopy').addEventListener('click', copySummary);
        $('actRestart').addEventListener('click', restartActivity);
        $('actDownloadWord').addEventListener('click', downloadWord);
        $('actDownloadPdf').addEventListener('click', downloadPdf);
        // Inicio
        renderP3List();
        updateLivePanel();
        renderDecisions();
        renderDest();
        updateJustCounter();
        st.step = 0;
        stepEls.forEach(el => el.classList.toggle('hidden', parseInt(el.dataset.step, 10) !== 0));
        updateNav();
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
