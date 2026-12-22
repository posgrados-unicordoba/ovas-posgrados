/* Interacciones del OVA gthdo-pobh-u03-t04. */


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
                question: "La resistencia al cambio surge principalmente de...",
                options: [
                    { value: "a", text: "Un exceso de información clara y oportuna sobre el cambio.", explicacion: "No es la respuesta. La información clara y oportuna reduce la resistencia; lo que la alimenta es la incertidumbre y la falta de comunicación." },
                    { value: "b", text: "La desconfianza en los líderes o la falta de destreza ante lo nuevo.", explicacion: "Correcto. La resistencia suele nacer de la desconfianza hacia quienes lideran el cambio o del temor a no tener las habilidades que exige lo nuevo." },
                    { value: "c", text: "La alta participación de los empleados en el codiseño del cambio.", explicacion: "No es la respuesta. Participar en el codiseño genera apropiación del cambio y disminuye la resistencia." }
                ],
                correct: "b"
            },
            {
                question: "¿Cuál de las siguientes técnicas es efectiva para mitigar la resistencia al cambio?",
                options: [
                    { value: "a", text: "Aplicar capacitación obligatoria inmediata sin consulta previa.", explicacion: "No es la respuesta. Imponer la capacitación sin consultar suele aumentar la resistencia, porque las personas sienten que el cambio se les impone." },
                    { value: "b", text: "Establecer reglas diferentes según el área para ganar tiempo.", explicacion: "No es la respuesta. Reglas distintas por área rompen la justicia procedimental y generan percepción de inequidad." },
                    { value: "c", text: "Participación activa, justicia procedimental y comunicación bilateral.", explicacion: "Correcto. Involucrar a las personas, aplicar procedimientos justos y comunicar en doble vía son las técnicas que más reducen la resistencia." }
                ],
                correct: "c"
            },
            {
                question: "Según Amy Edmondson, la Seguridad Psicológica se define como un clima donde...",
                options: [
                    { value: "a", text: "No se exige ambición ni se persiguen resultados exigentes.", explicacion: "No es la respuesta. La Seguridad Psicológica no es complacencia: Edmondson la combina con estándares altos de desempeño." },
                    { value: "b", text: "Los equipos pueden admitir errores o desafiar supuestos sin ser penalizados.", explicacion: "Correcto. Edmondson la define como la creencia compartida de que el equipo es seguro para asumir riesgos interpersonales: preguntar, admitir errores o disentir sin castigo." },
                    { value: "c", text: "Se evita toda discusión para mantener la armonía del grupo.", explicacion: "No es la respuesta. Evitar la discusión es lo contrario: en un clima seguro las personas se atreven a desafiar ideas." }
                ],
                correct: "b"
            },
            {
                question: "¿Qué actitud del líder fomenta más efectivamente la Seguridad Psicológica en un equipo?",
                options: [
                    { value: "a", text: "Demostrar vulnerabilidad sobre sus propias necesidades de aprendizaje.", explicacion: "Correcto. Cuando el líder reconoce lo que no sabe y pide aportes, muestra que equivocarse y preguntar es aceptable, y eso fomenta la Seguridad Psicológica." },
                    { value: "b", text: "Mostrar siempre tener la respuesta correcta ante cualquier problema.", explicacion: "No es la respuesta. Un líder que aparenta saberlo todo desalienta las preguntas y oculta los errores del equipo." },
                    { value: "c", text: "Penalizar los errores para presionar el mejor desempeño continuo.", explicacion: "No es la respuesta. Castigar los errores hace que el equipo los oculte; es lo opuesto a la Seguridad Psicológica." }
                ],
                correct: "a"
            },
            {
                question: "Según el contenido del Tema 4, la orquestación humano-agente en 2026 podría liberar hasta...",
                options: [
                    { value: "a", text: "Un 10% del tiempo de los colaboradores.", explicacion: "No es la respuesta. El contenido del tema habla de una liberación mayor del tiempo de los colaboradores." },
                    { value: "b", text: "Un 25% del tiempo de los colaboradores.", explicacion: "Correcto. Según el Tema 4, integrar agentes de IA que comparten objetivos con las personas puede liberar hasta un 25% del tiempo para tareas de valor estratégico." },
                    { value: "c", text: "Un 50% del tiempo de los colaboradores.", explicacion: "No es la respuesta. La cifra que presenta el tema es menor: hasta un 25% del tiempo." }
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
                        ${userOption && userOption.explicacion ? `<p class="mt-2 text-sm" style="color: var(--text);">${userOption.explicacion}</p>` : ''}
                        ${!isCorrect && correctOption.explicacion ? `<p class="mt-1 text-sm" style="color: var(--text);">${correctOption.explicacion}</p>` : ''}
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

        // ===== ACTIVIDAD: STEPPER + PLANTILLAS =====
        const actFieldIds = ['casePropioText','res1','res2','res3','safe1','safe2','safe3','ai1','ai2','ai3','actReviewPrompt'];
        const ACT_KEY = 'ova_tema4_actividad';
        const actStepLabels = ['Personaje', 'Diagnóstico', 'Guion de conversación', 'Orquestación'];
        const actSteps = document.querySelectorAll('.act-step');
        const actStepTitle = document.getElementById('actStepTitle');
        const actProgressBar = document.getElementById('actProgressBar');
        const actPrev = document.getElementById('actPrev');
        const actNext = document.getElementById('actNext');
        let actCurrentStep = 0;

        const actExportWrap = document.getElementById('actExportWrap');

        function renderActStep() {
            actSteps.forEach((s, i) => s.classList.toggle('hidden', i !== actCurrentStep));
            actStepTitle.textContent = `Paso ${actCurrentStep + 1} de ${actSteps.length} — ${actStepLabels[actCurrentStep]}`;
            actProgressBar.style.width = `${((actCurrentStep + 1) / actSteps.length) * 100}%`;
            actPrev.disabled = actCurrentStep === 0;
            actNext.textContent = actCurrentStep === actSteps.length - 1 ? 'Guardar y finalizar' : 'Siguiente';
            if (actExportWrap) {
                if (actCurrentStep === actSteps.length - 1) { actExportWrap.classList.remove('hidden'); actExportWrap.style.display = 'inline-block'; }
                else { actExportWrap.classList.add('hidden'); actExportWrap.style.display = 'none'; }
            }
        }

        if (actPrev) actPrev.addEventListener('click', () => {
            if (actCurrentStep > 0) { actCurrentStep--; renderActStep(); document.getElementById('actividad').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        });

        if (actNext) actNext.addEventListener('click', () => {
            if (actCurrentStep < actSteps.length - 1) {
                saveActData();
                actCurrentStep++;
                renderActStep();
                document.getElementById('actividad').scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                saveActData();
            }
        });

        // Toggle caso propio
        const useCasePropio = document.getElementById('useCasePropio');
        const casePropioBox = document.getElementById('casePropioBox');
        if (useCasePropio) {
            useCasePropio.addEventListener('change', function() {
                casePropioBox.classList.toggle('hidden', !this.checked);
            });
        }

        // Load saved data
        function loadActData() {
            try {
                const saved = JSON.parse(localStorage.getItem(ACT_KEY));
                if (!saved) return;
                actFieldIds.forEach(id => {
                    const el = document.getElementById(id);
                    if (el && saved[id]) el.value = saved[id];
                });
                if (saved._usePropio && useCasePropio) {
                    useCasePropio.checked = true;
                    casePropioBox.classList.remove('hidden');
                }
                if (saved._personaje) {
                    const r = document.querySelector(`input[name="actPersonaje"][value="${saved._personaje}"]`);
                    if (r) r.checked = true;
                }
            } catch(e) {}
        }

        // Save data
        function saveActData() {
            const data = {};
            actFieldIds.forEach(id => {
                const el = document.getElementById(id);
                if (el) data[id] = el.value;
            });
            if (useCasePropio) data._usePropio = useCasePropio.checked;
            const personajeSel = document.querySelector('input[name="actPersonaje"]:checked');
            if (personajeSel) data._personaje = personajeSel.value;
            localStorage.setItem(ACT_KEY, JSON.stringify(data));
            const msg = document.getElementById('actSaveMsg');
            if (msg) {
                msg.textContent = '✓ Guardado';
                setTimeout(() => { msg.textContent = ''; }, 3000);
            }
        }

        const actSave = document.getElementById('actSave');
        if (actSave) actSave.addEventListener('click', saveActData);

        // Clear data
        const actClear = document.getElementById('actClear');
        if (actClear) actClear.addEventListener('click', () => {
            actFieldIds.forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
            if (useCasePropio) { useCasePropio.checked = false; casePropioBox.classList.add('hidden'); }
            document.querySelectorAll('input[name="actPersonaje"]').forEach(r => r.checked = false);
            const defaultPersonaje = document.querySelector('input[name="actPersonaje"][value="ana"]');
            if (defaultPersonaje) defaultPersonaje.checked = true;
            localStorage.removeItem(ACT_KEY);
            document.querySelectorAll('.char-count').forEach(c => c.textContent = '0');
            actCurrentStep = 0;
            renderActStep();
            const msg = document.getElementById('actSaveMsg');
            if (msg) { msg.textContent = '✓ Limpiado'; setTimeout(() => { msg.textContent = ''; }, 3000); }
            document.getElementById('actividad').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });

        // Export dropdown toggle
        const actExportBtn = document.getElementById('actExportBtn');
        const actExportMenu = document.getElementById('actExportMenu');
        if (actExportBtn && actExportMenu) {
            actExportBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                actExportMenu.classList.toggle('hidden');
            });
            document.addEventListener('click', () => actExportMenu.classList.add('hidden'));
            actExportMenu.addEventListener('click', () => actExportMenu.classList.add('hidden'));
        }

        // Character counters
        document.querySelectorAll('.act-field').forEach(ta => {
            const counter = document.querySelector(`.char-count[data-for="${ta.id}"]`);
            if (!counter) return;
            const update = () => { counter.textContent = ta.value.length; };
            ta.addEventListener('input', update);
            update();
        });

        // Build export content
        function buildExportText() {
            const labels = {
                casePropioText: 'MI CASO PROPIO',
                res1: '1. ¿Qué tipo de resistencia muestra y qué necesidad emocional hay detrás?',
                res2: '2. ¿Qué crees que no le han dicho o escuchado sobre el cambio?',
                res3: '3. ¿Qué barras de Seguridad Psicológica han sido dañadas?',
                safe1: '1. Apertura: ¿qué dices primero para bajar la defensa?',
                safe2: '2. Escucha y validación: ¿qué preguntas harías y qué escucharías?',
                safe3: '3. Cierre acordado: ¿qué propones y qué decisión dejas en sus manos?',
                ai1: '1. ¿Qué tareas propondrías delegar primero a un agente de IA?',
                ai2: '2. ¿Qué acuerdo de transparencia harías con el equipo?',
                ai3: '3. ¿Cómo medirías que la conversación y el agente generan confianza?'
            };
            let text = 'ACTIVIDAD — SIMULACIÓN: CONVERSACIÓN CON UN COLABORADOR RESISTENTE\n';
            text += 'Tema 4: Aplicación de técnicas disruptivas para enfrentar la resistencia al cambio en equipos de trabajo\n';
            text += '='.repeat(60) + '\n\n';

            const cp = document.getElementById('casePropioText');
            const personajeEl = document.querySelector('input[name="actPersonaje"]:checked');
            const personaje = personajeEl ? personajeEl.value : 'ana';
            if (cp && cp.value.trim()) {
                text += 'MI CASO PROPIO\n' + '-'.repeat(40) + '\n' + cp.value.trim() + '\n\n';
            } else {
                text += 'PERSONAJE SELECCIONADO\n' + '-'.repeat(40) + '\n' + (personaje === 'ana' ? 'Ana — Resistencia activa' : 'Luis — Resistencia pasiva') + '\n\n';
            }

            text += 'PASO 2: DIAGNÓSTICO DEL PERSONAJE\n' + '-'.repeat(40) + '\n';
            ['res1','res2','res3'].forEach(id => {
                const el = document.getElementById(id);
                text += '\n' + labels[id] + '\n' + (el && el.value.trim() ? el.value.trim() : '(sin respuesta)') + '\n';
            });

            text += '\n\nPASO 3: GUION DE CONVERSACIÓN\n' + '-'.repeat(40) + '\n';
            ['safe1','safe2','safe3'].forEach(id => {
                const el = document.getElementById(id);
                text += '\n' + labels[id] + '\n' + (el && el.value.trim() ? el.value.trim() : '(sin respuesta)') + '\n';
            });

            text += '\n\nPASO 4: ORQUESTACIÓN HUMANO-AGENTE\n' + '-'.repeat(40) + '\n';
            ['ai1','ai2','ai3'].forEach(id => {
                const el = document.getElementById(id);
                text += '\n' + labels[id] + '\n' + (el && el.value.trim() ? el.value.trim() : '(sin respuesta)') + '\n';
            });

            return text;
        }

        // Export TXT
        document.getElementById('actExportTxt')?.addEventListener('click', () => {
            const blob = new Blob([buildExportText()], { type: 'text/plain;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'Actividad_Tema4_SimulacionConversacion.txt';
            a.click();
            URL.revokeObjectURL(a.href);
        });

        // Export Word (.doc HTML)
        document.getElementById('actExportWord')?.addEventListener('click', () => {
            const text = buildExportText();
            const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta charset="utf-8"><title>Actividad Tema 4</title>
<style>body{font-family:Calibri,sans-serif;font-size:11pt;line-height:1.6}h1{font-size:14pt;color:#17a2b8}h2{font-size:12pt;color:#333;margin-top:18pt}p{margin:4pt 0}</style></head>
<body>${text.split('\n').map(line => {
                if (line.startsWith('ACTIVIDAD')) return '<h1>' + line + '</h1>';
                if (line.startsWith('PASO') || line.startsWith('PERSONAJE') || line.startsWith('MI CASO')) return '<h2>' + line + '</h2>';
                if (line.startsWith('=') || line.startsWith('-')) return '<hr>';
                if (line.startsWith('Tema 4:')) return '<p><em>' + line + '</em></p>';
                return '<p>' + line + '</p>';
            }).join('')}</body></html>`;
            const blob = new Blob([html], { type: 'application/msword' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'Actividad_Tema4_SimulacionConversacion.doc';
            a.click();
            URL.revokeObjectURL(a.href);
        });

        // Review with AI
        const actReviewMsg = document.getElementById('actReviewMsg');

        function getPersonajeText() {
            const personajeEl = document.querySelector('input[name="actPersonaje"]:checked');
            const personaje = personajeEl ? personajeEl.value : 'ana';
            const personajes = {
                ana: 'Ana — Resistencia activa: dice en voz alta "La IA nos va a dejar sin trabajo. No pienso usarla", baja colaboración, discute decisiones.',
                luis: 'Luis — Resistencia pasiva: no dice nada en reuniones, cumple el mínimo y por chat comenta "Que usen los demás, a mí no me toca".'
            };
            return 'Personaje seleccionado: ' + personajes[personaje];
        }

        function buildReviewPrompt() {
            const cp = document.getElementById('casePropioText');
            let caseText = 'Caso: Equipo de operaciones ante la agentización. El área debe adoptar agentes autónomos de IA. El anuncio fue por chat grupal y sin consulta.';
            if (cp && cp.value.trim()) {
                caseText = cp.value.trim();
            } else {
                caseText += '\n' + getPersonajeText();
            }
            const getVal = id => {
                const el = document.getElementById(id);
                return el && el.value.trim() ? el.value.trim() : '(sin respuesta)';
            };
            return `Actúa como un experto en psicología organizacional, gestión del cambio e IA. Revisa la siguiente simulación de conversación con un colaborador resistente y ofrece retroalimentación constructiva.

CASO Y PERSONAJE:
${caseText}

PASO 2 — Diagnóstico del personaje:
1. Tipo de resistencia y necesidad emocional: ${getVal('res1')}
2. Lo que no le han dicho o escuchado: ${getVal('res2')}
3. Barras de Seguridad Psicológica dañadas: ${getVal('res3')}

PASO 3 — Guion de conversación:
1. Apertura: ${getVal('safe1')}
2. Escucha y validación: ${getVal('safe2')}
3. Cierre acordado: ${getVal('safe3')}

PASO 4 — Orquestación humano-agente:
1. Tareas a delegar primero: ${getVal('ai1')}
2. Acuerdo de transparencia: ${getVal('ai2')}
3. Medición de confianza: ${getVal('ai3')}

Por favor, evalúa la simulación en tres aspectos:
- Fortalezas del guion: ¿qué momentos generan Seguridad Psicológica y renegocian el contrato emocional?
- Riesgos o fallas: ¿qué partes podrían sonar defensivas, unidireccionales o minimizar los temores del colaborador?
- Sugerencias concretas: proporciona tres recomendaciones priorizadas para mejorar la conversación y reducir la resistencia.`;
        }

        const actBuildPrompt = document.getElementById('actBuildPrompt');
        if (actBuildPrompt) {
            actBuildPrompt.addEventListener('click', () => {
                const promptBox = document.getElementById('actReviewPrompt');
                if (promptBox) {
                    promptBox.value = buildReviewPrompt();
                    const counter = document.querySelector('.char-count[data-for="actReviewPrompt"]');
                    if (counter) counter.textContent = promptBox.value.length;
                    if (actReviewMsg) {
                        actReviewMsg.textContent = '✓ Prompt generado. Puedes editarlo antes de copiar.';
                        setTimeout(() => { actReviewMsg.textContent = ''; }, 4000);
                    }
                }
            });
        }

        const actCopyPrompt = document.getElementById('actCopyPrompt');
        if (actCopyPrompt) {
            actCopyPrompt.addEventListener('click', () => {
                const promptBox = document.getElementById('actReviewPrompt');
                const prompt = promptBox && promptBox.value.trim() ? promptBox.value.trim() : buildReviewPrompt();
                if (promptBox && !promptBox.value.trim()) promptBox.value = prompt;
                navigator.clipboard.writeText(prompt).then(() => {
                    if (actReviewMsg) {
                        actReviewMsg.textContent = '✓ Prompt copiado. Abriendo Gemini...';
                        setTimeout(() => { actReviewMsg.textContent = ''; }, 4000);
                    }
                    window.open('https://gemini.google.com/', '_blank', 'noopener,noreferrer');
                }).catch(() => {
                    if (actReviewMsg) {
                        actReviewMsg.textContent = 'No se pudo copiar automáticamente. Copia el texto del campo y pégalo en Gemini.';
                    }
                });
            });
        }

        loadActData();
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
 */
function pantallasDeDos(cfg) {
  var POR = cfg.porPantalla || 2;
  var grupos = cfg.grupos.filter(Boolean).map(function (g) { return [].concat(g).filter(Boolean); }).filter(function (g) { return g.length; });
  var finales = (cfg.finales || []).filter(Boolean);
  var paginas = Math.ceil(grupos.length / POR);
  if (paginas <= 1) return null;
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
    var ultimo = grupos[grupos.length - 1];
    (cfg.navDespuesDe || ultimo[ultimo.length - 1]).after(nav);
    btnAnt.addEventListener('click', function () { ir(actual - 1, true); });
    btnSig.addEventListener('click', function () { ir(actual + 1, true); });
    cfg.nav = nav;
  } else {
    grupos[0][0].before(aviso);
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
      var campo = g.querySelector('textarea, select, input, button') || g;
      if (campo === g && !g.hasAttribute('tabindex')) g.setAttribute('tabindex', '-1');
      campo.focus({ preventScroll: true });
      g.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
  ir(0, false);
  return { ir: ir, paginas: paginas };
}

/* Igual, pero se vuelve a armar si el script redibuja el formulario (por ejemplo, al limpiar). */
function pantallasDeDosAlRedibujar(contenedor, armar) {
  var actual = null, armando = false;
  function rearmar() {
    if (armando) return;
    armando = true;
    if (actual && actual.nav) actual.nav.remove();
    var cfg = armar();
    pantallasDeDos(cfg);
    actual = cfg;
    armando = false;
  }
  rearmar();
  new MutationObserver(function (m) {
    var propio = function (n) { return n.nodeType === 1 && n.classList.contains('pantallas-nav'); };
    if (m.some(function (r) { return [].some.call(r.addedNodes, function (n) { return !propio(n); }); })) rearmar();
  }).observe(contenedor, { childList: true });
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

// Pasos 2 a 4, con los mismos botones Anterior y Siguiente: de 2 en 2.
document.addEventListener('DOMContentLoaded', function () {
  ['actStep1', 'actStep2', 'actStep3'].forEach(function (id) {
    var paso = document.getElementById(id);
    pantallasDeDosEnLista(paso && paso.querySelector('.space-y-4'), {
      paso: paso, siguiente: document.getElementById('actNext'), anterior: document.getElementById('actPrev')
    });
  });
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
