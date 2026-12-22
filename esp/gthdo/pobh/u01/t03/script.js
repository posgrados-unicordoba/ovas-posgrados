/* Interacciones del OVA gthdo-pobh-u01-t03. */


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
        }

        sidebarLinks.forEach(link => link.addEventListener('click', event => {
            event.preventDefault();
            switchPane(link.dataset.target);
        }));

        if (mobileNav) {
            mobileNav.addEventListener('change', () => switchPane(mobileNav.value));
        }

        // Character counters with progress bars
        const textareas = document.querySelectorAll('textarea[maxlength]');
        textareas.forEach(textarea => {
            const counter = document.querySelector(`[data-counter-for="${textarea.id}"]`);
            const progress = document.querySelector(`[data-progress-for="${textarea.id}"]`);
            if (counter) {
                const updateCounter = () => {
                    const current = textarea.value.length;
                    const max = textarea.maxLength;
                    counter.textContent = `${current}/${max}`;
                    if (progress) {
                        const percentage = (current / max) * 100;
                        progress.style.width = `${percentage}%`;
                    }
                };
                textarea.addEventListener('input', updateCounter);
                updateCounter();
            }
        });

        // Initialize justification textareas counters
        const justifTextareas = document.querySelectorAll('.justif-textarea');
        justifTextareas.forEach(textarea => {
            const counter = document.querySelector(`[data-counter-for="${textarea.id}"]`);
            const progress = document.querySelector(`[data-progress-for="${textarea.id}"]`);
            if (counter) {
                const updateCounter = () => {
                    const current = textarea.value.length;
                    const max = textarea.maxLength;
                    counter.textContent = `${current}/${max}`;
                    if (progress) {
                        const percentage = (current / max) * 100;
                        progress.style.width = `${percentage}%`;
                    }
                };
                textarea.addEventListener('input', updateCounter);
                updateCounter();
            }
        });

        // Copy text functionality
        const copyBtns = document.querySelectorAll('[data-copy]');
        copyBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetId = btn.dataset.copy;
                const target = document.getElementById(targetId);
                if (target) {
                    target.select();
                    document.execCommand('copy');
                    const originalText = btn.textContent;
                    btn.textContent = '¡Copiado!';
                    setTimeout(() => btn.textContent = originalText, 2000);
                }
            });
        });

        if (mobileNav) mobileNav.addEventListener('change', event => switchPane(event.target.value));

        // Accordion functionality
        const accordionBtns = document.querySelectorAll('.accordion-btn');
        accordionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const content = btn.nextElementSibling;
                const icon = btn.querySelector('.fa-chevron-down');
                content.classList.toggle('hidden');
                icon.classList.toggle('rotate-180');
            });
        });

        // McKinsey tabs functionality
        const mckinseyTabBtns = document.querySelectorAll('.mckinsey-tab-btn');
        const mckinseyTabPanes = document.querySelectorAll('.mckinsey-tab-pane');
        mckinseyTabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetTab = btn.dataset.tab;
                mckinseyTabBtns.forEach(b => {
                    b.style.background = 'var(--surface-soft)';
                    b.style.color = 'var(--heading)';
                });
                btn.style.background = '#17a2b8';
                btn.style.color = 'white';
                mckinseyTabPanes.forEach(pane => {
                    pane.classList.add('hidden');
                    pane.classList.remove('active');
                });
                const targetPane = document.querySelector(`[data-content="${targetTab}"]`);
                if (targetPane) {
                    targetPane.classList.remove('hidden');
                    targetPane.classList.add('active');
                }
            });
        });

        // Activity tabs functionality
        const activityTabBtns = document.querySelectorAll('.activity-tab-btn');
        const activityTabPanes = document.querySelectorAll('.activity-tab-pane');
        activityTabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetTab = btn.dataset.tab;
                activityTabBtns.forEach(b => {
                    b.style.background = 'var(--surface-soft)';
                    b.style.color = 'var(--heading)';
                });
                btn.style.background = 'var(--accent)';
                btn.style.color = 'white';
                activityTabPanes.forEach(pane => {
                    pane.classList.add('hidden');
                    pane.classList.remove('active');
                });
                const targetPane = document.querySelector(`[data-content="${targetTab}"]`);
                if (targetPane) {
                    targetPane.classList.remove('hidden');
                    targetPane.classList.add('active');
                }
            });
        });

        // Quiz functionality - one question at a time
        const quizQuestions = [
            {
                question: "Según el modelo de Meyer y Allen, ¿qué tipo de compromiso se refiere al apego emocional y la identificación con la organización?",
                options: [
                    { value: "a", text: "Compromiso normativo." },
                    { value: "b", text: "Compromiso de continuidad." },
                    { value: "c", text: "Compromiso afectivo." }
                ],
                correct: "c"
            },
            {
                question: "Según la teoría bifactorial de Herzberg, ¿qué función cumplen los factores higiénicos?",
                options: [
                    { value: "a", text: "Generan motivación intrínseca y alta satisfacción laboral." },
                    { value: "b", text: "Evitan la insatisfacción cuando están presentes, pero no motivan por sí solos." },
                    { value: "c", text: "Son los únicos responsables del compromiso afectivo del colaborador." }
                ],
                correct: "b"
            },
            {
                question: "¿Cuál de los siguientes enunciados es un Resultado Clave válido dentro de un OKR?",
                options: [
                    { value: "a", text: "Mejorar el bienestar del equipo de trabajo." },
                    { value: "b", text: "Reducir el ausentismo del departamento de 15% a 8% en el trimestre." },
                    { value: "c", text: "Ser la empresa con mejor clima laboral del sector." }
                ],
                correct: "b"
            },
            {
                question: "¿Cuál es la principal ventaja de integrar el feedback 360° con la gestión del desempeño?",
                options: [
                    { value: "a", text: "Eliminar por completo las evaluaciones anuales de desempeño." },
                    { value: "b", text: "Obtener una visión más completa del desempeño desde múltiples fuentes." },
                    { value: "c", text: "Sustituir el diálogo directo entre líder y colaborador." }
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

        function renderQuestion() {
            const q = quizQuestions[currentQuestion];
            quizTitle.textContent = `Pregunta ${currentQuestion + 1}`;
            quizProgress.textContent = `${currentQuestion + 1}/${quizQuestions.length}`;
            quizText.textContent = q.question;
            
            quizOptions.innerHTML = '';
            q.options.forEach(opt => {
                const btn = document.createElement('button');
                btn.className = 'quiz-option';
                btn.textContent = opt.text;
                btn.dataset.value = opt.value;
                if (userAnswers[currentQuestion] === opt.value) {
                    btn.classList.add('selected');
                }
                btn.addEventListener('click', () => {
                    userAnswers[currentQuestion] = opt.value;
                    document.querySelectorAll('.quiz-option').forEach(b => b.classList.remove('selected'));
                    btn.classList.add('selected');
                });
                quizOptions.appendChild(btn);
            });

            quizPrev.disabled = currentQuestion === 0;
            quizNext.textContent = currentQuestion === quizQuestions.length - 1 ? 'Finalizar' : 'Siguiente';
        }

        quizPrev.addEventListener('click', () => {
            if (currentQuestion > 0) {
                currentQuestion--;
                renderQuestion();
            }
        });

        quizNext.addEventListener('click', () => {
            // Validate that current question is answered
            if (!userAnswers[currentQuestion]) {
                alert('Por favor selecciona una respuesta antes de continuar.');
                return;
            }

            if (currentQuestion < quizQuestions.length - 1) {
                currentQuestion++;
                renderQuestion();
            } else {
                showResults();
            }
        });

        function showResults() {
            let score = 0;
            let reviewHTML = '';

            quizQuestions.forEach((q, i) => {
                const userAnswer = userAnswers[i];
                const isCorrect = userAnswer === q.correct;
                if (isCorrect) score++;

                const userOption = q.options.find(opt => opt.value === userAnswer);
                const correctOption = q.options.find(opt => opt.value === q.correct);

                reviewHTML += `
                    <div class="p-4 rounded-lg" style="background: ${isCorrect ? 'var(--surface-soft)' : 'var(--surface)'}; border: 1px solid ${isCorrect ? 'var(--accent)' : 'var(--line)'};">
                        <p class="font-bold" style="color: var(--heading);">Pregunta ${i + 1}</p>
                        <p class="mt-2 text-sm" style="color: var(--text);">${q.question}</p>
                        <p class="mt-2 text-sm" style="color: var(--text);"><strong>Tu respuesta:</strong> ${userOption ? userOption.text : 'Sin respuesta'}</p>
                        ${!isCorrect ? `<p class="mt-1 text-sm" style="color: var(--accent);"><strong>Respuesta correcta:</strong> ${correctOption.text}</p>` : ''}
                        <p class="mt-1 text-sm font-semibold" style="color: ${isCorrect ? 'var(--accent)' : '#dc2626'};">${isCorrect ? '✓ Correcto' : '✗ Incorrecto'}</p>
                    </div>
                `;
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
            // Scroll to top of evaluation section
            document.getElementById('evaluacion').scrollIntoView({ behavior: 'smooth' });
        });

        // Initialize quiz
        if (quizBox) {
            renderQuestion();
        }

        // ===== PESTAÑAS DE ACTIVIDADES =====
        document.querySelectorAll('.act-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.act-tab').forEach(t => t.classList.remove('active'));
                document.querySelectorAll('.act-panel').forEach(p => p.classList.remove('active'));
                tab.classList.add('active');
                document.getElementById(tab.dataset.actTarget).classList.add('active');
            });
        });

        // ===== ACTIVIDAD 1: MOTIVACIÓN VS. HIGIENE =====
        const paradigmasQuestions = [
            { text: "Recibir reconocimiento público por un proyecto bien ejecutado.", correct: "motivacional", explanation: "El reconocimiento es un factor motivacional de Herzberg: genera satisfacción y compromiso afectivo." },
            { text: "Contar con un salario competitivo y puntual.", correct: "higienico", explanation: "El salario es un factor higiénico: su ausencia genera insatisfacción, pero su presencia no motiva por sí sola." },
            { text: "Tener autonomía para decidir cómo organizar el trabajo diario.", correct: "motivacional", explanation: "La autonomía y responsabilidad son factores motivacionales que fortalecen el compromiso." },
            { text: "Disponer de condiciones físicas adecuadas en la oficina (iluminación, ergonomía).", correct: "higienico", explanation: "Las condiciones del entorno son factores higiénicos que evitan malestar pero no generan motivación real." },
            { text: "Acceder a proyectos estratégicos que impulsen el crecimiento profesional.", correct: "motivacional", explanation: "El crecimiento y la realización personal son factores motivacionales clave en perfiles de alto rendimiento." },
            { text: "Contar con políticas claras de vacaciones y descanso remunerado.", correct: "higienico", explanation: "Las políticas de descanso son higiénicas: garantizan bienestar básico sin ser motivadores per se." }
        ];

        function renderParadigmas() {
            const container = document.getElementById('paradigmas-questions');
            if (!container) return;
            container.innerHTML = paradigmasQuestions.map((q, i) => `
                <div class="p-5 rounded-xl border-2 paradigma-card" data-idx="${i}" style="background: var(--surface-soft); border-color: var(--line);">
                    <p class="text-xs font-bold uppercase tracking-widest mb-2" style="color: #6c757d;">Factor ${i+1}</p>
                    <p class="font-semibold mb-4" style="color: var(--heading);">${q.text}</p>
                    <div class="flex flex-wrap gap-3">
                        <label class="flex items-center gap-1.5 text-sm font-semibold cursor-pointer px-3 py-1.5 rounded-lg border transition-all" style="border-color: var(--line); background: white;">
                            <input type="radio" name="paradigma-${i}" value="motivacional" class="paradigma-radio"> <i class="fa-solid fa-heart-pulse" style="color: #0f9d58;"></i> Motivacional
                        </label>
                        <label class="flex items-center gap-1.5 text-sm font-semibold cursor-pointer px-3 py-1.5 rounded-lg border transition-all" style="border-color: var(--line); background: white;">
                            <input type="radio" name="paradigma-${i}" value="higienico" class="paradigma-radio"> <i class="fa-solid fa-shield-heart" style="color: #4285f4;"></i> Higiénico
                        </label>
                    </div>
                    <div class="paradigma-feedback mt-3 hidden"></div>
                </div>
            `).join('');
        }

        window.evaluateParadigmas = function() {
            let totalCorrect = 0;
            paradigmasQuestions.forEach((q, i) => {
                const card = document.querySelector(`.paradigma-card[data-idx="${i}"]`);
                const selected = document.querySelector(`input[name="paradigma-${i}"]:checked`);
                const feedbackDiv = card.querySelector('.paradigma-feedback');
                const isCorrect = selected && selected.value === q.correct;
                if (isCorrect) totalCorrect++;

                card.querySelectorAll('label').forEach(l => { l.style.borderColor = 'var(--line)'; l.style.background = 'white'; });
                if (selected) {
                    const selectedLabel = selected.parentElement;
                    selectedLabel.style.borderColor = isCorrect ? 'var(--accent)' : '#dc2626';
                    selectedLabel.style.background = isCorrect ? '#f0fdf4' : '#fef2f2';
                }

                card.style.borderColor = isCorrect ? 'var(--accent)' : '#dc2626';
                feedbackDiv.innerHTML = `<p class="text-xs"><span>${isCorrect ? '✅' : '❌'}</span> ${q.explanation}</p>`;
                feedbackDiv.classList.remove('hidden');
            });

            const summary = document.getElementById('paradigmas-summary');
            const pct = Math.round((totalCorrect / paradigmasQuestions.length) * 100);
            let msg = pct >= 75 ? '¡Excelente! Distinguies correctamente los factores motivacionales e higiénicos de Herzberg.' : pct >= 50 ? 'Buen avance. Revisa la retroalimentación para identificar mejor cada tipo de factor.' : 'Necesitas repasar la teoría bifactorial de Herzberg. Recuerda: motivación real vs. ausencia de insatisfacción.';
            summary.innerHTML = `
                <p class="text-lg font-bold" style="color: var(--heading);">Resultado: ${totalCorrect}/${paradigmasQuestions.length} aciertos (${pct}%)</p>
                <div class="w-full h-3 rounded-full bg-gray-200 mt-3 overflow-hidden">
                    <div class="h-full rounded-full transition-all duration-500" style="width: ${pct}%; background: ${pct >= 75 ? 'var(--accent)' : pct >= 50 ? '#d97706' : '#dc2626'};"></div>
                </div>
                <p class="mt-3 text-sm font-semibold" style="color: ${pct >= 75 ? 'var(--accent)' : pct >= 50 ? '#d97706' : '#dc2626'};">${msg}</p>
            `;
            summary.classList.remove('hidden');
        }

        window.clearParadigmas = function() {
            document.querySelectorAll('.paradigma-radio').forEach(r => r.checked = false);
            document.querySelectorAll('.paradigma-card').forEach(card => {
                card.style.borderColor = 'var(--line)';
                const fb = card.querySelector('.paradigma-feedback');
                fb.classList.add('hidden');
                fb.innerHTML = '';
                card.querySelectorAll('label').forEach(l => { l.style.borderColor = 'var(--line)'; l.style.background = 'white'; });
            });
            document.getElementById('paradigmas-summary').classList.add('hidden');
            document.getElementById('actividad').scrollIntoView({ behavior: 'smooth' });
        }

        // ===== ACTIVIDAD 2: EMPAREJA EL OKR =====
        const okrPairs = [
            { objective: "Mejorar el bienestar y la retención del talento clave en el área comercial.", keyResult: "Reducir la rotación voluntaria del equipo comercial de 18% a 10% en el próximo trimestre." },
            { objective: "Elevar el nivel de engagement y autonomía del equipo de desarrollo.", keyResult: "Alcanzar un puntaje de 4.2/5 en la encuesta de clima laboral en el trimestre." },
            { objective: "Fortalecer la cultura de feedback continuo en toda la organización.", keyResult: "Implementar evaluaciones 360° en el 100% de los equipos de liderazgo durante el semestre." },
            { objective: "Aumentar la productividad del trabajo híbrido sin sacrificar el bienestar.", keyResult: "Reducir el promedio de horas extra semanales reportadas en un 25% en los próximos tres meses." }
        ];

        let selectedObjectiveIndex = null;

        function renderStar() {
            const objectivesContainer = document.getElementById('okr-objectives');
            const keyResultsContainer = document.getElementById('okr-keyresults');
            if (!objectivesContainer || !keyResultsContainer) return;

            const shuffledKeyResults = okrPairs.map((p, i) => ({ text: p.keyResult, originalIndex: i }))
                .sort(() => Math.random() - 0.5);

            objectivesContainer.innerHTML = okrPairs.map((p, i) => `
                <div class="okr-card objective-card p-4 rounded-xl border-2 cursor-pointer transition-all" data-idx="${i}" style="background: var(--surface-soft); border-color: var(--line);"
                    onclick="selectObjective(${i})">
                    <p class="text-xs font-bold uppercase tracking-widest mb-1" style="color: #6c757d;">Objetivo ${i+1}</p>
                    <p class="text-sm font-semibold" style="color: var(--heading);">${p.objective}</p>
                </div>
            `).join('');

            keyResultsContainer.innerHTML = shuffledKeyResults.map((kr) => `
                <div class="okr-card keyresult-card p-4 rounded-xl border-2 cursor-pointer transition-all" data-idx="${kr.originalIndex}" style="background: var(--surface-soft); border-color: var(--line);"
                    onclick="selectKeyResult(${kr.originalIndex})">
                    <p class="text-xs font-bold uppercase tracking-widest mb-1" style="color: #6c757d;">Resultado Clave</p>
                    <p class="text-sm font-semibold" style="color: var(--heading);">${kr.text}</p>
                </div>
            `).join('');
        }

        window.selectObjective = function(index) {
            const card = document.querySelector(`.objective-card[data-idx="${index}"]`);
            if (card.classList.contains('matched')) return;
            selectedObjectiveIndex = index;
            document.querySelectorAll('.objective-card').forEach(c => {
                if (!c.classList.contains('matched')) {
                    c.style.borderColor = 'var(--line)';
                    c.style.background = 'var(--surface-soft)';
                }
            });
            card.style.borderColor = '#17a2b8';
            card.style.background = '#D8EBF8';
            document.getElementById('star-summary').classList.add('hidden');
        }

        window.selectKeyResult = function(index) {
            if (selectedObjectiveIndex === null) {
                showStarSummary('⚠️ Selecciona primero un Objetivo.', 'warning');
                return;
            }
            const keyResultCard = document.querySelector(`.keyresult-card[data-idx="${index}"]`);
            if (keyResultCard.classList.contains('matched')) return;

            const isCorrect = selectedObjectiveIndex === index;
            const objectiveCard = document.querySelector(`.objective-card[data-idx="${selectedObjectiveIndex}"]`);

            if (isCorrect) {
                objectiveCard.classList.add('matched');
                keyResultCard.classList.add('matched');
                objectiveCard.style.borderColor = 'var(--accent)';
                objectiveCard.style.background = '#f0fdf4';
                keyResultCard.style.borderColor = 'var(--accent)';
                keyResultCard.style.background = '#f0fdf4';
                objectiveCard.insertAdjacentHTML('beforeend', '<p class="mt-2 text-xs font-bold" style="color: var(--accent);">✅ Emparejado correctamente</p>');
                keyResultCard.insertAdjacentHTML('beforeend', '<p class="mt-2 text-xs font-bold" style="color: var(--accent);">✅ Emparejado correctamente</p>');
                selectedObjectiveIndex = null;
                document.getElementById('star-summary').classList.add('hidden');
                checkAllMatched();
            } else {
                objectiveCard.style.borderColor = '#dc2626';
                objectiveCard.style.background = '#fef2f2';
                keyResultCard.style.borderColor = '#dc2626';
                keyResultCard.style.background = '#fef2f2';
                showStarSummary('❌ Ese Resultado Clave no corresponde a ese Objetivo. Intenta de nuevo.', 'error');
                setTimeout(() => {
                    if (!objectiveCard.classList.contains('matched')) {
                        objectiveCard.style.borderColor = 'var(--line)';
                        objectiveCard.style.background = 'var(--surface-soft)';
                    }
                    if (!keyResultCard.classList.contains('matched')) {
                        keyResultCard.style.borderColor = 'var(--line)';
                        keyResultCard.style.background = 'var(--surface-soft)';
                    }
                }, 1000);
            }
        }

        function showStarSummary(message, type) {
            const summary = document.getElementById('star-summary');
            const color = type === 'error' ? '#dc2626' : type === 'warning' ? '#d97706' : 'var(--accent)';
            summary.innerHTML = `<p class="text-sm font-semibold" style="color: ${color};">${message}</p>`;
            summary.classList.remove('hidden');
        }

        function checkAllMatched() {
            const total = document.querySelectorAll('.objective-card').length;
            const matched = document.querySelectorAll('.objective-card.matched').length;
            if (total === matched) {
                const summary = document.getElementById('star-summary');
                summary.innerHTML = `
                    <p class="text-lg font-bold" style="color: var(--heading);">¡Felicitaciones! Emparejaste todos los OKRs correctamente.</p>
                    <p class="mt-2 text-sm">Demuestras que entiendes la diferencia entre Objetivos cualitativos y Resultados Clave medibles.</p>
                `;
                summary.classList.remove('hidden');
            }
        }

        window.clearStar = function() {
            selectedObjectiveIndex = null;
            document.getElementById('star-summary').classList.add('hidden');
            renderStar();
            document.getElementById('actividad').scrollIntoView({ behavior: 'smooth' });
        }

        // Renderizar actividades al cargar
        renderStar();
        renderParadigmas();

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

// Motivación vs. Higiene: 2 factores por pantalla.
document.addEventListener('DOMContentLoaded', function () {
  pantallasDeDosPorHijos(document.getElementById('paradigmas-questions'));
});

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

/* ===== Recorrido continuo con Tab entre el menú y la sección (criterio 1 de CINTIA) =====
   Al terminar con Tab los elementos de la sección abierta, el foco pasa a la siguiente
   opción del menú lateral (y de la última vuelve a la primera), en lugar de salir del OVA
   hacia la página de Moodle o la barra de direcciones. Con Mayús+Tab desde el primer
   elemento de la sección, vuelve a la opción del menú de esa sección.
   Plantilla: scripts/accesibilidad/foco-menu.js */
(function () {
    var ENFOCABLES = 'a[href], button:not([disabled]), input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';
    function visible(el) { return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length) && getComputedStyle(el).visibility !== 'hidden'; }
    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Tab' || e.altKey || e.ctrlKey || e.metaKey) return;
        var links = [].filter.call(document.querySelectorAll('.sidebar-link'), visible);
        if (!links.length) return;
        var seccion = document.querySelector('.content-pane.active');
        if (!seccion) return;
        var actual = document.activeElement;
        // Desde la última opción del menú (o el enlace de descarga del PDF, si está debajo),
        // Tab entra a la sección abierta en vez de salir del OVA.
        var menu = [].filter.call(document.querySelectorAll('.sidebar a[href], .sidebar button:not([disabled])'), visible);
        if (!e.shiftKey && actual === (menu[menu.length - 1] || links[links.length - 1])) {
            var dentro = [].filter.call(seccion.querySelectorAll(ENFOCABLES), visible)[0] || seccion.querySelector('h2, h3');
            if (dentro) {
                e.preventDefault();
                if (!dentro.hasAttribute('tabindex') && !dentro.matches(ENFOCABLES)) dentro.setAttribute('tabindex', '-1');
                dentro.focus();
            }
            return;
        }
        if (!actual || !seccion.contains(actual)) return;
        var lista = [].filter.call(seccion.querySelectorAll(ENFOCABLES), visible);
        var enTitulo = actual.hasAttribute('data-foco-titulo');
        var linkActual = links.filter(function (l) { return l.classList.contains('active'); })[0] || links[0];
        if (!e.shiftKey && (lista.length === 0 ? true : actual === lista[lista.length - 1]) && (enTitulo ? lista.length === 0 : true)) {
            e.preventDefault();
            links[(links.indexOf(linkActual) + 1) % links.length].focus();
        } else if (e.shiftKey && (enTitulo || actual === lista[0])) {
            e.preventDefault();
            linkActual.focus();
        }
    });
})();
/* ===== fin del recorrido continuo con Tab ===== */

/* ===== Bordes en alto contraste (criterio 2 de CINTIA) =====
   Complementa la regla de estilos.css que oscurece --line: los bordes tenues que quedan
   (cajas, campos, controles y notas) pasan a #8a96a3, con contraste de 3:1 sobre fondo
   claro como el botón "Anterior" que el equipo pedagógico tomó de modelo, y todos los
   bordes quedan de al menos 2 px. Los colores de selección y de estado no se tocan.
   También revisa lo que el OVA crea después (opciones de la autoevaluación, resultados...).
   Plantilla: scripts/accesibilidad/bordes.js */
(function () {
    var COLOR = '#8a96a3';
    function rgb(c) { var m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) return null; var p = m[1].split(',').map(parseFloat); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; }
    function lum(c) { return [c.r, c.g, c.b].map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce(function (s, v, i) { return s + v * [0.2126, 0.7152, 0.0722][i]; }, 0); }
    function fondo(el) {
        for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
            var f = rgb(getComputedStyle(n).backgroundColor);
            if (f && f.a > 0.5) return f;
        }
        return { r: 255, g: 255, b: 255, a: 1 };
    }
    function contraste(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
    var LADOS = ['top', 'right', 'bottom', 'left'];
    // Franjas gruesas de acento (4 px o más): se usa el color del curso, no el gris, para que no
    // se vean como un borde pesado. Si el color del curso no alcanza 3:1, se usa su tono oscuro.
    function franja(f) {
        var raiz = getComputedStyle(document.getElementById('ova-embed') || document.documentElement);
        var opciones = ['--accent', '--accent-deep'].map(function (v) { return raiz.getPropertyValue(v).trim(); }).filter(Boolean);
        for (var i = 0; i < opciones.length; i++) {
            var prueba = document.createElement('span'); prueba.style.color = opciones[i]; document.body.appendChild(prueba);
            var c = rgb(getComputedStyle(prueba).color); prueba.remove();
            if (c && contraste(c, f) >= 3) return opciones[i];
        }
        return COLOR;
    }
    // Modo «suave» (se activa con --bordes-suaves: 1 en estilos.css del OVA): las cajas blancas que
    // solo agrupan contenido van sin borde y con sombra; lo que se toca o se llena, y las cajas de
    // las actividades, llevan el borde en el color del curso en vez del gris.
    var SUAVE = null;
    function suave() {
        if (SUAVE === null) SUAVE = getComputedStyle(document.getElementById('ova-embed') || document.documentElement).getPropertyValue('--bordes-suaves').trim() === '1';
        return SUAVE;
    }
    var INTERACTIVO = 'a, button, input, select, textarea, label, summary, [tabindex], [onclick], [role="button"]';
    function esContenedor(el, cs) {
        if (el.matches(INTERACTIVO) || el.closest('button, label, a') || cs.cursor === 'pointer') return false;
        var b = rgb(cs.backgroundColor);
        return !!(b && b.a > 0.5 && lum(b) > 0.96 && parseFloat(cs.borderTopLeftRadius) > 0 && el.offsetHeight > 60);
    }
    function revisar(el) {
        if (el.closest('.sidebar, .hero, iframe, svg, .flip-card-front')) return;
        var cs = getComputedStyle(el), f = null;
        if (suave()) {
            if (el.tagName === 'IMG') { if (parseFloat(cs.borderTopWidth) > 0) el.style.setProperty('border', '1px solid #dee2e6', 'important'); return; }
            if (el.closest('.content-pane') && esContenedor(el, cs)) {
                var franjaIzq = parseFloat(cs.borderLeftWidth) >= 4 && cs.borderLeftStyle !== 'none';
                ['top', 'right', 'bottom'].concat(franjaIzq ? [] : ['left']).forEach(function (l) { el.style.setProperty('border-' + l + '-width', '0', 'important'); });
                if (franjaIzq) el.style.setProperty('border-left-color', franja(fondo(el.parentElement || el)), 'important');
                el.style.setProperty('box-shadow', '0 4px 20px rgba(0, 0, 0, 0.09)', 'important');
                return;
            }
        }
        LADOS.forEach(function (lado) {
            var w = parseFloat(cs.getPropertyValue('border-' + lado + '-width'));
            var estilo = cs.getPropertyValue('border-' + lado + '-style');
            if (!w || estilo === 'none' || estilo === 'hidden') return;
            var c = rgb(cs.getPropertyValue('border-' + lado + '-color'));
            if (!c || c.a === 0) return; // borde transparente: es un espacio reservado, no una línea
            f = f || fondo(el.parentElement || el);
            var negro = c.r === c.g && c.g === c.b && c.r < 40; // color por defecto (currentColor): se ve tosco
            if (suave() && c.r === 138 && c.g === 150 && c.b === 163) el.style.setProperty('border-' + lado + '-color', franja(f)); // el gris del modelo pasa al color del curso
            else if (c.a < 1 || negro || contraste(c, f) < 3) el.style.setProperty('border-' + lado + '-color', (w >= 4 || suave()) ? franja(f) : COLOR);
            if (w < 2) el.style.setProperty('border-' + lado + '-width', '2px');
        });
    }
    // Cajas sin borde que solo se distinguen por un fondo claro (preguntas, notas, campos):
    // se les pone el borde del modelo para que no dependan de un cambio de color casi invisible.
    function cajaSinBorde(el) {
        if (el.closest('.sidebar, .hero, iframe, svg, .flip-card-front, .flip-card-back')) return;
        if (!el.closest('.content-pane')) return;
        var cs = getComputedStyle(el);
        if (['top', 'right', 'bottom', 'left'].some(function (l) { return parseFloat(cs.getPropertyValue('border-' + l + '-width')) > 0 && cs.getPropertyValue('border-' + l + '-style') !== 'none'; })) return;
        if (!(parseFloat(cs.borderTopLeftRadius) > 0) || el.offsetHeight < 24) return;
        var b = rgb(cs.backgroundColor);
        if (!b || b.a < 0.5 || lum(b) < 0.6) return; // sin fondo propio, o de color fuerte (botón principal)
        var f = fondo(el.parentElement || el);
        if (contraste(b, f) < 1.02) return; // mismo fondo que lo que la rodea: no es una caja
        el.style.setProperty('border', '2px solid ' + (suave() ? franja(f) : COLOR));
    }
    // Modo suave: el verde institucional (--accent) se conserva en títulos grandes, franjas y bordes;
    // el texto pequeño en ese verde y los botones verdes con letra blanca pasan al verde oscuro de la
    // plantilla (--accent-deep), para llegar a 4.5:1 en texto normal.
    var VERDES = null;
    function verdes() {
        if (VERDES) return VERDES;
        var raiz = getComputedStyle(document.getElementById('ova-embed') || document.documentElement);
        var conv = function (v) { var s = document.createElement('span'); s.style.color = v; document.body.appendChild(s); var c = rgb(getComputedStyle(s).color); s.remove(); return c; };
        var a = raiz.getPropertyValue('--accent').trim(), d = raiz.getPropertyValue('--accent-deep').trim();
        VERDES = { accent: a && conv(a), deep: d, deepRgb: d && conv(d) };
        return VERDES;
    }
    function igual(a, b) { return a && b && Math.abs(a.r - b.r) < 2 && Math.abs(a.g - b.g) < 2 && Math.abs(a.b - b.b) < 2; }
    function verdeTexto(el) {
        if (!suave() || el.closest('.sidebar, .hero, svg')) return;
        var v = verdes(); if (!v.accent || !v.deep) return;
        var cs = getComputedStyle(el);
        var tieneTexto = [].some.call(el.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); });
        var b = rgb(cs.backgroundColor);
        if (b && b.a > 0.5 && igual(b, v.accent)) { // botón o etiqueta verde con letra clara
            var c0 = rgb(cs.color); if (c0 && lum(c0) > 0.8) ajustar(el, 'background-color', v.deep);
            return;
        }
        if (!tieneTexto) return;
        var fs = parseFloat(cs.fontSize), fw = parseInt(cs.fontWeight, 10);
        var minimo = (fs >= 24 || (fs >= 18.66 && fw >= 700)) ? 3 : 4.5;
        var c = rgb(cs.color), f = fondo(el);
        if (!c || c.a < 1 || degradado(el) || contraste(c, f) >= minimo) return;
        if (igual(c, v.accent) && contraste(v.deepRgb, f) >= minimo) { ajustar(el, 'color', v.deep); return; }
        // Otros colores de texto que no alcanzan: el mismo tono, un poco más oscuro, hasta cumplir.
        for (var k = 0.9; k > 0.2; k -= 0.05) {
            var o = { r: Math.round(c.r * k), g: Math.round(c.g * k), b: Math.round(c.b * k) };
            if (contraste(o, f) >= minimo) { ajustar(el, 'color', 'rgb(' + o.r + ', ' + o.g + ', ' + o.b + ')'); return; }
        }
    }
    function ajustar(el, prop, valor) { // guarda el valor original del autor para poder restaurarlo si cambia el estado
        var clave = 'data-orig-' + prop;
        if (!el.hasAttribute(clave)) el.setAttribute(clave, el.style.getPropertyValue(prop) + '|' + el.style.getPropertyPriority(prop));
        el.style.setProperty(prop, valor, 'important');
    }
    function restaurar(el) {
        ['color', 'background-color'].forEach(function (prop) {
            var clave = 'data-orig-' + prop; if (!el.hasAttribute(clave)) return;
            var o = el.getAttribute(clave).split('|'); el.removeAttribute(clave);
            if (o[0]) el.style.setProperty(prop, o[0], o[1]); else el.style.removeProperty(prop);
        });
    }
    function degradado(el) {
        for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
            var s = getComputedStyle(n);
            if (s.backgroundImage && s.backgroundImage.indexOf('gradient') >= 0) return true;
            var b = rgb(s.backgroundColor); if (b && b.a > 0.5) return false;
        }
        return false;
    }
    function todo(raiz) {
        if (!raiz || raiz.nodeType !== 1) return;
        revisar(raiz); cajaSinBorde(raiz); verdeTexto(raiz);
        raiz.querySelectorAll('*').forEach(function (el) { revisar(el); cajaSinBorde(el); verdeTexto(el); });
    }
    function iniciar() {
        var raiz = document.getElementById('ova-embed') || document.body;
        todo(raiz);
        var pendientes = [], programado = false;
        new MutationObserver(function (cambios) {
            cambios.forEach(function (c) {
                if (c.type === 'attributes') { if (suave() && c.target.nodeType === 1 && c.target.closest('.content-pane')) { restaurar(c.target); pendientes.push(c.target); } return; }
                c.addedNodes.forEach(function (n) { if (n.nodeType === 1) pendientes.push(n); });
            });
            if (programado || !pendientes.length) return;
            programado = true;
            requestAnimationFrame(function () { var l = pendientes; pendientes = []; programado = false; l.forEach(todo); });
        }).observe(raiz, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); // en modo suave, también cuando cambia el estado (pasos, opciones)
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
/* ===== fin de los bordes en alto contraste ===== */
