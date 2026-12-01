/* Interacciones del OVA gthdo-gth-u02-t05. */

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
        // Nota: el orden de las opciones se varió respecto a la guía para que la respuesta correcta no sea siempre la "a".
        const quizQuestions = [
            {
                question: "BANI describe un entorno:",
                options: [
                    { value: "a", text: "Quebradizo, ansioso, no lineal e incomprensible", feedback: "Correcto. En ese entorno los modelos de planificación estática han quedado obsoletos." },
                    { value: "b", text: "Estable, predecible, lineal y comprensible", feedback: "Incorrecto. Es lo contrario de lo que describe BANI." },
                    { value: "c", text: "Exclusivo de empresas tecnológicas", feedback: "Incorrecto. El contenido lo plantea como el entorno actual de la gerencia en general." },
                    { value: "d", text: "Propio de periodos de crecimiento económico", feedback: "Incorrecto. BANI describe incertidumbre radical, no un periodo económico." }
                ],
                correct: "a"
            },
            {
                question: "Pasar del forecasting al Scenario Planning significa pasar de:",
                options: [
                    { value: "a", text: "Un presupuesto mensual a uno anual", feedback: "Incorrecto. No se trata del plazo del presupuesto." },
                    { value: "b", text: "Varios escenarios a uno solo", feedback: "Incorrecto. Es al revés: se pasa a analizar varios escenarios." },
                    { value: "c", text: "Un pronóstico basado en el pasado al análisis de múltiples futuros posibles", feedback: "Correcto. El Scenario Planning analiza varios futuros posibles en lugar de proyectar lo ocurrido." },
                    { value: "d", text: "Los datos internos a los externos exclusivamente", feedback: "Incorrecto. La diferencia es cómo se mira el futuro, no la fuente de los datos." }
                ],
                correct: "c"
            },
            {
                question: "Los \"puntos de activación\" (trigger points) sirven para:",
                options: [
                    { value: "a", text: "Medir la satisfacción de los clientes", feedback: "Incorrecto. No son un indicador de satisfacción." },
                    { value: "b", text: "Indicar cuándo la organización debe cambiar su táctica de contratación o formación", feedback: "Correcto. Ayudan a evitar la obsolescencia de la fuerza de trabajo." },
                    { value: "c", text: "Fijar el salario de los cargos críticos", feedback: "Incorrecto. No tienen relación con la remuneración." },
                    { value: "d", text: "Archivar las lecciones aprendidas", feedback: "Incorrecto. Son señales para actuar, no un archivo." }
                ],
                correct: "b"
            },
            {
                question: "Para mover talento hacia áreas críticas de forma ágil, es vital contar con:",
                options: [
                    { value: "a", text: "Un presupuesto anual fijo e inamovible", feedback: "Incorrecto. La agilidad exige romper la rigidez de cargos y presupuestos anuales." },
                    { value: "b", text: "Más contrataciones externas", feedback: "Incorrecto. La asignación ágil busca evitar contrataciones externas innecesarias." },
                    { value: "c", text: "Un organigrama más jerárquico", feedback: "Incorrecto. Se necesita flexibilidad, no más jerarquía." },
                    { value: "d", text: "Un inventario de competencias digitalizado y actualizado (Skill Inventory)", feedback: "Correcto. Permite identificar quién tiene las habilidades necesarias, independientemente de su puesto formal." }
                ],
                correct: "d"
            },
            {
                question: "Para que el cambio no se detenga por la resistencia cultural, el modelo Prosci y el liderazgo adaptativo se apoyan en:",
                options: [
                    { value: "a", text: "Esperar a tener todas las respuestas antes de comunicar", feedback: "Incorrecto. El silencio alimenta el miedo y la resistencia." },
                    { value: "b", text: "La comunicación transparente del \"porqué\", la capacitación intensiva y el acompañamiento psicológico", feedback: "Correcto. Son las herramientas que evitan que la inversión se pierda por falta de adopción humana." },
                    { value: "c", text: "Limitar la información para evitar rumores", feedback: "Incorrecto. El contenido propone comunicación transparente." },
                    { value: "d", text: "Reducir la capacitación para ahorrar presupuesto", feedback: "Incorrecto. El upskilling es una de las herramientas clave." }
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

        // ===================== ACTIVIDAD: CRISIS EN RÍO CLARO (historia ramificada) =====================
        const $ = id => document.getElementById(id);
        function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

        const METERS = [
            { key: 'presupuesto', name: 'Presupuesto' },
            { key: 'capacidad',   name: 'Capacidad del equipo' },
            { key: 'confianza',   name: 'Confianza' }
        ];
        const START = 50, RISK = 40, GOAL = 60;
        const INTRO = 'Distribuidora Río Claro S.A. tiene 200 colaboradores. Un cambio regulatorio inesperado frena el 40 % de los pedidos de exportación. Tú diriges el área de talento humano y debes decidir cómo responder. En cada momento eliges una de tres opciones; no hay forma de volver atrás, pero puedes volver a empezar al final.';

        // Efectos: [Presupuesto, Capacidad, Confianza]
        const MOMENTS = [
            {
                label: 'Anticipar', concept: 'Planificación de escenarios',
                question: '¿Cómo anticipas lo que viene?',
                situation: () => 'El cambio regulatorio frena el 40 % de los pedidos de exportación y nadie sabe cuánto durará. La gerencia te pide un plan de talento.',
                options: {
                    A: { text: 'Proyectar con el promedio de los últimos 12 meses y esperar a ver qué pasa.', fx: [-10, -5, -5],
                         result: 'Proyectas con el promedio de los últimos 12 meses y esperas. El pronóstico basado en el pasado no captura una disrupción: lo que ocurrió antes no anticipa lo que viene. Pierdes tiempo de reacción.',
                         concept: 'Forecasting: pronóstico basado en el pasado.' },
                    B: { text: 'Armar tres escenarios (pesimista, más probable y optimista) y definir puntos de activación.', fx: [5, 10, 10],
                         result: 'Construyes tres escenarios y defines puntos de activación: señales concretas que te dirán cuándo cambiar la táctica de contratación y formación. Ganas tiempo y claridad.',
                         concept: 'Planificación de escenarios con puntos de activación.' },
                    C: { text: 'Preparar un único escenario, el pesimista, y recortar la contratación de inmediato.', fx: [10, -10, -10],
                         result: 'Armas un solo escenario, el pesimista, y recortas la contratación. Ahorras, pero actúas sobre un único futuro: el equipo percibe amenaza y pierdes capacidad.',
                         concept: 'Un único escenario pesimista.' }
                }
            },
            {
                label: 'Reasignar', concept: 'Asignación ágil de recursos',
                question: '¿Cómo reasignas los recursos?',
                situation: s => ({
                    A: 'La caída te sorprende sin escenarios definidos: las exportaciones bajan 40 % durante seis meses y la demanda doméstica crece, pero tu equipo ya perdió semanas decidiendo.',
                    B: 'Los puntos de activación se cumplen: se confirma el escenario más probable. Las exportaciones caen 40 % durante seis meses, mientras la demanda doméstica crece.',
                    C: 'El escenario pesimista no se cumple por completo: las exportaciones bajan 40 % durante seis meses, pero la demanda doméstica crece y ya recortaste la contratación que necesitabas.'
                })[s.choices[0]],
                options: {
                    A: { text: 'Contratar personal externo para reforzar las ventas domésticas.', fx: [-15, 0, -5],
                         result: 'Contratas externos para ventas domésticas. Cubres la demanda, pero gastas presupuesto y dejas ocupado talento interno de exportación que podría haberse movido.',
                         concept: 'Contratación externa.' },
                    B: { text: 'Consultar el inventario de competencias y mover a 12 colaboradores de logística de exportación hacia ventas domésticas y servicio.', fx: [10, 15, 5],
                         result: 'Consultas el inventario de competencias (Skill Inventory) y mueves a 12 colaboradores de exportación a ventas domésticas y servicio. Respondes rápido, usas talento interno y evitas contrataciones externas innecesarias.',
                         concept: 'Asignación Ágil de Recursos con inventario de competencias.' },
                    C: { text: 'Congelar toda movilidad de personal hasta que pase la crisis.', fx: [5, -15, -10],
                         result: 'Congelas toda movilidad. Proteges el presupuesto, pero rompes la agilidad: la gente de exportación queda sin carga y ventas domésticas sin refuerzo.',
                         concept: 'Rigidez: congelar la movilidad.' }
                }
            },
            {
                label: 'Liderar el cambio', concept: 'Liderazgo adaptativo y Prosci',
                question: '¿Cómo lideras el cambio?',
                situation: s => s.values.confianza >= START
                    ? 'El equipo está inquieto: circulan rumores sobre despidos, aunque las primeras reasignaciones dieron algo de tranquilidad.'
                    : 'El equipo está ansioso y desconfiado: circulan rumores sobre despidos y ya se nota la resistencia al cambio.',
                options: {
                    A: { text: 'Esperar a tener todas las respuestas antes de comunicar algo al equipo.', fx: [0, -5, -20],
                         result: 'Esperas a tener todas las respuestas antes de comunicar. El silencio alimenta el miedo y los rumores; la resistencia cultural crece.',
                         concept: 'Silencio ante la ansiedad del equipo.' },
                    B: { text: 'Comunicar el porqué del cambio y lo que aún no se sabe, ofrecer capacitación (upskilling) y acompañamiento psicológico, y hacer seguimiento con Prosci.', fx: [-5, 10, 25],
                         result: 'Comunicas el porqué del cambio y también lo que aún no sabes, ofreces capacitación intensiva y acompañamiento psicológico, y haces seguimiento con el modelo Prosci. El equipo entiende, se capacita y la adopción avanza.',
                         concept: 'Liderazgo adaptativo con Prosci: porqué, upskilling y acompañamiento.' },
                    C: { text: 'Enviar un comunicado breve y concentrar el esfuerzo en la capacitación técnica.', fx: [-5, 5, 5],
                         result: 'Envías un comunicado breve y concentras el esfuerzo en capacitación técnica. Ayuda a la adopción, pero faltó explicar el porqué y acompañar la ansiedad.',
                         concept: 'Comunicación parcial y solo capacitación técnica.' }
                }
            }
        ];

        const ENDINGS = {
            resiliente: { title: 'Organización resiliente', icon: 'fa-shield-heart',
                          msg: () => 'Tu organización sale fortalecida: anticipaste con escenarios, reasignaste con agilidad y lideraste el cambio con transparencia.' },
            resiste:    { title: 'Organización que resiste', icon: 'fa-house-crack',
                          msg: () => 'Tu organización resiste la crisis, pero con desgaste. Revisa en qué momento perdiste más en tus medidores y qué decisión habría cambiado el resultado.' },
            riesgo:     { title: 'Organización en riesgo', icon: 'fa-triangle-exclamation',
                          msg: low => `Tu organización queda en riesgo: ${joinNames(low)} ${low.length > 1 ? 'cayeron' : 'cayó'} por debajo de 40. Vuelve a empezar y prueba otra ruta.` }
        };

        function joinNames(list) {
            if (list.length <= 1) return list.join('');
            return list.slice(0, -1).join(', ') + ' y ' + list[list.length - 1];
        }
        const clamp = v => Math.max(0, Math.min(100, v));
        const fmtDelta = d => d > 0 ? `+${d}` : d < 0 ? `−${Math.abs(d)}` : '0';

        function computeEnding(values) {
            const low = METERS.filter(m => values[m.key] < RISK).map(m => m.name);
            if (low.length) return { key: 'riesgo', low };
            if (METERS.every(m => values[m.key] >= GOAL)) return { key: 'resiliente', low };
            return { key: 'resiste', low };
        }

        function freshStory() {
            return { step: 0, choices: [], values: { presupuesto: START, capacidad: START, confianza: START }, log: [], answered: false };
        }
        let story = freshStory();
        const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        function levelClass(v) { return v < RISK ? 'low' : v >= GOAL ? 'high' : ''; }

        function animateNumber(el, from, to) {
            if (reduceMotion || from === to) { el.textContent = to; return; }
            const t0 = performance.now(), dur = 800;
            const tick = now => {
                const p = Math.min(1, (now - t0) / dur);
                el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3)));
                if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        }

        function paintMeters(prev, deltas) {
            METERS.forEach((m, i) => {
                const v = story.values[m.key];
                const num = $(`mNum-${m.key}`), fill = $(`mFill-${m.key}`), delta = $(`mDelta-${m.key}`), track = $(`mTrack-${m.key}`);
                animateNumber(num, prev ? prev[m.key] : v, v);
                num.className = 'meter-num ' + levelClass(v);
                fill.className = 'meter-fill ' + levelClass(v);
                fill.style.width = v + '%';
                track.setAttribute('aria-valuenow', v);
                if (deltas) {
                    const d = deltas[i];
                    delta.textContent = fmtDelta(d);
                    delta.className = 'meter-delta show ' + (d > 0 ? 'up' : d < 0 ? 'down' : 'zero');
                    delta.setAttribute('aria-label', `${m.name}: ${fmtDelta(d)}`);
                } else {
                    delta.textContent = '';
                    delta.className = 'meter-delta';
                }
            });
        }

        function renderTrail() {
            $('storyTrail').innerHTML = story.log.map((l, i) =>
                `<li><span class="trail-badge">M${i + 1} · ${l.opt}</span><span>${esc(MOMENTS[i].options[l.opt].text)}</span></li>`).join('');
        }

        function renderScene() {
            const m = MOMENTS[story.step];
            $('sceneMoment').textContent = `Momento ${story.step + 1} de 3 · ${m.label}`;
            $('sceneConcept').textContent = m.concept;
            const intro = $('sceneIntro');
            intro.textContent = INTRO;
            intro.classList.toggle('hidden', story.step !== 0);
            $('sceneText').textContent = m.situation(story);
            $('sceneQuestion').textContent = m.question;
            $('choiceList').innerHTML = Object.keys(m.options).map(k => `
                <button type="button" class="choice" data-opt="${k}" aria-pressed="false">
                    <span class="choice-letter" aria-hidden="true">${k}</span>
                    <span class="choice-text">${esc(m.options[k].text)}<span class="choice-tag"><i class="fa-solid fa-check mr-1"></i>Tu decisión</span></span>
                </button>`).join('');
            $('choiceList').querySelectorAll('.choice').forEach(b => b.addEventListener('click', () => choose(b.dataset.opt)));
            $('consequenceBox').classList.add('hidden');
            $('storyNext').classList.add('hidden');
            story.answered = false;
            renderTrail();
        }

        function choose(opt) {
            if (story.answered) return;
            story.answered = true;
            const m = MOMENTS[story.step];
            const o = m.options[opt];
            const situation = m.situation(story);
            const prev = Object.assign({}, story.values);
            const applied = METERS.map((mt, i) => {
                const nv = clamp(story.values[mt.key] + o.fx[i]);
                const d = nv - story.values[mt.key];
                story.values[mt.key] = nv;
                return d;
            });
            story.choices.push(opt);
            story.log.push({ opt, situation, deltas: applied, after: Object.assign({}, story.values) });

            $('choiceList').querySelectorAll('.choice').forEach(b => {
                const mine = b.dataset.opt === opt;
                b.disabled = true;
                b.classList.add(mine ? 'picked' : 'locked');
                b.setAttribute('aria-pressed', mine ? 'true' : 'false');
            });
            $('consequenceText').textContent = o.result;
            $('effectRow').innerHTML = METERS.map((mt, i) => {
                const d = applied[i];
                return `<span class="effect-chip ${d > 0 ? 'up' : d < 0 ? 'down' : ''}"><i class="fa-solid ${d > 0 ? 'fa-arrow-up' : d < 0 ? 'fa-arrow-down' : 'fa-minus'}"></i>${esc(mt.name)} ${fmtDelta(d)}</span>`;
            }).join('');
            $('consequenceBox').classList.remove('hidden');
            paintMeters(prev, applied);

            const next = $('storyNext');
            next.innerHTML = story.step < 2 ? 'Siguiente momento <i class="fa-solid fa-arrow-right"></i>' : 'Ver el final <i class="fa-solid fa-flag-checkered"></i>';
            next.classList.remove('hidden');
            setTimeout(() => $('consequenceBox').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' }), 150);
        }

        function goNext() {
            if (!story.answered) return;
            if (story.step < 2) {
                story.step++;
                paintMeters(null, null);
                renderScene();
                $('sceneCard').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
            } else {
                showEnding();
            }
        }

        function showEnding() {
            const end = computeEnding(story.values);
            story.ending = end;
            const e = ENDINGS[end.key];
            $('endingCard').className = 'ending-card ' + end.key;
            $('endingIcon').className = 'fa-solid ' + e.icon;
            $('endingTitle').textContent = e.title;
            $('endingMsg').textContent = e.msg(end.low);
            [['fPresupuesto', 'presupuesto'], ['fCapacidad', 'capacidad'], ['fConfianza', 'confianza']].forEach(([id, k]) => {
                const v = story.values[k];
                $(id).textContent = v;
                $(id).style.color = v < RISK ? '#b91c1c' : v >= GOAL ? 'var(--accent-deep)' : '#b45309';
            });
            $('decisionList').innerHTML = story.choices.map((opt, i) => `
                <li class="decision-item${opt === 'B' ? ' best' : ''}">
                    <span class="decision-badge">Momento ${i + 1}<strong>${opt}</strong></span>
                    <div>
                        <p><strong>${esc(MOMENTS[i].options[opt].concept)}</strong></p>
                        <p class="muted">${esc(MOMENTS[i].options[opt].text)}</p>
                    </div>
                </li>`).join('');
            $('actCopyMsg').textContent = '';
            $('storyArea').classList.add('hidden');
            $('endingArea').classList.remove('hidden');
            $('endingArea').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        }

        function restartStory() {
            story = freshStory();
            $('endingArea').classList.add('hidden');
            $('storyArea').classList.remove('hidden');
            paintMeters(null, null);
            renderScene();
            $('actividad').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        }

        // ---------- Resumen y exportación ----------
        const SUMMARY_TITLE = 'Mi ruta en la Crisis de Río Claro';
        const SUMMARY_SUB = 'Gerencia del Talento Humano · Unidad 2 · Tema 5: Intervención gerencial para la optimización de recursos en escenarios de incertidumbre';
        const FICTION = 'La empresa, la situación y las cifras de esta historia son ficticias y sirven solo para practicar.';
        const meterLine = vals => METERS.map(m => `${m.name}: ${vals[m.key]}`).join(' · ');

        function summaryData() {
            const end = story.ending;
            const sections = story.log.map((l, i) => {
                const o = MOMENTS[i].options[l.opt];
                return { h: `Momento ${i + 1}: ${MOMENTS[i].label} (${MOMENTS[i].concept})`, lines: [
                    `Situación: ${l.situation}`,
                    `Mi decisión (opción ${l.opt}): ${o.text}`,
                    `Lo que pasó: ${o.result}`,
                    `Efecto en los medidores: ${METERS.map((m, k) => `${m.name} ${fmtDelta(l.deltas[k])}`).join(', ')}.`,
                    `Medidores después: ${meterLine(l.after)}.`
                ] };
            });
            sections.push({ h: `Final: ${ENDINGS[end.key].title}`, lines: [ENDINGS[end.key].msg(end.low), `Medidores finales: ${meterLine(story.values)}.`] });
            sections.push({ h: 'Lo que decidí', lines: story.choices.map((opt, i) => `Momento ${i + 1}, opción ${opt}: ${MOMENTS[i].options[opt].concept}`)
                .concat(['La ruta más sólida de esta historia combina escenarios con puntos de activación (Momento 1, B), asignación ágil con inventario de competencias (Momento 2, B) y liderazgo adaptativo con Prosci (Momento 3, B).']) });
            return sections;
        }
        function buildSummaryText() {
            return `${SUMMARY_TITLE}\n${SUMMARY_SUB}\n${FICTION}\n\n` + summaryData().map(sec => `${sec.h}\n${sec.lines.join('\n')}`).join('\n\n');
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
                msg.textContent = ok ? 'Resumen copiado al portapapeles.' : 'No se pudo copiar automáticamente; exporta el resumen a Word o PDF.';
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
<body style="font-family: Calibri, Arial, sans-serif; font-size: 11pt; word-wrap: break-word; overflow-wrap: anywhere;"><h1 style="color:#3d6a3a;font-size:16pt;">${esc(SUMMARY_TITLE)}</h1><p><em>${esc(SUMMARY_SUB)}</em></p><p><em>${esc(FICTION)}</em></p>${body}</body></html>`;
            downloadBlob('﻿' + htmlDoc, 'Ruta-crisis-Rio-Claro-Tema5.doc', 'application/msword');
            $('actCopyMsg').textContent = 'Documento de Word descargado.';
        }
        function pdfSafe(s) {
            return String(s).replace(/ /g, ' ').replace(/[−–—]/g, '-').replace(/[“”«»]/g, '"').replace(/[‘’]/g, "'").replace(/•/g, '-').replace(/→/g, '->').replace(/·/g, '-');
        }
        function downloadPdf() {
            const msg = $('actCopyMsg');
            if (!window.jspdf || !window.jspdf.jsPDF) { msg.textContent = 'No se pudo generar el PDF (revisa tu conexión). Usa la exportación a Word.'; return; }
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
            write(FICTION, 9, 'italic', [90, 90, 90], 4);
            summaryData().forEach(sec => {
                y += 2;
                write(sec.h, 12, 'bold', [86, 145, 81], 1.5);
                sec.lines.forEach(l => write(l, 10, 'normal', [55, 65, 81], 1.2));
            });
            doc.save('Ruta-crisis-Rio-Claro-Tema5.pdf');
            msg.textContent = 'PDF descargado.';
        }

        $('storyNext').addEventListener('click', goNext);
        $('actRestart').addEventListener('click', restartStory);
        $('actCopy').addEventListener('click', copySummary);
        $('actDownloadWord').addEventListener('click', downloadWord);
        $('actDownloadPdf').addEventListener('click', downloadPdf);

        paintMeters(null, null);
        renderScene();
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
