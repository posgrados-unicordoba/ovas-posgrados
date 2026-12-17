/* Interacciones del OVA dcn-pe-u03. */

        document.addEventListener('DOMContentLoaded', () => {
            const sidebarLinks = document.querySelectorAll('.sidebar-link');
            const contentPanes = document.querySelectorAll('.content-pane');
            const mobileNav = document.getElementById('mobile-nav');

            const activitySubnavButtons = document.querySelectorAll('.activity-subnav-btn');
            const activitySections = document.querySelectorAll('.activity-section');

            function switchPane(targetId) {
                contentPanes.forEach(pane => pane.classList.remove('active'));

                const targetPane = document.getElementById(targetId);
                if (targetPane) {
                    targetPane.classList.add('active');
                }

                sidebarLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.dataset.target === targetId) {
                        link.classList.add('active');
                    }
                });

                if (mobileNav && mobileNav.value !== targetId) {
                    mobileNav.value = targetId;
                }
            }

            sidebarLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    switchPane(link.dataset.target);
                });
            });

            if (mobileNav) {
                mobileNav.addEventListener('change', (e) => {
                    switchPane(e.target.value);
                });
            }

            function switchActivitySection(sectionId) {
                activitySections.forEach(section => {
                    section.classList.toggle('hidden', section.id !== sectionId);
                });
                activitySubnavButtons.forEach(btn => {
                    const isActive = btn.getAttribute('data-activity-section') === sectionId;
                    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
                    btn.classList.toggle('bg-green-600', isActive);
                    btn.classList.toggle('text-white', isActive);
                    btn.classList.toggle('bg-white', !isActive);
                    btn.classList.toggle('text-slate-700', !isActive);
                    btn.classList.toggle('border', !isActive);
                    btn.classList.toggle('border-slate-200', !isActive);
                });
            }

            if (activitySubnavButtons && activitySubnavButtons.length) {
                activitySubnavButtons.forEach(btn => {
                    btn.addEventListener('click', () => {
                        switchActivitySection(btn.getAttribute('data-activity-section'));
                    });
                });
                switchActivitySection('act-a1');
            }

            switchPane('introduccion');

            const u3MapaLinks = document.querySelectorAll('a[href^="#u3-contenido-"]');
            u3MapaLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    const href = this.getAttribute('href');
                    if (!href) return;
                    const target = document.querySelector(href);
                    if (!target) return;

                    e.preventDefault();
                    if (target.tagName && target.tagName.toLowerCase() === 'details') {
                        const group = target.getAttribute('data-accordion');
                        if (group) {
                            document.querySelectorAll(`details[data-accordion="${group}"]`).forEach(other => {
                                if (other !== target) other.open = false;
                            });
                        }
                        target.open = true;
                    }
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                });
            });

            const u3AccordionDetails = document.querySelectorAll('details[data-accordion]');
            u3AccordionDetails.forEach(detail => {
                detail.addEventListener('toggle', function() {
                    if (!this.open) return;
                    const group = this.getAttribute('data-accordion');
                    if (!group) return;
                    document.querySelectorAll(`details[data-accordion="${group}"]`).forEach(other => {
                        if (other !== this) other.open = false;
                    });
                });
            });

            const quizCheckBtn = document.getElementById('u3-quiz-check');
            const quizResetBtn = document.getElementById('u3-quiz-reset');
            const quizResult = document.getElementById('u3-quiz-result');
            const quizQuestions = document.querySelectorAll('#evaluacion .quiz-question');

            const a1GenerateBtn = document.getElementById('u3-a1-generate');
            const a1CopyBtn = document.getElementById('u3-a1-copy');
            const a1ExportBtn = document.getElementById('u3-a1-export');
            const a1Status = document.getElementById('u3-a1-status');
            const a1EmotionContainer = document.getElementById('u3-a1-emociones');
            const a1EmotionInputs = document.querySelectorAll('.u3-a1-emocion');
            const a1Prompt1 = document.getElementById('u3-a1-prompt-1');
            const a1Prompt2 = document.getElementById('u3-a1-prompt-2');
            const a1Prompt3 = document.getElementById('u3-a1-prompt-3');
            const a1Draft = document.getElementById('u3-a1-draft');

            const a2ChipContainer = document.getElementById('u3-a2-escenas');
            const a2OtherScene = document.getElementById('u3-a2-escena-otra');
            const a2Prompt1 = document.getElementById('u3-a2-prompt-1');
            const a2Prompt2 = document.getElementById('u3-a2-prompt-2');
            const a2Prompt3 = document.getElementById('u3-a2-prompt-3');
            const a2Draft = document.getElementById('u3-a2-draft');
            const a2GenerateBtn = document.getElementById('u3-a2-generate');
            const a2CopyBtn = document.getElementById('u3-a2-copy');
            const a2ExportBtn = document.getElementById('u3-a2-export');
            const a2ExportMenu = document.getElementById('u3-a2-export-menu');
            const a2ExportTxtBtn = document.getElementById('u3-a2-export-txt');
            const a2ExportWordBtn = document.getElementById('u3-a2-export-word');
            const a2ExportPdfBtn = document.getElementById('u3-a2-export-pdf');
            const a2Status = document.getElementById('u3-a2-status');

            const a3Tabs = document.querySelectorAll('.u3-a3-tab');
            const a3Panels = document.querySelectorAll('.u3-a3-panel');
            const a3M1Text = document.getElementById('u3-a3-m1-text');
            const a3M1Draft = document.getElementById('u3-a3-m1-draft');
            const a3M1Generate = document.getElementById('u3-a3-m1-generate');
            const a3M1Copy = document.getElementById('u3-a3-m1-copy');
            const a3M1Status = document.getElementById('u3-a3-m1-status');

            const a3M2Aut = document.getElementById('u3-a3-m2-aut');
            const a3M2Year = document.getElementById('u3-a3-m2-year');
            const a3M2Idea = document.getElementById('u3-a3-m2-idea');
            const a3M2Text = document.getElementById('u3-a3-m2-text');
            const a3M2Draft = document.getElementById('u3-a3-m2-draft');
            const a3M2Generate = document.getElementById('u3-a3-m2-generate');
            const a3M2Copy = document.getElementById('u3-a3-m2-copy');
            const a3M2Status = document.getElementById('u3-a3-m2-status');

            const a3M3Text = document.getElementById('u3-a3-m3-text');
            const a3M3Draft = document.getElementById('u3-a3-m3-draft');
            const a3M3Generate = document.getElementById('u3-a3-m3-generate');
            const a3M3Copy = document.getElementById('u3-a3-m3-copy');
            const a3M3Status = document.getElementById('u3-a3-m3-status');

            const saveBtn = document.getElementById('u3-save');
            const restoreBtn = document.getElementById('u3-restore');
            const clearBtn = document.getElementById('u3-clear');
            const saveStatus = document.getElementById('u3-save-status');

            const checkForo = document.getElementById('u3-check-foro');
            const checkPrewiki = document.getElementById('u3-check-prewiki');
            const checkWiki = document.getElementById('u3-check-wiki');
            const checkRubrica = document.getElementById('u3-check-rubrica');

            const STORAGE_KEY = 'pe_u3_unidad3';

            function setSaveStatus(message, kind) {
                if (!saveStatus) return;
                saveStatus.textContent = message;
                saveStatus.className = kind === 'success' ? 'text-sm font-semibold text-green-700' : kind === 'warning' ? 'text-sm font-semibold text-yellow-700' : kind === 'error' ? 'text-sm font-semibold text-red-700' : 'text-sm font-semibold text-slate-700';
            }

            function updateCounter(textarea) {
                const counter = document.querySelector(`[data-counter-for="${textarea.id}"]`);
                if (!counter) return;
                const max = textarea.getAttribute('maxlength');
                const current = textarea.value.length;
                counter.textContent = max ? `${current}/${max}` : `${current}`;
            }

            function autosizeTextarea(textarea) {
                textarea.style.height = 'auto';
                textarea.style.height = `${textarea.scrollHeight}px`;
            }

            document.querySelectorAll('textarea[data-autosize]').forEach(textarea => {
                autosizeTextarea(textarea);
                updateCounter(textarea);
                textarea.addEventListener('input', () => {
                    autosizeTextarea(textarea);
                    updateCounter(textarea);
                });
            });

            function collectState() {
                const emociones = [];
                a1EmotionInputs.forEach(input => {
                    if (input.checked) emociones.push(input.value);
                });

                const escenas = [];
                if (a2ChipContainer) {
                    a2ChipContainer.querySelectorAll('button.u3-chip[data-value][data-selected="true"]').forEach(btn => {
                        escenas.push(btn.getAttribute('data-value'));
                    });
                }
                return {
                    a1: {
                        emociones,
                        p1: a1Prompt1 ? a1Prompt1.value : '',
                        p2: a1Prompt2 ? a1Prompt2.value : '',
                        p3: a1Prompt3 ? a1Prompt3.value : '',
                        draft: a1Draft ? a1Draft.value : ''
                    },
                    a2: {
                        escenas,
                        otra: a2OtherScene ? a2OtherScene.value : '',
                        p1: a2Prompt1 ? a2Prompt1.value : '',
                        p2: a2Prompt2 ? a2Prompt2.value : '',
                        p3: a2Prompt3 ? a2Prompt3.value : '',
                        draft: a2Draft ? a2Draft.value : ''
                    },
                    a3: {
                        active: document.querySelector('.u3-a3-tab[aria-selected="true"]')?.getAttribute('data-step') || 'm1',
                        m1: {
                            text: a3M1Text ? a3M1Text.value : '',
                            draft: a3M1Draft ? a3M1Draft.value : ''
                        },
                        m2: {
                            aut: a3M2Aut ? a3M2Aut.value : '',
                            year: a3M2Year ? a3M2Year.value : '',
                            idea: a3M2Idea ? a3M2Idea.value : '',
                            text: a3M2Text ? a3M2Text.value : '',
                            draft: a3M2Draft ? a3M2Draft.value : ''
                        },
                        m3: {
                            text: a3M3Text ? a3M3Text.value : '',
                            draft: a3M3Draft ? a3M3Draft.value : ''
                        }
                    },
                    checklist: {
                        foro: checkForo ? checkForo.checked : false,
                        prewiki: checkPrewiki ? checkPrewiki.checked : false,
                        wiki: checkWiki ? checkWiki.checked : false,
                        rubrica: checkRubrica ? checkRubrica.checked : false
                    }
                };
            }

            function applyState(state) {
                const s = state || {};
                const a1 = s.a1 || {};

                const rawEmociones = a1.emociones ?? a1.emocion ?? [];
                const emociones = Array.isArray(rawEmociones) ? rawEmociones : (rawEmociones ? [rawEmociones] : []);
                if (a1EmotionInputs && a1EmotionInputs.length) {
                    a1EmotionInputs.forEach(input => {
                        input.checked = emociones.includes(input.value);
                    });
                }
                if (a1Prompt1) { a1Prompt1.value = a1.p1 || ''; autosizeTextarea(a1Prompt1); updateCounter(a1Prompt1); }
                if (a1Prompt2) { a1Prompt2.value = a1.p2 || ''; autosizeTextarea(a1Prompt2); updateCounter(a1Prompt2); }
                if (a1Prompt3) { a1Prompt3.value = a1.p3 || ''; autosizeTextarea(a1Prompt3); updateCounter(a1Prompt3); }
                if (a1Draft) { a1Draft.value = a1.draft || ''; autosizeTextarea(a1Draft); }

                const a2 = s.a2 || {};
                const escenas = Array.isArray(a2.escenas) ? a2.escenas : [];
                if (a2ChipContainer) {
                    a2ChipContainer.querySelectorAll('button.u3-chip[data-value]').forEach(btn => {
                        const val = btn.getAttribute('data-value');
                        const selected = escenas.includes(val);
                        btn.setAttribute('data-selected', selected ? 'true' : 'false');
                        btn.classList.toggle('bg-green-600', selected);
                        btn.classList.toggle('text-white', selected);
                        btn.classList.toggle('border-green-600', selected);
                        btn.classList.toggle('bg-white', !selected);
                        btn.classList.toggle('text-slate-700', !selected);
                        btn.classList.toggle('border-slate-200', !selected);
                    });
                }
                if (a2OtherScene) a2OtherScene.value = a2.otra || '';
                if (a2Prompt1) { a2Prompt1.value = a2.p1 || ''; autosizeTextarea(a2Prompt1); updateCounter(a2Prompt1); }
                if (a2Prompt2) { a2Prompt2.value = a2.p2 || ''; autosizeTextarea(a2Prompt2); updateCounter(a2Prompt2); }
                if (a2Prompt3) { a2Prompt3.value = a2.p3 || ''; autosizeTextarea(a2Prompt3); updateCounter(a2Prompt3); }
                if (a2Draft) { a2Draft.value = a2.draft || ''; autosizeTextarea(a2Draft); }

                const a3 = s.a3 || {};
                const active = a3.active || 'm1';
                if (a3M1Text) { a3M1Text.value = a3.m1?.text || ''; autosizeTextarea(a3M1Text); updateCounter(a3M1Text); }
                if (a3M1Draft) { a3M1Draft.value = a3.m1?.draft || ''; autosizeTextarea(a3M1Draft); }
                if (a3M2Aut) a3M2Aut.value = a3.m2?.aut || '';
                if (a3M2Year) a3M2Year.value = a3.m2?.year || '';
                if (a3M2Idea) a3M2Idea.value = a3.m2?.idea || '';
                if (a3M2Text) { a3M2Text.value = a3.m2?.text || ''; autosizeTextarea(a3M2Text); updateCounter(a3M2Text); }
                if (a3M2Draft) { a3M2Draft.value = a3.m2?.draft || ''; autosizeTextarea(a3M2Draft); }
                if (a3M3Text) { a3M3Text.value = a3.m3?.text || ''; autosizeTextarea(a3M3Text); updateCounter(a3M3Text); }
                if (a3M3Draft) { a3M3Draft.value = a3.m3?.draft || ''; autosizeTextarea(a3M3Draft); }

                if (a3Tabs && a3Tabs.length) {
                    const tabToActivate = Array.from(a3Tabs).find(t => t.getAttribute('data-step') === active) || a3Tabs[0];
                    if (tabToActivate) tabToActivate.click();
                }

                const c = s.checklist || {};
                if (checkForo) checkForo.checked = !!c.foro;
                if (checkPrewiki) checkPrewiki.checked = !!c.prewiki;
                if (checkWiki) checkWiki.checked = !!c.wiki;
                if (checkRubrica) checkRubrica.checked = !!c.rubrica;
            }

            function saveState() {
                try {
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(collectState()));
                    setSaveStatus('Guardado.', 'success');
                } catch {
                    setSaveStatus('No fue posible guardar en este navegador.', 'error');
                }
            }

            function restoreState() {
                try {
                    const raw = localStorage.getItem(STORAGE_KEY);
                    if (!raw) {
                        setSaveStatus('No hay datos guardados.', 'warning');
                        return;
                    }
                    applyState(JSON.parse(raw));
                    setSaveStatus('Restaurado.', 'success');
                } catch {
                    setSaveStatus('No fue posible restaurar los datos.', 'error');
                }
            }

            function clearState() {
                try {
                    localStorage.removeItem(STORAGE_KEY);
                } catch {
                }
                applyState({ a1: {}, checklist: {} });
                setSaveStatus('Limpio.', 'success');
            }

            if (saveBtn) saveBtn.addEventListener('click', saveState);
            if (restoreBtn) restoreBtn.addEventListener('click', restoreState);
            if (clearBtn) clearBtn.addEventListener('click', clearState);

            if (a1EmotionInputs && a1EmotionInputs.length) {
                a1EmotionInputs.forEach(input => input.addEventListener('change', saveState));
            }
            if (a1Prompt1) a1Prompt1.addEventListener('input', saveState);
            if (a1Prompt2) a1Prompt2.addEventListener('input', saveState);
            if (a1Prompt3) a1Prompt3.addEventListener('input', saveState);

            if (a2ChipContainer) {
                a2ChipContainer.querySelectorAll('button.u3-chip[data-value]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const isSelected = btn.getAttribute('data-selected') === 'true';
                        const next = !isSelected;
                        btn.setAttribute('data-selected', next ? 'true' : 'false');
                        btn.classList.toggle('bg-green-600', next);
                        btn.classList.toggle('text-white', next);
                        btn.classList.toggle('border-green-600', next);
                        btn.classList.toggle('bg-white', !next);
                        btn.classList.toggle('text-slate-700', !next);
                        btn.classList.toggle('border-slate-200', !next);
                        saveState();
                    });
                });
            }
            if (a2OtherScene) a2OtherScene.addEventListener('input', saveState);
            if (a2Prompt1) a2Prompt1.addEventListener('input', saveState);
            if (a2Prompt2) a2Prompt2.addEventListener('input', saveState);
            if (a2Prompt3) a2Prompt3.addEventListener('input', saveState);
            if (a2Draft) a2Draft.addEventListener('input', saveState);
            if (checkForo) checkForo.addEventListener('change', saveState);
            if (checkPrewiki) checkPrewiki.addEventListener('change', saveState);
            if (checkWiki) checkWiki.addEventListener('change', saveState);
            if (checkRubrica) checkRubrica.addEventListener('change', saveState);

            function activateA3(step) {
                a3Tabs.forEach(tab => {
                    const isActive = tab.getAttribute('data-step') === step;
                    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
                    tab.classList.toggle('bg-green-600', isActive);
                    tab.classList.toggle('text-white', isActive);
                    tab.classList.toggle('bg-white', !isActive);
                    tab.classList.toggle('text-slate-700', !isActive);
                    tab.classList.toggle('border', !isActive);
                    tab.classList.toggle('border-slate-200', !isActive);
                });
                a3Panels.forEach(panel => {
                    panel.classList.toggle('hidden', panel.id !== `u3-a3-panel-${step}`);
                });
                saveState();
            }

            if (a3Tabs && a3Tabs.length) {
                a3Tabs.forEach(tab => {
                    tab.addEventListener('click', () => activateA3(tab.getAttribute('data-step')));
                });
            }

            function setA3Status(el, message, kind) {
                if (!el) return;
                el.textContent = message;
                el.className = kind === 'success' ? 'text-sm font-semibold text-green-700' : kind === 'warning' ? 'text-sm font-semibold text-yellow-700' : kind === 'error' ? 'text-sm font-semibold text-red-700' : 'text-sm font-semibold text-slate-700';
            }

            function copyTextFrom(textarea, statusEl) {
                const text = textarea ? (textarea.value || '') : '';
                if (!text.trim()) {
                    setA3Status(statusEl, 'Primero genera el borrador.', 'warning');
                    return;
                }
                (async () => {
                    try {
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                            await navigator.clipboard.writeText(text);
                        } else {
                            textarea.focus();
                            textarea.select();
                            document.execCommand('copy');
                        }
                        setA3Status(statusEl, 'Copiado al portapapeles.', 'success');
                    } catch {
                        setA3Status(statusEl, 'No fue posible copiar automáticamente. Selecciona el texto y copia manualmente.', 'error');
                    }
                })();
            }

            if (a3M1Text) a3M1Text.addEventListener('input', saveState);
            if (a3M2Aut) a3M2Aut.addEventListener('input', saveState);
            if (a3M2Year) a3M2Year.addEventListener('input', saveState);
            if (a3M2Idea) a3M2Idea.addEventListener('input', saveState);
            if (a3M2Text) a3M2Text.addEventListener('input', saveState);
            if (a3M3Text) a3M3Text.addEventListener('input', saveState);

            if (a3M1Generate && a3M1Draft) {
                a3M1Generate.addEventListener('click', () => {
                    const base = a3M1Text ? a3M1Text.value.trim() : '';
                    const partes = [];
                    if (base) partes.push(base);
                    partes.push('Cierro este momento con una pregunta: ¿en qué medida mi historia como estudiante sigue influyendo en cómo entiendo y ejerzo la evaluación?');
                    a3M1Draft.value = partes.join('\n\n');
                    autosizeTextarea(a3M1Draft);
                    setA3Status(a3M1Status, 'Borrador generado.', 'success');
                    saveState();
                });
            }
            if (a3M1Copy && a3M1Draft) {
                a3M1Copy.addEventListener('click', () => copyTextFrom(a3M1Draft, a3M1Status));
            }

            if (a3M2Generate && a3M2Draft) {
                a3M2Generate.addEventListener('click', () => {
                    const aut = a3M2Aut ? a3M2Aut.value.trim() : '';
                    const year = a3M2Year ? a3M2Year.value.trim() : '';
                    const idea = a3M2Idea ? a3M2Idea.value.trim() : '';
                    const base = a3M2Text ? a3M2Text.value.trim() : '';
                    const partes = [];
                    if (aut || year || idea) {
                        const ref = [aut, year ? `(${year})` : '', idea ? `— ${idea}` : ''].filter(Boolean).join(' ');
                        partes.push(`Referente teórico: ${ref}.`);
                    }
                    if (base) partes.push(base);
                    partes.push('En este replanteamiento, busco articular teoría y práctica para comprender la evaluación como una oportunidad de aprendizaje.');
                    a3M2Draft.value = partes.join('\n\n');
                    autosizeTextarea(a3M2Draft);
                    setA3Status(a3M2Status, 'Borrador generado.', 'success');
                    saveState();
                });
            }
            if (a3M2Copy && a3M2Draft) {
                a3M2Copy.addEventListener('click', () => copyTextFrom(a3M2Draft, a3M2Status));
            }

            if (a3M3Generate && a3M3Draft) {
                a3M3Generate.addEventListener('click', () => {
                    const base = a3M3Text ? a3M3Text.value.trim() : '';
                    const partes = [];
                    if (base) partes.push(base);
                    partes.push('Este concepto final integra lo vivido, lo leído y lo reflexionado, priorizando la retroalimentación y la autorregulación como parte del aprendizaje.');
                    a3M3Draft.value = partes.join('\n\n');
                    autosizeTextarea(a3M3Draft);
                    setA3Status(a3M3Status, 'Borrador generado.', 'success');
                    saveState();
                });
            }
            if (a3M3Copy && a3M3Draft) {
                a3M3Copy.addEventListener('click', () => copyTextFrom(a3M3Draft, a3M3Status));
            }

            function setA2Status(message, kind) {
                if (!a2Status) return;
                a2Status.textContent = message;
                a2Status.className = kind === 'success' ? 'text-sm font-semibold text-green-700' : kind === 'warning' ? 'text-sm font-semibold text-yellow-700' : kind === 'error' ? 'text-sm font-semibold text-red-700' : 'text-sm font-semibold text-slate-700';
            }

            if (a2GenerateBtn && a2Draft) {
                a2GenerateBtn.addEventListener('click', () => {
                    const componentes = [];
                    if (a2ChipContainer) {
                        a2ChipContainer.querySelectorAll('button.u3-chip[data-value][data-selected="true"]').forEach(btn => {
                            componentes.push(btn.getAttribute('data-value'));
                        });
                    }
                    const otra = a2OtherScene ? a2OtherScene.value.trim() : '';
                    if (otra) componentes.push(otra);

                    const p1 = a2Prompt1 ? a2Prompt1.value.trim() : '';
                    const p2 = a2Prompt2 ? a2Prompt2.value.trim() : '';
                    const p3 = a2Prompt3 ? a2Prompt3.value.trim() : '';

                    const partes = [];
                    if (componentes.length) {
                        partes.push(`Componentes del Portafolio Digital (enfoque socioformativo): ${componentes.join(', ')}.`);
                    }
                    if (p1) partes.push(`Selección de competencias (RAU): ${p1}`);
                    if (p2) partes.push(`Sistematización de evidencias (U1-U3): ${p2}`);
                    if (p3) partes.push(`Reflexión, análisis y propuesta de mejora: ${p3}`);
                    partes.push('Este borrador integra evidencias y reflexión para mostrar mejoramiento continuo y orientar mi práctica docente.');

                    a2Draft.value = partes.join('\n\n');
                    autosizeTextarea(a2Draft);
                    setA2Status('Borrador generado.', 'success');
                    saveState();
                });
            }

            if (a2CopyBtn && a2Draft) {
                a2CopyBtn.addEventListener('click', async () => {
                    const text = a2Draft.value || '';
                    if (!text.trim()) {
                        setA2Status('Primero genera el borrador.', 'warning');
                        return;
                    }
                    try {
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                            await navigator.clipboard.writeText(text);
                        } else {
                            const temp = document.createElement('textarea');
                            temp.value = text;
                            temp.setAttribute('readonly', '');
                            temp.style.position = 'fixed';
                            temp.style.top = '-1000px';
                            temp.style.opacity = '0';
                            document.body.appendChild(temp);
                            temp.focus();
                            temp.select();
                            document.execCommand('copy');
                            temp.remove();
                        }
                        setA2Status('Copiado al portapapeles.', 'success');
                    } catch {
                        setA2Status('No fue posible copiar automáticamente. Selecciona el texto y copia manualmente.', 'error');
                    }
                });
            }

            function closeA2ExportMenu() {
                if (!a2ExportMenu || !a2ExportBtn) return;
                a2ExportMenu.classList.add('hidden');
                a2ExportBtn.setAttribute('aria-expanded', 'false');
            }

            function toggleA2ExportMenu() {
                if (!a2ExportMenu || !a2ExportBtn) return;
                const isOpen = !a2ExportMenu.classList.contains('hidden');
                if (isOpen) {
                    closeA2ExportMenu();
                } else {
                    a2ExportMenu.classList.remove('hidden');
                    a2ExportBtn.setAttribute('aria-expanded', 'true');
                }
            }

            if (a2ExportBtn && a2ExportMenu) {
                a2ExportBtn.addEventListener('click', (ev) => {
                    ev.preventDefault();
                    toggleA2ExportMenu();
                });

                document.addEventListener('click', (ev) => {
                    if (!a2ExportMenu || !a2ExportBtn) return;
                    const target = ev.target;
                    if (!(target instanceof Element)) return;

                    const wrap = a2ExportBtn.closest('#u3-a2-export-wrap');
                    if (wrap && wrap.contains(target)) return;
                    closeA2ExportMenu();
                });

                document.addEventListener('keydown', (ev) => {
                    if (ev.key === 'Escape') closeA2ExportMenu();
                });
            }

            function exportA2Txt() {
                const text = a2Draft ? (a2Draft.value || '') : '';
                if (!text.trim()) {
                    setA2Status('Primero genera el borrador.', 'warning');
                    return;
                }
                try {
                    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'Unidad3_Actividad2_Portafolio.txt';
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    URL.revokeObjectURL(url);
                    setA2Status('Archivo exportado.', 'success');
                } catch {
                    setA2Status('No fue posible exportar el archivo en este navegador.', 'error');
                }
            }

            if (a2ExportTxtBtn && a2Draft) {
                a2ExportTxtBtn.addEventListener('click', () => {
                    closeA2ExportMenu();
                    exportA2Txt();
                });
            }

            if (a2ExportWordBtn && a2Draft) {
                a2ExportWordBtn.addEventListener('click', () => {
                    closeA2ExportMenu();
                    const text = a2Draft.value || '';
                    if (!text.trim()) {
                        setA2Status('Primero genera el borrador.', 'warning');
                        return;
                    }
                    try {
                        const safeText = (text || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                        const html = `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body><pre style="white-space:pre-wrap;font-family:Calibri,Arial,sans-serif;">${safeText}</pre></body></html>`;
                        const blob = new Blob([html], { type: 'application/msword;charset=utf-8' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = 'Unidad3_Actividad2_Portafolio.doc';
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                        URL.revokeObjectURL(url);
                        setA2Status('Archivo Word exportado.', 'success');
                    } catch {
                        setA2Status('No fue posible exportar a Word en este navegador.', 'error');
                    }
                });
            }

            if (a2ExportPdfBtn && a2Draft) {
                a2ExportPdfBtn.addEventListener('click', () => {
                    closeA2ExportMenu();
                    const text = a2Draft.value || '';
                    if (!text.trim()) {
                        setA2Status('Primero genera el borrador.', 'warning');
                        return;
                    }
                    try {
                        const safeText = (text || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                        const win = window.open('', '_blank');
                        if (!win) {
                            setA2Status('El navegador bloqueó la ventana emergente. Permite pop-ups para exportar a PDF.', 'error');
                            return;
                        }
                        win.document.open();
                        win.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Portafolio - Unidad 3</title><style>body{font-family:Calibri,Arial,sans-serif;margin:24px;}h1{font-size:18px;margin:0 0 12px;}pre{white-space:pre-wrap;word-wrap:break-word;font-size:12pt;}</style></head><body><h1>Unidad 3 - Portafolio Digital (Actividad 2)</h1><pre>${safeText}</pre></body></html>`);
                        win.document.close();
                        win.focus();
                        win.print();
                        setA2Status('Se abrió la impresión: elige "Guardar como PDF".', 'success');
                    } catch {
                        setA2Status('No fue posible preparar el PDF en este navegador.', 'error');
                    }
                });
            }

            function setA1Status(message, kind) {
                if (!a1Status) return;
                a1Status.textContent = message;
                a1Status.className = kind === 'success' ? 'text-sm font-semibold text-green-700' : kind === 'warning' ? 'text-sm font-semibold text-yellow-700' : kind === 'error' ? 'text-sm font-semibold text-red-700' : 'text-sm font-semibold text-slate-700';
            }

            if (a1GenerateBtn && a1Draft) {
                a1GenerateBtn.addEventListener('click', () => {
                    const estaciones = [];
                    const estacionLabel = {
                        eduaide: 'Estación 5: Eduaide.ai',
                        phet: 'Estación 6: PhET + IA',
                        perusall: 'Estación 7: Perusall'
                    };
                    a1EmotionInputs.forEach(input => {
                        if (input.checked) estaciones.push(estacionLabel[input.value] || input.value);
                    });
                    const p1 = a1Prompt1 ? a1Prompt1.value.trim() : '';
                    const p2 = a1Prompt2 ? a1Prompt2.value.trim() : '';
                    const p3 = a1Prompt3 ? a1Prompt3.value.trim() : '';

                    const partes = [];
                    if (estaciones.length) {
                        partes.push(`Recorrido virtual completado: ${estaciones.join(', ')}.`);
                    }
                    if (p1) partes.push(`Evidencia y reflexión (Eduaide.ai): ${p1}`);
                    if (p2) partes.push(`Preguntas evaluativas (PhET + IA): ${p2}`);
                    if (p3) partes.push(`Lectura colaborativa y argumentación (Perusall): ${p3}`);
                    partes.push('Con base en estos insumos, ajusto mis decisiones pedagógicas para que la evaluación sea formativa, ética y orientada a la mejora.');

                    a1Draft.value = partes.join('\n\n');
                    setA1Status('Borrador generado.', 'success');
                    saveState();
                });
            }

            if (a1CopyBtn && a1Draft) {
                a1CopyBtn.addEventListener('click', async () => {
                    const text = a1Draft.value || '';
                    if (!text.trim()) {
                        setA1Status('Primero genera el borrador.', 'warning');
                        return;
                    }
                    try {
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                            await navigator.clipboard.writeText(text);
                        } else {
                            a1Draft.focus();
                            a1Draft.select();
                            document.execCommand('copy');
                        }
                        setA1Status('Copiado al portapapeles.', 'success');
                    } catch {
                        setA1Status('No fue posible copiar automáticamente. Selecciona el texto y copia manualmente.', 'error');
                    }
                });
            }

            if (a1ExportBtn && a1Draft) {
                a1ExportBtn.addEventListener('click', () => {
                    const text = a1Draft.value || '';
                    if (!text.trim()) {
                        setA1Status('Primero consolida evidencias.', 'warning');
                        return;
                    }
                    try {
                        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = 'Unidad3_Actividad1_Evidencias.txt';
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                        URL.revokeObjectURL(url);
                        setA1Status('Archivo exportado.', 'success');
                    } catch {
                        setA1Status('No fue posible exportar el archivo en este navegador.', 'error');
                    }
                });
            }

            function resetQuizStyles() {
                quizQuestions.forEach(question => {
                    const feedback = question.querySelector('[data-feedback]');
                    if (feedback) {
                        feedback.textContent = '';
                        feedback.className = 'mt-3 text-sm font-medium';
                    }
                    question.querySelectorAll('label').forEach(label => {
                        label.classList.remove('bg-green-100', 'bg-red-100', 'border-green-500', 'border-red-500', 'font-bold');
                        label.classList.add('bg-gray-50', 'border-gray-200');
                    });
                });
                if (quizResult) {
                    quizResult.textContent = '';
                    quizResult.className = 'text-sm font-semibold';
                }
            }

            if (quizCheckBtn) {
                quizCheckBtn.addEventListener('click', () => {
                    let score = 0;
                    let answeredCount = 0;

                    quizQuestions.forEach(question => {
                        const correct = (question.getAttribute('data-correct') || '').toLowerCase();
                        const selected = question.querySelector('input[type="radio"]:checked');
                        const feedback = question.querySelector('[data-feedback]');

                        if (selected) {
                            answeredCount += 1;
                        }

                        question.querySelectorAll('label').forEach(label => {
                            label.classList.remove('bg-green-100', 'bg-red-100', 'border-green-500', 'border-red-500', 'font-bold');
                            label.classList.add('bg-gray-50', 'border-gray-200');
                        });

                        if (!selected) {
                            if (feedback) {
                                feedback.textContent = 'Selecciona una opción para ver la retroalimentación.';
                                feedback.className = 'mt-3 text-sm font-medium text-yellow-700';
                            }
                            return;
                        }

                        if (selected.value === correct) {
                            score += 1;
                            const selectedLabel = selected.closest('label');
                            if (selectedLabel) {
                                selectedLabel.classList.remove('bg-gray-50', 'border-gray-200');
                                selectedLabel.classList.add('bg-green-100', 'border-green-500', 'font-bold');
                            }
                            if (feedback) {
                                feedback.textContent = 'Correcto. ' + (question.dataset.explicacion || 'Excelente comprensión del concepto.');
                                feedback.className = 'mt-3 text-sm font-medium text-green-700';
                            }
                        } else {
                            const selectedLabel = selected.closest('label');
                            if (selectedLabel) {
                                selectedLabel.classList.remove('bg-gray-50', 'border-gray-200');
                                selectedLabel.classList.add('bg-red-100', 'border-red-500');
                            }
                            const correctRadio = question.querySelector(`input[type="radio"][value="${correct}"]`);
                            const correctLabel = correctRadio ? correctRadio.closest('label') : null;
                            if (correctLabel) {
                                correctLabel.classList.remove('bg-gray-50', 'border-gray-200');
                                correctLabel.classList.add('bg-green-100', 'border-green-500', 'font-bold');
                            }
                            if (feedback) {
                                feedback.textContent = 'Respuesta incorrecta. La opción correcta está resaltada en verde.' + (question.dataset.explicacion ? ' ' + question.dataset.explicacion : '');
                                feedback.className = 'mt-3 text-sm font-medium text-red-700';
                            }
                        }
                    });

                    if (quizResult) {
                        if (answeredCount < quizQuestions.length) {
                            quizResult.textContent = `Has respondido ${answeredCount} de ${quizQuestions.length}. Puntaje actual: ${score}/${quizQuestions.length}.`;
                            quizResult.className = 'text-sm font-semibold text-yellow-700';
                        } else {
                            quizResult.textContent = `Resultado: ${score}/${quizQuestions.length}.`;
                            quizResult.className = score === quizQuestions.length ? 'text-sm font-semibold text-green-700' : 'text-sm font-semibold text-slate-700';
                        }
                    }
                });
            }

            if (quizResetBtn) {
                quizResetBtn.addEventListener('click', () => {
                    document.querySelectorAll('#evaluacion input[type="radio"]').forEach(radio => {
                        radio.checked = false;
                    });
                    resetQuizStyles();
                });
            }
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
/* ===== Criterio 3 en las actividades de Procesos Evaluativos =====
 * Cada contenedor con campos (las emociones, las escenas, cada pregunta, la fila de
 * autor, año e idea) es un elemento, y el generador con su borrador es otro: máximo 2
 * por pantalla. En la wiki, cada momento (pestaña) tiene sus propias pantallas.
 * Limpiar (en Seguimiento) vuelve todas las actividades a la primera pantalla. */
(function () {
  var CAMPO = 'textarea, select, input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"])';
  var CASILLAS = 'input[type="checkbox"], input[type="radio"]';
  function tieneCampo(c) { return c.matches(CAMPO) || c.matches(CASILLAS) || !!c.querySelector(CAMPO + ', ' + CASILLAS); }
  function esGenerador(c) { return !!(c.matches('[id$="-generate"]') || c.querySelector('[id$="-generate"]')); }
  function esPropio(c) { return c.classList.contains('pantallas-aviso') || c.classList.contains('pantallas-nav'); }
  function hijos(c) { return [].filter.call(c.children, function (h) { return !esPropio(h); }); }

  function grupos(cont) {
    var conCampos = hijos(cont).filter(tieneCampo);
    // Si todo está dentro de una sola tarjeta, se trabaja dentro de ella.
    if (conCampos.length === 1 &&
        hijos(conCampos[0]).filter(function (h) { return h.matches(CAMPO) || h.querySelector(CAMPO); }).length > 1) return grupos(conCampos[0]);
    var out = [], actual = null, enGenerador = false, etiquetas = [];
    hijos(cont).forEach(function (c) {
      if (enGenerador) { actual.push(c); return; }
      if (esGenerador(c)) {
        actual = etiquetas.concat([c]); etiquetas = []; out.push(actual);
        // Un bloque que ya trae el borrador adentro se cierra solo; una botonera suelta se lleva lo que sigue.
        enGenerador = !c.querySelector('textarea');
        if (!enGenerador) actual = null;
        return;
      }
      var internos = hijos(c).filter(tieneCampo);
      if (!c.matches('label') && internos.length > 1 && internos.length === hijos(c).filter(tieneCampo).length &&
          c.matches('.space-y-4, .space-y-5, .space-y-6')) {
        internos.forEach(function (h) { out.push([h]); });
        actual = null; return;
      }
      if (tieneCampo(c)) { actual = etiquetas.concat([c]); etiquetas = []; out.push(actual); return; }
      if (c.matches('label')) { etiquetas.push(c); return; }
      // Contador de caracteres o ayuda corta debajo del campo.
      if (actual && (c.matches('.justify-end') || c.matches('p.text-xs'))) actual.push(c);
    });
    return out;
  }

  var apis = [];
  var contenedores = [].slice.call(document.querySelectorAll('#actividad [id*="-panel-"]'));
  document.querySelectorAll('#actividad .activity-section > div').forEach(function (tarjeta) {
    if (!tarjeta.querySelector('[id*="-panel-"]')) contenedores.push(tarjeta);
  });
  contenedores.forEach(function (cont) {
    var api = pantallasDeDos({ grupos: grupos(cont) });
    if (api) apis.push(api);
  });
  document.querySelectorAll('#actividad [id$="-clear"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setTimeout(function () { apis.forEach(function (a) { a.ir(0, false); }); });
    });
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
