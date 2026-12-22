/* Interacciones del OVA gthdo-pobh-u02-t05. */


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
                question: "Una organización solo implementa actividades recreativas (viernes de integración, gimnasio) para mejorar el bienestar de sus colaboradores, pero no evidencia cambios en el compromiso ni el desempeño. Desde la perspectiva del Modelo PERMA, ¿cuál es la explicación más adecuada?",
                options: [
                    { value: "a", text: "El bienestar depende exclusivamente de factores extrínsecos como el ocio, por lo que basta con aumentar la frecuencia de las actividades.", feedback: "Incorrecto. El Modelo PERMA no reduce el bienestar a factores extrínsecos recreativos; aumentar su frecuencia no activa los demás pilares del modelo." },
                    { value: "b", text: "El enfoque recreativo aislado no aborda los cinco pilares estructurales del bienestar (P-E-R-M-A), como el sentido de propósito o el compromiso profundo, que requieren intervenciones más integrales.", feedback: "Correcto. El Modelo PERMA plantea que el bienestar es multidimensional y estructural; las actividades recreativas pueden aportar al pilar de emociones positivas, pero sin intervenciones que también fortalezcan el compromiso, los vínculos, el propósito y el logro, el impacto será superficial y no sostenible." },
                    { value: "c", text: "El Modelo PERMA no aplica a organizaciones que ya realizan actividades de bienestar.", feedback: "Incorrecto. El modelo aplica a cualquier organización; el punto no es si existen actividades, sino si abordan los cinco pilares de forma integral." },
                    { value: "d", text: "La falta de resultados indica que el Modelo PERMA es principalmente teórico y difícil de aplicar en contextos reales.", feedback: "Incorrecto. El caso no evidencia una limitación del modelo, sino una aplicación parcial de este por parte de la organización." }
                ],
                correct: "b"
            },
            {
                question: "El área de Talento Humano de una empresa colombiana diseña una \"Ruta de la Felicidad\" que incluye bonos de gimnasio, día libre en cumpleaños y capacitaciones. Sin embargo, la rotación voluntaria no disminuye. ¿Cuál es la razón más probable, según el enfoque de salario emocional visto en el contenido?",
                options: [
                    { value: "a", text: "Los beneficios ofrecidos no son suficientes en cantidad; se necesita aumentar el número de incentivos no monetarios.", feedback: "Incorrecto. El problema no es la cantidad de beneficios, sino que estén desconectados de las necesidades reales del colaborador y su entorno." },
                    { value: "b", text: "La Ruta no considera el equilibrio vida-trabajo ni el impacto en el núcleo familiar del colaborador, ni políticas de equidad, elementos clave para que el salario emocional impacte la retención.", feedback: "Correcto. El contenido señala que el diseño debe ser inclusivo con el núcleo familiar e integrar equidad y diversidad; sin estos elementos, la Ruta de la Felicidad pierde impacto en la retención." },
                    { value: "c", text: "El salario emocional únicamente sustituye los bonos económicos, por lo que la empresa debería enfocarse en aumentar los salarios.", feedback: "Incorrecto. El salario emocional complementa, no sustituye, la compensación económica." },
                    { value: "d", text: "La rotación voluntaria depende exclusivamente de factores externos al control de la organización, como el mercado laboral.", feedback: "Incorrecto. El contenido enfatiza que las organizaciones pueden reducir la rotación voluntaria mediante estrategias internas bien diseñadas." }
                ],
                correct: "b"
            },
            {
                question: "Una empresa permite el teletrabajo total, pero sus líderes continúan enviando mensajes y solicitando entregas fuera del horario laboral, generando agotamiento en los equipos. ¿Qué elemento del contenido explica mejor esta situación?",
                options: [
                    { value: "a", text: "El teletrabajo, por definición, ya garantiza la autonomía real y la desconexión digital de los colaboradores.", feedback: "Incorrecto. El contenido distingue entre \"teletrabajo\" como modalidad y \"autonomía real\" como práctica cultural; tener la modalidad remota no garantiza, por sí sola, la desconexión digital." },
                    { value: "b", text: "La flexibilidad real requiere protocolos culturales explícitos de desconexión digital, más allá de la modalidad de trabajo remoto en sí misma.", feedback: "Correcto. Hacia 2026 la flexibilidad exige protocolos culturales explícitos —no solo la modalidad remota— que eviten mensajes fuera de horario salvo emergencias reales." },
                    { value: "c", text: "El agotamiento se debe únicamente a la carga de trabajo, sin relación con las prácticas de comunicación fuera de horario.", feedback: "Incorrecto. El contenido identifica la falta de protocolos de desconexión digital como un factor directo de estrés crónico y burnout." },
                    { value: "d", text: "La presencialidad estratégica es incompatible con el teletrabajo, por lo que la empresa debería eliminar la modalidad remota.", feedback: "Incorrecto. El contenido presenta la presencialidad estratégica y el teletrabajo como complementarios, no excluyentes." }
                ],
                correct: "b"
            },
            {
                question: "Un especialista en Talento Humano debe presentar ante la gerencia un plan de mejora de clima laboral, pero solo cuenta con presupuesto limitado para una sola iniciativa. ¿Cuál sería la decisión más alineada con el enfoque integral visto en esta guía?",
                options: [
                    { value: "a", text: "Priorizar exclusivamente una actividad recreativa masiva, ya que genera visibilidad inmediata ante la organización.", feedback: "Incorrecto. Una actividad aislada, aunque visible, no aborda el carácter estructural del bienestar que exige el Modelo PERMA." },
                    { value: "b", text: "Diseñar una intervención acotada pero que combine al menos un elemento de PERMA, uno de salario emocional/Ruta de la Felicidad y un protocolo de desconexión digital, sustentada en indicadores.", feedback: "Correcto. El enfoque integral del contenido sugiere combinar los tres ejes de forma articulada y basada en evidencia, incluso con recursos limitados." },
                    { value: "c", text: "Enfocar todo el presupuesto en la medición del clima laboral, sin implementar ninguna acción de mejora este periodo.", feedback: "Incorrecto. Medir sin intervenir no genera mejoras; el plan de mejora requiere diagnóstico y acción." },
                    { value: "d", text: "Replicar exactamente un plan de bienestar de otra empresa del sector, sin adaptarlo a los indicadores propios de la organización.", feedback: "Incorrecto. Replicar sin adaptar ignora el diagnóstico propio de la organización, principio central del diseño de planes de mejora basados en datos." }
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
            q.options.forEach(opt => {
                const btn = document.createElement('button');
                btn.className = 'quiz-option';
                btn.setAttribute('role', 'radio');
                btn.setAttribute('aria-checked', userAnswers[currentQuestion] === opt.value ? 'true' : 'false');
                btn.textContent = opt.text;
                btn.dataset.value = opt.value;
                if (userAnswers[currentQuestion] === opt.value) {
                    btn.classList.add('selected');
                }
                btn.addEventListener('click', () => {
                    userAnswers[currentQuestion] = opt.value;
                    if (quizMessage) quizMessage.textContent = '';
                    document.querySelectorAll('.quiz-option').forEach(b => { b.classList.remove('selected'); b.setAttribute('aria-checked', 'false'); });
                    btn.classList.add('selected');
                    btn.setAttribute('aria-checked', 'true');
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
            // Validate that current question is answered (inline message, no popup)
            if (!userAnswers[currentQuestion]) {
                if (quizMessage) quizMessage.textContent = 'Por favor selecciona una respuesta antes de continuar.';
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

                reviewHTML += `
                    <div class="p-4 rounded-lg" style="background: ${isCorrect ? 'var(--surface-soft)' : 'var(--surface)'}; border: 1px solid ${isCorrect ? 'var(--accent)' : 'var(--line)'};">
                        <p class="font-bold" style="color: var(--heading);">Pregunta ${i + 1}</p>
                        <p class="mt-2 text-sm" style="color: var(--text);">${q.question}</p>
                        <p class="mt-2 text-sm" style="color: var(--text);"><strong>Tu respuesta:</strong> ${userOption ? userOption.text : 'Sin respuesta'}</p>
                        <p class="mt-2 text-sm" style="color: ${isCorrect ? 'var(--accent)' : '#dc2626'};">${userOption ? userOption.feedback : ''}</p>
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

        // ===== ACTIVIDAD: DISEÑA TU RUTA DE BIENESTAR (wizard de 5 pasos) =====
        const actSteps = [
            {
                label: "Diagnóstico",
                prompt: "A partir de los indicadores del caso (o de los de tu propia organización), interpreta los datos e identifica en qué pilar del Modelo PERMA (P-E-R-M-A) hay mayor debilidad. Justifica tu lectura.",
                maxLength: 500
            },
            {
                label: "Diseño de acciones",
                prompt: "Propón 3 acciones concretas de mejora, una por cada eje trabajado en el contenido (Modelo PERMA; salario emocional / Ruta de la Felicidad; flexibilidad real y desconexión digital). Indica responsable y tiempo estimado para cada una.",
                maxLength: 700
            },
            {
                label: "Protocolo de desconexión digital",
                prompt: "Redacta, en máximo 5 líneas, un mini-protocolo de desconexión digital aplicable al equipo del caso.",
                maxLength: 400
            },
            {
                label: "Justificación con evidencia (cita en formato APA)",
                prompt: "Sustenta tus acciones citando en formato APA al menos una fuente teórica de las referencias del curso, complementada con un dato o benchmark del sector.",
                maxLength: 500
            },
            {
                label: "Indicador de éxito y proyección de impacto",
                prompt: "Propón una métrica cuantificable (ej. reducción % de rotación voluntaria, mejora en eNPS) y justifica la meta, proyectando el impacto esperado a 6 meses.",
                maxLength: 400
            }
        ];

        // Caso de partida: caso propio opcional del estudiante
        const DEFAULT_CASE_TEXT = 'Caso de referencia — Absentismo por salud mental: 21% (meta 10%). Rotación voluntaria: 27% (meta 12%). eNPS: +8 (meta +30). Mensajes fuera de horario: frecuentes (meta: solo emergencias). Voz del colaborador: "Me gusta mi equipo, pero siempre estoy pendiente del celular incluso los fines de semana. Ya no sé cuándo termina mi jornada."';
        const customCaseInput = document.getElementById('customCaseInput');
        const customCaseCounter = document.getElementById('customCaseCounter');

        function updateCounter(inputEl, counterEl, max) {
            if (!inputEl || !counterEl) return;
            const len = inputEl.value.length;
            counterEl.textContent = `${len}/${max} caracteres`;
            counterEl.style.color = len >= max ? '#dc2626' : '#6c757d';
        }

        if (customCaseInput) {
            customCaseInput.addEventListener('input', () => updateCounter(customCaseInput, customCaseCounter, 600));
            updateCounter(customCaseInput, customCaseCounter, 600);
        }

        // Autodiagnóstico interactivo PERMA + asistente (reglas pedagógicas, no llamada externa)
        const PERMA_PILLARS = [
            { key: 'P', name: 'Emociones positivas' },
            { key: 'E', name: 'Compromiso' },
            { key: 'R', name: 'Vínculos' },
            { key: 'M', name: 'Propósito' },
            { key: 'A', name: 'Logro' }
        ];
        const PERMA_TIPS = {
            P: 'Diseña micro-momentos de reconocimiento y gratitud en las reuniones de equipo antes de escalar a beneficios recreativos costosos.',
            E: 'Revisa el nivel de autonomía y desafío intelectual en las tareas asignadas; rediseña al menos una responsabilidad clave (Job Crafting) para generar mayor involucramiento.',
            R: 'Evalúa la calidad —no solo la frecuencia— de los espacios de interacción; prioriza formatos de conexión genuina (mentorías cruzadas) sobre eventos masivos.',
            M: 'Conecta explícitamente las tareas operativas con el propósito organizacional; una sesión sobre el "para qué" del rol puede fortalecer este pilar más que un incentivo monetario.',
            A: 'Introduce hitos visibles de progreso y reconocimiento de logros intermedios, no solo metas anuales; el reconocimiento oportuno sostiene mejor la motivación que el diferido.'
        };
        let permaValues = { P: 3, E: 3, R: 3, M: 3, A: 3 };
        const permaSlidersEl = document.getElementById('permaSliders');
        const permaWeakestEl = document.getElementById('permaWeakest');
        const permaSuggestionEl = document.getElementById('permaSuggestion');

        function renderPermaSliders() {
            if (!permaSlidersEl) return;
            permaSlidersEl.innerHTML = PERMA_PILLARS.map(p => `
                <div>
                    <div class="flex justify-between text-xs font-semibold mb-1" style="color: var(--text);">
                        <span>${p.key} — ${p.name}</span>
                        <span id="permaVal${p.key}">${permaValues[p.key]}/5</span>
                    </div>
                    <input type="range" min="1" max="5" step="1" value="${permaValues[p.key]}" data-pillar="${p.key}" class="perma-slider" style="width: 100%; accent-color: var(--accent);">
                </div>
            `).join('');
            permaSlidersEl.querySelectorAll('.perma-slider').forEach(sl => {
                sl.addEventListener('input', () => {
                    permaValues[sl.dataset.pillar] = parseInt(sl.value, 10);
                    const valEl = document.getElementById('permaVal' + sl.dataset.pillar);
                    if (valEl) valEl.textContent = sl.value + '/5';
                    updatePermaAssistant();
                });
            });
        }

        function updatePermaAssistant() {
            if (!permaWeakestEl) return;
            const min = Math.min(...Object.values(permaValues));
            const weakest = PERMA_PILLARS.filter(p => permaValues[p.key] === min);
            permaWeakestEl.textContent = weakest.map(p => `${p.key} — ${p.name}`).join(' y ') + ` (puntaje ${min}/5)`;
            permaSuggestionEl.textContent = weakest.map(p => PERMA_TIPS[p.key]).join(' ');
        }

        function getPermaSummaryText() {
            const lines = PERMA_PILLARS.map(p => `${p.key} (${p.name}): ${permaValues[p.key]}/5`);
            return `Autodiagnóstico PERMA (interactivo)\n${lines.join('\n')}\nPilar(es) más débil(es): ${permaWeakestEl ? permaWeakestEl.textContent : ''}\nSugerencia del asistente: ${permaSuggestionEl ? permaSuggestionEl.textContent : ''}`;
        }

        renderPermaSliders();
        updatePermaAssistant();

        let actStep = 0;
        let actAnswers = {};
        const actStepBox = document.getElementById('actStepBox');
        const actStepPrompt = document.getElementById('actStepPrompt');
        const actStepLabel = document.getElementById('actStepLabel');
        const actStepInput = document.getElementById('actStepInput');
        const actStepTitle = document.getElementById('actStepTitle');
        const actProgressBar = document.getElementById('actProgressBar');
        const actPrev = document.getElementById('actPrev');
        const actNext = document.getElementById('actNext');
        const actMessage = document.getElementById('actMessage');
        const actResults = document.getElementById('actResults');
        const actReview = document.getElementById('actReview');
        const actRestart = document.getElementById('actRestart');
        const actCopy = document.getElementById('actCopy');
        const actCopyMsg = document.getElementById('actCopyMsg');
        const actStepCounter = document.getElementById('actStepCounter');
        const actDownloadBtn = document.getElementById('actDownloadBtn');
        const actDownloadMenu = document.getElementById('actDownloadMenu');
        const actDownloadWord = document.getElementById('actDownloadWord');
        const actDownloadTxt = document.getElementById('actDownloadTxt');

        function renderActStep() {
            if (!actStepBox) return;
            const s = actSteps[actStep];
            actStepTitle.textContent = `Paso ${actStep + 1} de ${actSteps.length} — ${s.label}`;
            actProgressBar.style.width = `${((actStep + 1) / actSteps.length) * 100}%`;
            actStepPrompt.textContent = s.prompt;
            actStepLabel.textContent = s.label;
            actStepInput.value = actAnswers[actStep] || '';
            actStepInput.setAttribute('maxlength', s.maxLength);
            updateCounter(actStepInput, actStepCounter, s.maxLength);
            actMessage.textContent = '';

            actPrev.disabled = actStep === 0;
            actNext.textContent = actStep === actSteps.length - 1 ? 'Ver mi Ruta de Bienestar' : 'Siguiente';
        }

        function getCaseText() {
            const custom = customCaseInput ? customCaseInput.value.trim() : '';
            return custom ? `Caso propio del estudiante: ${custom}` : DEFAULT_CASE_TEXT;
        }

        function showActResults() {
            actAnswers[actStep] = actStepInput.value.trim();

            let reviewHTML = `
                <div class="p-3 rounded-lg" style="background: var(--surface-soft); border: 1px solid var(--line);">
                    <p class="font-bold text-sm" style="color: var(--heading);">0. Caso utilizado</p>
                    <p class="text-xs mt-2 whitespace-pre-wrap" style="color: var(--text);">${getCaseText().replace(/</g, '&lt;')}</p>
                </div>
                <div class="p-3 rounded-lg" style="background: var(--surface-soft); border: 1px solid var(--line);">
                    <p class="font-bold text-sm" style="color: var(--heading);">0.5 Autodiagnóstico PERMA (interactivo)</p>
                    <p class="text-xs mt-2 whitespace-pre-wrap" style="color: var(--text);">${getPermaSummaryText().replace(/</g, '&lt;')}</p>
                </div>
            `;
            actSteps.forEach((s, i) => {
                const answer = actAnswers[i] || 'Sin respuesta';
                reviewHTML += `
                    <div class="p-3 rounded-lg" style="background: var(--surface-soft); border: 1px solid var(--line);">
                        <p class="font-bold text-sm" style="color: var(--heading);">${i + 1}. ${s.label}</p>
                        <p class="text-xs mt-2 whitespace-pre-wrap" style="color: var(--text);">${answer.replace(/</g, '&lt;')}</p>
                    </div>
                `;
            });

            actReview.innerHTML = reviewHTML;
            actResults.classList.remove('hidden');
            actStepBox.parentElement.classList.add('hidden');
            actResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        function goActNext() {
            const value = actStepInput.value.trim();
            if (!value) {
                actMessage.textContent = 'Escribe tu respuesta antes de continuar.';
                return;
            }
            actAnswers[actStep] = value;

            if (actStep < actSteps.length - 1) {
                actStep++;
                renderActStep();
            } else {
                showActResults();
            }
        }

        function goActPrev() {
            actAnswers[actStep] = actStepInput.value.trim();
            if (actStep > 0) {
                actStep--;
                renderActStep();
            }
        }

        function restartAct() {
            actStep = 0;
            actAnswers = {};
            permaValues = { P: 3, E: 3, R: 3, M: 3, A: 3 };
            renderPermaSliders();
            updatePermaAssistant();
            actResults.classList.add('hidden');
            actStepBox.parentElement.classList.remove('hidden');
            actCopyMsg.textContent = '';
            renderActStep();
            document.getElementById('actividad').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        function buildSummaryText() {
            const lines = actSteps.map((s, i) => `${i + 1}. ${s.label}\n${actAnswers[i] || 'Sin respuesta'}`);
            return `Ruta de Bienestar — Plan de mejora de clima laboral\nTema 5 — Psicología Organizacional y Bienestar Humano\n\n0. Caso utilizado\n${getCaseText()}\n\n0.5 ${getPermaSummaryText()}\n\n${lines.join('\n\n')}`;
        }

        function copyActSummary() {
            const summary = buildSummaryText();
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(summary).then(() => {
                    actCopyMsg.textContent = 'Resumen copiado al portapapeles.';
                }).catch(() => {
                    actCopyMsg.textContent = 'No se pudo copiar automáticamente; selecciona y copia el texto manualmente.';
                });
            } else {
                actCopyMsg.textContent = 'Tu navegador no permite copiar automáticamente; selecciona y copia el texto manualmente.';
            }
        }

        function escapeHtmlForDoc(str) {
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/\n/g, '<br>');
        }

        function downloadBlob(content, filename, mime) {
            const blob = new Blob([content], { type: mime });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }

        function downloadActTxt() {
            downloadBlob(buildSummaryText(), 'Ruta-de-Bienestar-Tema5.txt', 'text/plain;charset=utf-8');
            if (actDownloadMenu) actDownloadMenu.classList.add('hidden');
        }

        function downloadActWord() {
            const parts = [
                '<h1 style="color:#3d6a3a;">Ruta de Bienestar — Plan de mejora de clima laboral</h1>',
                '<p><em>Tema 5 — Psicología Organizacional y Bienestar Humano</em></p>',
                `<h2>0. Caso utilizado</h2><p>${escapeHtmlForDoc(getCaseText())}</p>`,
                `<h2>0.5 Autodiagnóstico PERMA (interactivo)</h2><p>${escapeHtmlForDoc(getPermaSummaryText())}</p>`
            ];
            actSteps.forEach((s, i) => {
                parts.push(`<h2>${i + 1}. ${escapeHtmlForDoc(s.label)}</h2><p>${escapeHtmlForDoc(actAnswers[i] || 'Sin respuesta')}</p>`);
            });
            const htmlDoc = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head><meta charset='utf-8'><title>Ruta de Bienestar</title></head>
<body style="font-family: Calibri, Arial, sans-serif; font-size: 11pt;">${parts.join('')}</body></html>`;
            downloadBlob(htmlDoc, 'Ruta-de-Bienestar-Tema5.doc', 'application/msword');
            if (actDownloadMenu) actDownloadMenu.classList.add('hidden');
        }

        if (actNext) actNext.addEventListener('click', goActNext);
        if (actPrev) actPrev.addEventListener('click', goActPrev);
        if (actRestart) actRestart.addEventListener('click', restartAct);
        if (actCopy) actCopy.addEventListener('click', copyActSummary);
        if (actStepInput) actStepInput.addEventListener('input', () => {
            actMessage.textContent = '';
            updateCounter(actStepInput, actStepCounter, actSteps[actStep].maxLength);
        });

        if (actDownloadBtn) {
            actDownloadBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isHidden = actDownloadMenu.classList.contains('hidden');
                actDownloadMenu.classList.toggle('hidden');
                actDownloadBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
            });
            document.addEventListener('click', () => {
                actDownloadMenu.classList.add('hidden');
                actDownloadBtn.setAttribute('aria-expanded', 'false');
            });
            actDownloadMenu.addEventListener('click', (e) => e.stopPropagation());
        }
        if (actDownloadWord) actDownloadWord.addEventListener('click', downloadActWord);
        if (actDownloadTxt) actDownloadTxt.addEventListener('click', downloadActTxt);

        renderActStep();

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
