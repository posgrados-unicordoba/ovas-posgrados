/* Interacciones del OVA dcn-dpp-u01. */

/* Preguntas de la autoevaluación (antes estaban en <script type="application/json" id="quiz-data"> del index.html). */
var QUIZ_DATA = [
                        {"question":"Según lo trabajado en la unidad, ¿qué distingue al aprendizaje significativo del aprendizaje memorístico?","options":["El aprendizaje significativo se olvida con la misma facilidad que el memorístico.","El aprendizaje memorístico exige mayor conflicto cognitivo que el significativo.","No existe diferencia; ambos términos son sinónimos.","El aprendizaje significativo parte de las ideas previas del estudiante y genera relaciones que perduran en el tiempo."],"correct":3},
                        {"question":"¿Cuál es la función del conflicto (cognitivo, conceptual o metodológico) en el aprendizaje?","options":["Impide que el estudiante aprenda nuevos conceptos.","Es el motor que permite transformar ideas, prácticas y actitudes previas.","Solo es relevante en la evaluación final del curso.","Reemplaza la necesidad de que el profesor explique los contenidos."],"correct":1},
                        {"question":"¿Qué diferencia principal existe entre la pedagogía y la didáctica, según lo visto en la unidad?","options":["Son exactamente lo mismo y se usan como sinónimos.","La pedagogía se ocupa de la educación en un sentido amplio; la didáctica, específicamente de la enseñanza.","La didáctica solo aplica a la educación superior.","La pedagogía es una técnica y la didáctica una teoría sin aplicación práctica."],"correct":1},
                        {"question":"La didáctica se define en la unidad como un campo que es, a la vez:","options":["Solo un conjunto de técnicas de aula sin fundamento teórico.","Una rama exclusiva de la psicología educativa.","Un campo de saber y un campo de prácticas.","Un sinónimo del currículo institucional."],"correct":2},
                        {"question":"¿Por qué se habla hoy de \"didácticas específicas\" o \"didácticas de las disciplinas\"?","options":["Porque cada disciplina tiene una epistemología e historia propias que condicionan su enseñanza.","Porque la didáctica general ya no se estudia en los programas de posgrado.","Porque cada institución educativa define su propia didáctica sin relación con la disciplina.","Porque los profesores prefieren evitar los principios didácticos generales."],"correct":0},
                        {"question":"Un profesor afirma que \"para enseñar ciencias naturales basta con dominar los principios didácticos generales\". Según la unidad, esta afirmación:","options":["Es correcta, pues la didáctica de las ciencias no aporta nada adicional.","Es correcta solo para la enseñanza de la química.","Aplica únicamente a la educación básica primaria.","Desconoce que la didáctica de las disciplinas es un campo de conocimiento propio, con problemas y métodos específicos."],"correct":3},
                        {"question":"¿Qué se entiende por \"representaciones\" de los estudiantes en el contexto de la enseñanza de las ciencias?","options":["Ideas, imágenes y explicaciones previas sobre los fenómenos naturales, construidas en la experiencia cotidiana.","Las calificaciones obtenidas en pruebas estandarizadas.","Los materiales audiovisuales usados por el profesor.","Los resultados finales del proyecto de investigación."],"correct":0},
                        {"question":"¿Por qué se dice que un obstáculo epistemológico no es un simple \"error\" del estudiante?","options":["Porque tiene cierta coherencia interna y le ha servido al estudiante para explicar su entorno.","Porque los obstáculos epistemológicos no existen realmente.","Porque solo se presentan en estudiantes de bajo rendimiento académico.","Porque desaparecen automáticamente con la explicación del profesor."],"correct":0},
                        {"question":"Según la unidad, ¿cuál es una consecuencia frecuente de ignorar las representaciones de los estudiantes en la enseñanza de las ciencias?","options":["Se mejora automáticamente el desempeño en pruebas estandarizadas.","El estudiante memoriza mejor los contenidos científicos.","La enseñanza fracasa con frecuencia en producir aprendizaje significativo.","Se elimina la necesidad de evaluar la unidad."],"correct":2},
                        {"question":"El mentefacto que se construye como actividad de esta unidad busca principalmente:","options":["Reemplazar la lectura de los textos asignados.","Sintetizar y relacionar el concepto de didáctica con conceptos supra, iso e infraordinados, a partir de las lecturas de la unidad.","Calificar únicamente la ortografía del maestrante.","Sustituir la aplicación del instrumento de estilos de aprendizaje."],"correct":1}
];

/*
  script.js — Motor genérico de la plantilla OVA (Seminario Proyecto de
  Investigación I, MDDCN). Pensado para reutilizarse en las 3 unidades sin
  modificarlo: el contenido específico de cada unidad se define en su
  index.html mediante atributos data-*, no aquí.

  Convenciones que debe seguir el HTML para que este script funcione:
  - #ova-embed debe tener data-storage-key="..." (clave única por unidad
    para guardar el avance en localStorage).
  - Cada bloque exportable de una actividad debe tener
    data-export-title="..." (título que aparece en el documento exportado).
  - Cada campo que se deba guardar/restaurar/exportar (input, select,
    textarea) debe tener atributo data-track, además de su id y, si aplica,
    un <label for="id"> — el texto del label se usa como nombre del campo
    en la exportación.
  - Los checkboxes de checklist deben tener data-track para incluirse en
    guardar/restaurar/limpiar (no se exportan a Word/PDF, solo se guardan).

  TODO antes de publicar Unidad 1: revisar la exportación a "PDF" — igual
  que en el OVA de ejemplo, hoy genera un archivo HTML con extensión .pdf,
  que no es un PDF real. Definir si se deja así (como en el ejemplo) o se
  agrega una librería de generación de PDF real antes de construir la
  Actividad interactiva.
*/

(function () {
    const embed = document.getElementById('ova-embed');
    if (!embed) return;

    const courseTitle = embed.dataset.courseTitle || '';
    const unitLabel = embed.dataset.unitLabel || '';

    /* ---------- Navegación por secciones (sidebar + selector móvil) ---------- */

    /* ---------- Menú desplegable de Exportar ----------
       El menú (.export-menu) se mueve a ser hijo directo de #ova-embed la
       primera vez que se abre, y se posiciona con position:fixed calculado
       en JS. Esto es necesario por DOS motivos, no solo uno:
       1) .activity-ledger tiene overflow:hidden (para recortar su patrón de
          fondo a las esquinas redondeadas) y recortaba el menú si se
          quedaba dentro de esa tarjeta.
       2) .content-pane.active usa "transform" para su animación de
          transición — por especificación CSS, eso convierte a esa sección
          en el "containing block" de cualquier descendiente position:fixed,
          Y TAMBIÉN atrapa su orden de apilamiento (z-index) dentro del
          stacking context local de esa sección. Aunque el menú se
          posicionara bien, otro elemento de la página podía pintarse
          encima y bloquear el clic.
       Se mueve a #ova-embed (no a document.body) a propósito: #ova-embed
       no tiene transform ni overflow:hidden propios, así que resuelve los
       dos problemas de arriba igual — pero, a diferencia de document.body,
       sigue dentro del namespace #ova-embed del que dependen TODOS los
       estilos de este componente (incluido .export-menu), necesario para
       que el OVA no choque con el CSS de la página que lo incruste
       (Moodle). Moverlo fuera de #ova-embed dejaría el menú sin estilos. */

    const exportMenuByToggle = new Map();

    function closeAllExportMenus() {
        exportMenuByToggle.forEach((menu) => menu.classList.add('hidden'));
    }

    function positionExportMenu(toggleBtn, menu) {
        const btnRect = toggleBtn.getBoundingClientRect();
        const menuRect = menu.getBoundingClientRect();
        const margin = 12;
        let left = btnRect.left;
        let top = btnRect.bottom + 8;
        if (left + menuRect.width > window.innerWidth - margin) {
            left = Math.max(margin, window.innerWidth - margin - menuRect.width);
        }
        if (top + menuRect.height > window.innerHeight - margin) {
            top = btnRect.top - 8 - menuRect.height;
            if (top < margin) top = margin;
        }
        menu.style.left = `${left}px`;
        menu.style.top = `${top}px`;
    }

    embed.querySelectorAll('.export-toggle').forEach((toggle) => {
        const menu = toggle.nextElementSibling;
        if (!menu || !menu.classList.contains('export-menu')) return;
        embed.appendChild(menu);
        exportMenuByToggle.set(toggle, menu);
    });

    window.addEventListener('scroll', closeAllExportMenus, { passive: true, capture: true });
    window.addEventListener('resize', closeAllExportMenus);
    document.addEventListener('click', function (e) {
        if (e.target.closest('.export-menu-wrap') || e.target.closest('.export-menu')) return;
        closeAllExportMenus();
    });

    document.addEventListener('click', function (e) {
        const exportToggle = e.target.closest('.export-toggle');
        if (exportToggle) {
            e.stopPropagation();
            const menu = exportMenuByToggle.get(exportToggle);
            if (menu) {
                const willOpen = menu.classList.contains('hidden');
                closeAllExportMenus();
                if (willOpen) {
                    menu.classList.remove('hidden');
                    positionExportMenu(exportToggle, menu);
                }
            }
        }

        const exportOption = e.target.closest('.export-option');
        if (exportOption) {
            e.stopPropagation();
            const scope = exportOption.dataset.exportScope;
            const format = exportOption.dataset.exportFormat;
            exportActivity(scope, format);
            closeAllExportMenus();
        }
    });

    function activateSection(target) {
        document.querySelectorAll('.sidebar-link').forEach((l) => {
            l.classList.toggle('active', l.dataset.target === target);
        });
        document.querySelectorAll('.content-pane').forEach((p) => {
            p.classList.toggle('active', p.id === target);
        });
        const mobileNav = document.getElementById('mobile-nav');
        if (mobileNav) mobileNav.value = target;
    }

    embed.addEventListener('click', function (e) {
        const sidebarLink = e.target.closest('.sidebar-link');
        if (sidebarLink) {
            e.preventDefault();
            activateSection(sidebarLink.dataset.target);
        }

        if (e.target.matches('.activity-subnav-btn')) {
            const section = e.target.dataset.activitySection;
            document.querySelectorAll('.activity-subnav-btn').forEach((b) => {
                b.classList.remove('btn-main');
                b.classList.add('btn-soft');
            });
            e.target.classList.remove('btn-soft');
            e.target.classList.add('btn-main');
            document.querySelectorAll('.activity-section').forEach((s) => s.classList.add('hidden'));
            const activeSection = document.getElementById(section);
            if (activeSection) activeSection.classList.remove('hidden');
        }
    });

    const mobileNav = document.getElementById('mobile-nav');
    if (mobileNav) {
        mobileNav.addEventListener('change', function () {
            activateSection(this.value);
        });
    }

    /* ---------- Contador de caracteres ---------- */

    embed.querySelectorAll('textarea[maxlength]').forEach((textarea) => {
        const counter = embed.querySelector(`[data-counter-for="${textarea.id}"]`);
        if (!counter) return;
        counter.textContent = `${textarea.value.length}/${textarea.getAttribute('maxlength')}`;
        textarea.addEventListener('input', function () {
            counter.textContent = `${this.value.length}/${this.getAttribute('maxlength')}`;
        });
    });

    /* ---------- Guardar / restaurar / limpiar avance (genérico vía data-track) ----------
       No hay un bloque de UI dedicado a "guardar y retomar": el avance se
       restaura solo al cargar la página (si hay algo guardado), y cada
       actividad guarda/limpia su propio progreso con los botones locales
       .local-save-btn / .local-clear-btn (junto a "Exportar"). Guardar
       siempre guarda TODOS los campos data-track de la unidad a la vez;
       Limpiar solo actúa sobre los campos data-track dentro del
       [data-export-scope] más cercano al botón — así cada unidad puede
       tener tantos botones locales como actividades tenga, sin tocar
       este script. */

    function getTrackedFields() {
        return Array.from(embed.querySelectorAll('[data-track]'));
    }

    function getScopeTrackedFields(scope) {
        const container = embed.querySelector(`[data-export-scope="${scope}"]`);
        return container ? Array.from(container.querySelectorAll('[data-track]')) : [];
    }

    const saveKey = embed.dataset.storageKey || 'ova_progress';

    function saveAllProgress(statusEl) {
        const progress = {};
        getTrackedFields().forEach((el) => {
            progress[el.id] = el.type === 'checkbox' ? el.checked : el.value;
        });
        localStorage.setItem(saveKey, JSON.stringify(progress));
        if (statusEl) statusEl.textContent = 'Guardado exitoso.';
    }

    function restoreAllProgress(statusEl) {
        const saved = localStorage.getItem(saveKey);
        if (!saved) {
            if (statusEl) statusEl.textContent = 'No hay avance guardado.';
            return;
        }
        const progress = JSON.parse(saved);
        getTrackedFields().forEach((el) => {
            if (!(el.id in progress)) return;
            if (el.type === 'checkbox') {
                el.checked = Boolean(progress[el.id]);
            } else {
                el.value = progress[el.id];
                el.dispatchEvent(new Event('input'));
            }
        });
        if (statusEl) statusEl.textContent = 'Avance restaurado.';
    }

    function clearScopeFields(scope, statusEl) {
        const fields = getScopeTrackedFields(scope);
        if (!fields.length) return;
        fields.forEach((el) => {
            if (el.type === 'checkbox') {
                el.checked = false;
            } else if (el.tagName === 'SELECT') {
                el.selectedIndex = 0;
                el.dispatchEvent(new Event('change'));
            } else {
                el.value = '';
                el.dispatchEvent(new Event('input'));
            }
        });
        // Persiste el limpiado también en localStorage: si no se actualiza
        // aquí, el auto-restore al recargar la página traería de vuelta los
        // valores "limpiados" porque seguirían guardados de un Guardar previo.
        const saved = localStorage.getItem(saveKey);
        if (saved) {
            const progress = JSON.parse(saved);
            fields.forEach((el) => {
                progress[el.id] = el.type === 'checkbox' ? false : '';
            });
            localStorage.setItem(saveKey, JSON.stringify(progress));
        }
        if (statusEl) statusEl.textContent = 'Campos limpiados.';
        // El botón "Limpiar" está al final de un formulario largo (varios
        // campos más arriba, fuera de la vista). Sin esto, el usuario limpia
        // los campos pero se queda mirando la fila de botones, sin ver que
        // los campos de más arriba quedaron vacíos — misma idea que el fix
        // de "Reiniciar" del cuestionario: llevar la vista de vuelta al
        // inicio de la actividad que se acaba de limpiar.
        const scopeContainer = embed.querySelector(`[data-export-scope="${scope}"]`);
        if (scopeContainer) scopeContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Restaura el avance guardado (si lo hay) apenas carga la página, sin
    // necesidad de un botón "Restaurar" dedicado.
    restoreAllProgress(null);

    document.querySelectorAll('.local-save-btn').forEach((btn) => {
        const scope = btn.dataset.statusTarget;
        const status = scope ? embed.querySelector(`[data-status-for="${scope}"]`) : null;
        btn.addEventListener('click', () => saveAllProgress(status));
    });

    document.querySelectorAll('.local-clear-btn').forEach((btn) => {
        const scope = btn.dataset.clearScope;
        const status = scope ? embed.querySelector(`[data-status-for="${scope}"]`) : null;
        btn.addEventListener('click', () => clearScopeFields(scope, status));
    });

    /* ---------- Actividades por pasos (opcional) ----------
       Cuando una actividad tiene muchos campos, envolver los grupos en
       <div class="activity-steps"><div class="activity-step" data-step="1">
       .../div><div class="activity-step" data-step="2">.../div>...
       <div class="step-nav">...botones .step-prev-btn/.step-next-btn y un
       <span class="step-indicator">...</span></div></div> permite navegar
       entre pasos con Anterior/Siguiente en vez de un solo formulario largo.
       Guardar/Limpiar/Exportar quedan FUERA de .activity-steps (en el mismo
       .field-panel) para que sigan aplicando a todos los campos de la
       actividad sin importar qué paso esté visible — collectExportFields()
       y getScopeTrackedFields() ya recorren todo el contenedor con
       querySelectorAll('[data-track]'), que encuentra los campos aunque su
       paso esté oculto con display:none. Si una unidad no usa este
       envoltorio, este bloque simplemente no hace nada. */
    document.querySelectorAll('.activity-steps').forEach((wrap) => {
        const steps = Array.from(wrap.querySelectorAll(':scope > .activity-step'));
        if (steps.length < 2) return;
        const prevBtn = wrap.querySelector('.step-prev-btn');
        const nextBtn = wrap.querySelector('.step-next-btn');
        const indicator = wrap.querySelector('.step-indicator');
        let current = 0;
        function render() {
            steps.forEach((s, i) => s.classList.toggle('active', i === current));
            if (indicator) indicator.textContent = `Paso ${current + 1} de ${steps.length}`;
            if (prevBtn) prevBtn.disabled = current === 0;
            if (nextBtn) nextBtn.disabled = current === steps.length - 1;
        }
        if (prevBtn) prevBtn.addEventListener('click', () => {
            if (current === 0) return;
            current--;
            render();
            wrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        if (nextBtn) nextBtn.addEventListener('click', () => {
            if (current === steps.length - 1) return;
            current++;
            render();
            wrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        render();
    });

    /* ---------- Selección visual de una sola opción (choice-cards) ----------
       Tarjetas cliqueables (con ícono) para elegir UNA opción entre varias
       cerradas, en vez de un campo de texto libre. Se vinculan a un <select>
       oculto que conserva el atributo data-track real — así guardar/
       restaurar/limpiar/exportar siguen funcionando sin ningún cambio,
       porque ese código solo sabe leer/escribir .value de cualquier campo
       con data-track, sin importar si es visible. El estado visual se
       recalcula siempre a partir del valor real del <select> (al iniciar,
       y cada vez que ese valor cambia por cualquier vía: clic en una
       tarjeta, restaurar avance guardado, o el botón Limpiar). */
    document.querySelectorAll('.choice-cards[data-choice-for]').forEach((group) => {
        const select = document.getElementById(group.dataset.choiceFor);
        if (!select) return;
        const cards = Array.from(group.querySelectorAll('.choice-card'));
        function sync() {
            cards.forEach((card) => {
                card.classList.toggle('selected', card.dataset.choiceValue === select.value);
            });
        }
        cards.forEach((card) => {
            card.addEventListener('click', () => {
                select.value = card.dataset.choiceValue;
                select.dispatchEvent(new Event('change'));
                sync();
            });
        });
        select.addEventListener('change', sync);
        select.addEventListener('input', sync);
        sync();
    });

    /* ---------- Checklist de chips de selección múltiple (chip-multi) ----------
       Misma idea que las choice-cards, pero para varias opciones a la vez
       (ej. bases de datos consultadas, criterios de evaluación aplicados).
       El valor combinado (lista separada por comas, más el texto de "Otra"
       si aplica) se guarda en un <input type="hidden"> con data-track, así
       se exporta como una línea de texto legible sin tocar la lógica de
       exportación existente. */
    document.querySelectorAll('.chip-multi[data-choice-for]').forEach((group) => {
        const hidden = document.getElementById(group.dataset.choiceFor);
        if (!hidden) return;
        const chips = Array.from(group.querySelectorAll('.chip-toggle'));
        const otherWrap = document.querySelector(`.chip-other-wrap[data-choice-for="${group.dataset.choiceFor}"]`);
        const otherInput = otherWrap ? otherWrap.querySelector('input') : null;
        const otherChip = chips.find((c) => c.dataset.chipOther !== undefined);

        function applyValue() {
            const labels = chips.filter((c) => c.classList.contains('selected') && c.dataset.chipOther === undefined).map((c) => c.dataset.chipValue);
            if (otherChip && otherChip.classList.contains('selected') && otherInput && otherInput.value.trim()) {
                labels.push(otherInput.value.trim());
            }
            hidden.value = labels.join(', ');
        }

        function syncFromHidden() {
            const parts = (hidden.value || '').split(',').map((s) => s.trim()).filter(Boolean);
            const knownLabels = chips.filter((c) => c.dataset.chipOther === undefined).map((c) => c.dataset.chipValue);
            chips.forEach((chip) => {
                if (chip.dataset.chipOther === undefined) {
                    chip.classList.toggle('selected', parts.includes(chip.dataset.chipValue));
                }
            });
            const leftover = parts.filter((p) => !knownLabels.includes(p));
            if (otherChip) {
                otherChip.classList.toggle('selected', leftover.length > 0);
                if (otherWrap) otherWrap.classList.toggle('active', leftover.length > 0);
                if (otherInput) otherInput.value = leftover.join(', ');
            }
        }

        chips.forEach((chip) => {
            chip.addEventListener('click', () => {
                if (chip.dataset.chipOther !== undefined) {
                    chip.classList.toggle('selected');
                    const active = chip.classList.contains('selected');
                    if (otherWrap) otherWrap.classList.toggle('active', active);
                    if (!active && otherInput) otherInput.value = '';
                    if (active && otherInput) otherInput.focus();
                } else {
                    chip.classList.toggle('selected');
                }
                // No se dispara un evento sobre "hidden" aquí a propósito: el
                // clic ya actualizó el estado visual de forma directa, y
                // volver a sincronizar desde hidden.value (pensado para
                // cambios EXTERNOS como restaurar avance o Limpiar) podría
                // deseleccionar la tarjeta "Otra" mientras su campo de texto
                // todavía está vacío (recién elegida, sin escribir aún).
                applyValue();
            });
        });
        if (otherInput) {
            otherInput.addEventListener('input', applyValue);
        }
        // Estos dos sí cubren cambios externos al valor real (restaurar
        // avance guardado, o el botón Limpiar poniendo hidden.value = '').
        hidden.addEventListener('input', syncFromHidden);
        hidden.addEventListener('change', syncFromHidden);
        syncFromHidden();
    });

    /* ---------- Lista dinámica de "agregar ítem" (item-list) ----------
       Para campos que antes eran 2-4 cajas de texto sueltas para el mismo
       tipo de dato (causas, efectos, objetivos específicos, categorías de
       estudio...). El estudiante escribe un ítem, lo agrega (botón o Enter)
       y aparece como una tarjeta con botón de quitar. Los ítems se guardan
       en un <textarea> real pero oculto (data-track), uno por línea — así
       guardar/restaurar/limpiar/exportar siguen sin cambios, y el texto
       exportado queda legible (una línea por ítem). */
    document.querySelectorAll('.item-list[data-item-for]').forEach((wrap) => {
        const native = document.getElementById(wrap.dataset.itemFor);
        if (!native) return;
        const input = wrap.querySelector('.item-list-input');
        const addBtn = wrap.querySelector('.item-list-add');
        const chipsWrap = wrap.querySelector('.item-list-chips');
        const maxItems = parseInt(wrap.dataset.itemMax || '6', 10);
        let justAdded = false;

        function getItems() {
            return (native.value || '').split('\n').map((s) => s.trim()).filter(Boolean);
        }
        function setItems(items) {
            native.value = items.join('\n');
        }
        function render() {
            const items = getItems();
            if (chipsWrap) {
                chipsWrap.innerHTML = '';
                items.forEach((text, idx) => {
                    const chip = document.createElement('span');
                    chip.className = 'item-chip' + (justAdded && idx === items.length - 1 ? ' chip-new' : '');
                    const label = document.createElement('span');
                    label.textContent = text;
                    chip.appendChild(label);
                    const removeBtn = document.createElement('button');
                    removeBtn.type = 'button';
                    removeBtn.className = 'item-remove';
                    removeBtn.setAttribute('aria-label', 'Quitar');
                    removeBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
                    removeBtn.addEventListener('click', () => {
                        const current = getItems();
                        current.splice(idx, 1);
                        setItems(current);
                        render();
                    });
                    chip.appendChild(removeBtn);
                    chipsWrap.appendChild(chip);
                });
            }
            justAdded = false;
            const atMax = items.length >= maxItems;
            if (addBtn) addBtn.disabled = atMax;
            if (input) input.disabled = atMax;
        }
        function addCurrent() {
            if (!input) return;
            const text = input.value.trim();
            if (!text) return;
            const items = getItems();
            if (items.length >= maxItems) return;
            items.push(text);
            setItems(items);
            input.value = '';
            justAdded = true;
            render();
            input.focus();
        }
        if (addBtn) addBtn.addEventListener('click', addCurrent);
        if (input) {
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    addCurrent();
                }
            });
        }
        // Cambios externos (restaurar avance guardado, botón Limpiar).
        native.addEventListener('input', render);
        native.addEventListener('change', render);
        render();
    });

    /* ---------- Mini-tabla de filas repetibles (row-list) ----------
       Igual idea que item-list, pero para datos con varias columnas por
       fila (ej. matriz de consistencia: pregunta/objetivo/categoría/
       indicador). Cada fila se guarda como una sola línea de texto con
       formato "Columna: valor | Columna: valor..." dentro del mismo
       <textarea> oculto con data-track, para que el texto exportado sea
       legible sin tener que enseñarle este formato a nadie. */
    document.querySelectorAll('.row-list[data-row-for]').forEach((wrap) => {
        const native = document.getElementById(wrap.dataset.rowFor);
        if (!native) return;
        const cols = (wrap.dataset.rowCols || '').split(',').map((s) => s.trim()).filter(Boolean);
        if (!cols.length) return;
        const colInputs = Array.from(wrap.querySelectorAll('.row-list-col'));
        const addBtn = wrap.querySelector('.row-list-add');
        const tableWrap = wrap.querySelector('.row-list-table-wrap');
        const tbody = wrap.querySelector('.row-list-body');
        const maxRows = parseInt(wrap.dataset.rowMax || '6', 10);

        function parseRow(line) {
            const values = cols.map(() => '');
            line.split(' | ').forEach((segment) => {
                const sepIdx = segment.indexOf(': ');
                if (sepIdx === -1) return;
                const label = segment.slice(0, sepIdx).trim();
                const value = segment.slice(sepIdx + 2).trim();
                const colIdx = cols.indexOf(label);
                if (colIdx !== -1) values[colIdx] = value;
            });
            return values;
        }
        function formatRow(values) {
            return cols.map((c, i) => `${c}: ${values[i] || ''}`).join(' | ');
        }
        function getRows() {
            return (native.value || '').split('\n').map((s) => s.trim()).filter(Boolean).map(parseRow);
        }
        function setRows(rows) {
            native.value = rows.map(formatRow).join('\n');
        }
        function render() {
            const rows = getRows();
            if (tbody) {
                tbody.innerHTML = '';
                rows.forEach((values, idx) => {
                    const tr = document.createElement('tr');
                    values.forEach((v) => {
                        const td = document.createElement('td');
                        td.textContent = v;
                        tr.appendChild(td);
                    });
                    const tdRemove = document.createElement('td');
                    tdRemove.className = 'row-list-remove-cell';
                    const removeBtn = document.createElement('button');
                    removeBtn.type = 'button';
                    removeBtn.className = 'row-list-remove';
                    removeBtn.setAttribute('aria-label', 'Quitar fila');
                    removeBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
                    removeBtn.addEventListener('click', () => {
                        const current = getRows();
                        current.splice(idx, 1);
                        setRows(current);
                        render();
                    });
                    tdRemove.appendChild(removeBtn);
                    tr.appendChild(tdRemove);
                    tbody.appendChild(tr);
                });
            }
            if (tableWrap) tableWrap.classList.toggle('hidden', rows.length === 0);
            const atMax = rows.length >= maxRows;
            if (addBtn) addBtn.disabled = atMax;
        }
        function addCurrent() {
            const values = colInputs.map((inp) => inp.value.trim());
            if (values.every((v) => !v)) return;
            const rows = getRows();
            if (rows.length >= maxRows) return;
            rows.push(values);
            setRows(rows);
            colInputs.forEach((inp) => { inp.value = ''; });
            render();
            if (colInputs[0]) colInputs[0].focus();
        }
        if (addBtn) addBtn.addEventListener('click', addCurrent);
        colInputs.forEach((inp) => {
            inp.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    addCurrent();
                }
            });
        });
        native.addEventListener('input', render);
        native.addEventListener('change', render);
        render();
    });

    /* ---------- Exportación de actividades (Word / PDF) ---------- */

    function collectExportFields(container) {
        const fields = [];
        container.querySelectorAll('[data-track]').forEach((el) => {
            if (el.type === 'checkbox') return;
            const label = container.querySelector(`label[for="${el.id}"]`) || embed.querySelector(`label[for="${el.id}"]`);
            const fieldLabel = label ? label.textContent.trim() : el.id;
            fields.push({ label: fieldLabel, value: el.value || 'Sin diligenciar' });
        });
        return fields;
    }

    function buildActivityHtml(scope) {
        const container = document.querySelector(`[data-export-scope="${scope}"]`) || document.getElementById(scope);
        if (!container) return '<p>No se encontró la actividad a exportar.</p>';
        const title = container.dataset.exportTitle || container.id;
        const fields = collectExportFields(container);
        const date = new Date().toLocaleString('es-CO');
        const body = fields.map((f) => `<h3>${f.label}</h3><div class="box">${f.value}</div>`).join('');
        return `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>Respuesta - ${title}</title><style>body{font-family:Arial,sans-serif;color:#263728;line-height:1.55;margin:36px}h1{color:#14532d;margin-bottom:4px}h2{color:#14532d;border-bottom:2px solid #5b9c46;padding-bottom:6px;margin-top:28px}h3{color:#1b5e20;margin-bottom:6px}.meta{color:#46543c;font-size:.95rem;margin-bottom:24px}.box{border:1px solid #cfe6c8;background:#f4f9f2;border-radius:10px;padding:14px;margin:10px 0 18px;white-space:pre-wrap}.footer{margin-top:36px;font-size:.9rem;color:#46543c;text-align:center}</style></head><body><h1>Respuesta de actividad</h1><div class="meta"><strong>Curso:</strong> ${courseTitle}<br><strong>Unidad:</strong> ${unitLabel}<br><strong>Fecha de exportación:</strong> ${date}</div><h2>${title}</h2>${body}<div class="footer">Centro de Innovación en TIC para el apoyo de la Docencia CINTIA - Universidad de Córdoba</div></body></html>`;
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

    // Genera un PDF real (no HTML disfrazado) con la librería jsPDF, cargada
    // vía CDN en index.html (window.jspdf.jsPDF). Reutiliza los mismos
    // campos que ya recolecta collectExportFields() para Word.
    function buildActivityPdf(scope) {
        if (!window.jspdf || !window.jspdf.jsPDF) return null;
        const container = document.querySelector(`[data-export-scope="${scope}"]`) || document.getElementById(scope);
        if (!container) return null;
        const title = container.dataset.exportTitle || container.id;
        const fields = collectExportFields(container);
        const date = new Date().toLocaleString('es-CO');

        const doc = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4' });
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        const margin = 48;
        const maxWidth = pageWidth - margin * 2;
        let y = margin;

        function ensureSpace(lines) {
            const needed = lines * 14;
            if (y + needed > pageHeight - margin) {
                doc.addPage();
                y = margin;
            }
        }

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(16);
        doc.setTextColor(20, 83, 45);
        doc.text('Respuesta de actividad', margin, y);
        y += 22;

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(70, 84, 60);
        [`Curso: ${courseTitle}`, `Unidad: ${unitLabel}`, `Fecha de exportación: ${date}`].forEach((line) => {
            doc.text(line, margin, y);
            y += 14;
        });
        y += 10;

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(13);
        doc.setTextColor(20, 83, 45);
        const titleLines = doc.splitTextToSize(title, maxWidth);
        ensureSpace(titleLines.length + 1);
        doc.text(titleLines, margin, y);
        y += titleLines.length * 16 + 8;

        fields.forEach((f) => {
            doc.setFont('helvetica', 'bold');
            doc.setFontSize(11);
            doc.setTextColor(27, 94, 32);
            const labelLines = doc.splitTextToSize(f.label, maxWidth);
            ensureSpace(labelLines.length + 3);
            doc.text(labelLines, margin, y);
            y += labelLines.length * 14 + 2;

            doc.setFont('helvetica', 'normal');
            doc.setFontSize(10.5);
            doc.setTextColor(38, 55, 40);
            const valueLines = doc.splitTextToSize(String(f.value), maxWidth);
            valueLines.forEach((line) => {
                ensureSpace(1);
                doc.text(line, margin, y);
                y += 13;
            });
            y += 10;
        });

        return doc;
    }

    function exportActivity(scope, format) {
        if (format === 'pdf') {
            const pdfDoc = buildActivityPdf(scope);
            if (pdfDoc) {
                pdfDoc.save(`Respuesta_${scope}.pdf`);
                return;
            }
            // Si jsPDF no cargó (p. ej. sin conexión a internet), no se genera
            // un archivo falso: se avisa en vez de descargar algo que no abre.
            alert('No se pudo generar el PDF (la librería no cargó). Verifica tu conexión a internet e inténtalo de nuevo.');
            return;
        }
        const html = buildActivityHtml(scope);
        // "word" se guarda con extensión .doc (no .docx): es el truco clásico
        // con el que Word abre directamente un archivo HTML sin marcarlo como
        // corrupto. Con extensión ".word" (como estaba antes) Windows no
        // reconoce el archivo y no se podía abrir con doble clic.
        const filename = `Respuesta_${scope}.doc`;
        downloadFile(filename, html);
    }

    /* ---------- Autoevaluación (quiz) ----------
       Las preguntas se leen de un bloque <script type="application/json"
       id="quiz-data"> en el index.html de cada unidad (no se editan aquí,
       para que este archivo siga siendo el mismo en las 3 unidades).
       Si no hay bloque de datos o el arreglo viene vacío, el quiz se
       oculta automáticamente y se muestra un aviso. */

    let quizQuestions = [];
    try {
        const quizDataEl = document.getElementById('quiz-data');
        if (quizDataEl) quizQuestions = JSON.parse(quizDataEl.textContent);
        else if (typeof QUIZ_DATA !== 'undefined') quizQuestions = QUIZ_DATA;
    } catch (e) {
        quizQuestions = [];
    }

    const quizBox = document.getElementById('quiz-box');
    const quizResults = document.getElementById('quiz-results');

    if (quizQuestions.length === 0) {
        if (quizBox) quizBox.innerHTML = '<p class="text-slate-600">La autoevaluación de esta unidad se publicará próximamente.</p>';
        if (quizResults) quizResults.classList.add('hidden');
    } else if (quizBox) {
        let currentQuestion = 0;
        let userAnswers = [];
        const quizTitle = document.getElementById('quiz-title');
        const quizText = document.getElementById('quiz-text');
        const quizOptions = document.getElementById('quiz-options');
        const quizProgress = document.getElementById('quiz-progress');
        const quizScore = document.getElementById('quiz-score');
        const quizFeedback = document.getElementById('quiz-feedback');
        const quizReview = document.getElementById('quiz-review');

        /* Respuesta inmediata: al elegir una opción se bloquea la pregunta y se
           muestra si fue correcta. Temporizador opcional (45 s por pregunta). */
        const TIME_PER_QUESTION = 45;
        let timerOn = false;
        let timerId = null;
        let timeLeft = TIME_PER_QUESTION;

        const fbEl = document.createElement('p');
        fbEl.id = 'quiz-fb';
        fbEl.className = 'quiz-fb';
        fbEl.setAttribute('aria-live', 'polite');
        quizOptions.insertAdjacentElement('afterend', fbEl);

        const toolbar = document.createElement('div');
        toolbar.className = 'quiz-toolbar';
        toolbar.innerHTML = '<button type="button" id="quiz-timer-toggle" class="btn-soft quiz-timer-btn"><i class="fa-solid fa-stopwatch"></i> <span>Activar temporizador</span></button><span id="quiz-timer" class="quiz-timer hidden"></span><span id="quiz-streak" class="quiz-streak"></span>';
        quizBox.insertBefore(toolbar, quizBox.firstChild);
        const timerToggle = document.getElementById('quiz-timer-toggle');
        const timerEl = document.getElementById('quiz-timer');
        const streakEl = document.getElementById('quiz-streak');

        function isAnswered(i) { return userAnswers[i] !== undefined; }
        function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
        function renderTimer() {
            timerEl.textContent = timeLeft + ' s';
            timerEl.classList.toggle('low', timeLeft <= 10);
        }
        function startTimer() {
            stopTimer();
            if (!timerOn || isAnswered(currentQuestion)) return;
            timeLeft = TIME_PER_QUESTION;
            renderTimer();
            timerId = setInterval(() => {
                timeLeft--;
                renderTimer();
                if (timeLeft <= 0) {
                    stopTimer();
                    if (!isAnswered(currentQuestion)) {
                        userAnswers[currentQuestion] = -1;
                        loadQuestion();
                    }
                }
            }, 1000);
        }
        function updateStreak() {
            let score = 0;
            quizQuestions.forEach((q, i) => { if (userAnswers[i] === q.correct) score++; });
            streakEl.innerHTML = '<i class="fa-solid fa-star"></i> ' + score + ' correcta' + (score === 1 ? '' : 's');
        }

        timerToggle.addEventListener('click', () => {
            timerOn = !timerOn;
            timerToggle.querySelector('span').textContent = timerOn ? 'Desactivar temporizador' : 'Activar temporizador';
            timerEl.classList.toggle('hidden', !timerOn);
            if (timerOn) startTimer(); else stopTimer();
        });

        function loadQuestion() {
            const q = quizQuestions[currentQuestion];
            const answered = isAnswered(currentQuestion);
            quizTitle.textContent = `Pregunta ${currentQuestion + 1}`;
            quizText.textContent = q.question;
            quizProgress.textContent = `${currentQuestion + 1}/${quizQuestions.length}`;
            quizOptions.innerHTML = '';
            q.options.forEach((opt, i) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'quiz-option';
                btn.textContent = opt;
                if (answered) {
                    btn.disabled = true;
                    if (i === q.correct) btn.classList.add('correct');
                    else if (userAnswers[currentQuestion] === i) btn.classList.add('wrong');
                } else {
                    btn.addEventListener('click', () => selectOption(i));
                }
                quizOptions.appendChild(btn);
            });
            if (!answered) {
                fbEl.textContent = '';
                fbEl.className = 'quiz-fb';
            } else if (userAnswers[currentQuestion] === q.correct) {
                fbEl.innerHTML = '<i class="fa-solid fa-circle-check"></i> ¡Excelente! Respuesta correcta.';
                fbEl.className = 'quiz-fb ok';
            } else if (userAnswers[currentQuestion] === -1) {
                fbEl.innerHTML = '<i class="fa-solid fa-hourglass-end"></i> Se acabó el tiempo. La respuesta correcta está resaltada.';
                fbEl.className = 'quiz-fb bad';
            } else {
                fbEl.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> ¡Casi! La respuesta correcta está resaltada.';
                fbEl.className = 'quiz-fb bad';
            }
            document.getElementById('quiz-prev').disabled = currentQuestion === 0;
            const nextBtn = document.getElementById('quiz-next');
            nextBtn.textContent = currentQuestion === quizQuestions.length - 1 ? 'Finalizar' : 'Siguiente';
            nextBtn.disabled = !answered;
            updateStreak();
            startTimer();
        }

        function selectOption(index) {
            if (isAnswered(currentQuestion)) return;
            stopTimer();
            userAnswers[currentQuestion] = index;
            loadQuestion();
        }

        document.getElementById('quiz-prev').addEventListener('click', () => {
            if (currentQuestion > 0) {
                currentQuestion--;
                loadQuestion();
            }
        });

        document.getElementById('quiz-next').addEventListener('click', () => {
            if (currentQuestion < quizQuestions.length - 1) {
                currentQuestion++;
                loadQuestion();
            } else {
                showResults();
            }
        });

        function showResults() {
            let score = 0;
            quizReview.innerHTML = '';
            quizQuestions.forEach((q, i) => {
                const correct = userAnswers[i] === q.correct;
                if (correct) score++;
                const reviewItem = document.createElement('div');
                reviewItem.className = correct ? 'p-3 rounded-lg bg-green-50 border border-green-200' : 'p-3 rounded-lg bg-red-50 border border-red-200';
                reviewItem.innerHTML = `<p class="font-bold">${i + 1}. ${q.question}</p><p class="text-sm mt-1">Tu respuesta: ${q.options[userAnswers[i]] || 'Sin responder'}</p>${!correct ? `<p class="text-sm text-green-700">Correcta: ${q.options[q.correct]}</p>` : ''}`;
                quizReview.appendChild(reviewItem);
            });
            stopTimer();
            quizScore.textContent = score;
            const total = quizQuestions.length;
            const ratio = score / total;
            const badge = ratio >= 0.9 ? ['fa-trophy', '¡Logro desbloqueado: dominio de la unidad!'] : ratio >= 0.7 ? ['fa-medal', '¡Logro desbloqueado: buen dominio de la unidad!'] : ratio >= 0.5 ? ['fa-award', 'Logro desbloqueado: vas por buen camino'] : ['fa-seedling', 'Sigue practicando: cada intento cuenta'];
            let badgeEl = document.getElementById('quiz-badge');
            if (!badgeEl) {
                badgeEl = document.createElement('div');
                badgeEl.id = 'quiz-badge';
                badgeEl.className = 'quiz-badge';
                quizResults.insertBefore(badgeEl, quizResults.firstChild);
            }
            badgeEl.innerHTML = '<i class="fa-solid ' + badge[0] + '"></i><span>' + badge[1] + '</span>';
            quizFeedback.textContent = score >= 7 ? '¡Excelente! Demuestras una buena comprensión de la unidad.' : score >= 5 ? 'Buen trabajo. Repasa algunos conceptos clave para fortalecer tu comprensión.' : 'Te recomendamos revisar nuevamente los contenidos de la unidad.';
            quizBox.classList.add('hidden');
            quizResults.classList.remove('hidden');
        }

        const quizRestart = document.getElementById('quiz-restart');
        if (quizRestart) {
            quizRestart.addEventListener('click', () => {
                currentQuestion = 0;
                userAnswers = [];
                stopTimer();
                quizBox.classList.remove('hidden');
                quizResults.classList.add('hidden');
                loadQuestion();
                // El bloque de resultados/revisión puede ser mucho más alto que
                // la primera pregunta del quiz (sobre todo con varias respuestas
                // falladas, donde se listan las correctas). Al reiniciar, el
                // contenido se encoge de golpe pero el navegador no ajusta el
                // scroll solo: si el usuario estaba desplazado hacia abajo para
                // ver el botón "Reiniciar", se queda viendo una pantalla en
                // blanco (el resto de la página, ahora mucho más corta, quedó
                // por encima de donde sigue apuntando el scroll). Se corrige
                // llevando la vista de vuelta al inicio del cuestionario.
                quizBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        }

        loadQuestion();
    }
})();


/* ==========================================================================
   Interactividad adicional (contenido revelable, ruta clicable, progreso de
   la actividad, autoguardado y boceto del mentefacto). Solo agrega
   comportamiento: no cambia textos, colores ni estructura del OVA.
   ========================================================================== */
(function () {
    const embed = document.getElementById('ova-embed');
    if (!embed) return;
    const saveKey = embed.dataset.storageKey || 'ova_progress';
    const seenKey = saveKey + '_seen';

    function activate(target) {
        const link = embed.querySelector('.sidebar-link[data-target="' + target + '"]');
        if (link) link.click();
    }

    /* ---------- Contenido: clave y ejemplo se revelan con un clic ---------- */
    const cards = Array.from(embed.querySelectorAll('#contenido .content-card'));
    let seen = [];
    try { seen = JSON.parse(localStorage.getItem(seenKey) || '[]'); } catch (e) { seen = []; }

    let strip = null;
    const contenido = document.getElementById('contenido');
    if (contenido && cards.length) {
        strip = document.createElement('div');
        strip.className = 'progress-strip';
        strip.innerHTML = '<div class="progress-strip-top"><span><i class="fa-solid fa-map-location-dot"></i> <strong id="seen-count">0</strong> de ' + cards.length + ' temas explorados</span><span id="seen-msg" class="progress-strip-msg"></span></div><div class="progress-bar"><div id="seen-bar" class="progress-bar-fill"></div></div>';
        const firstCard = contenido.querySelector('.section-card');
        if (firstCard) firstCard.insertAdjacentElement('afterend', strip);
    }

    function refreshSeen() {
        cards.forEach((card, i) => card.classList.toggle('is-seen', seen.includes(i)));
        if (!strip) return;
        strip.querySelector('#seen-count').textContent = seen.length;
        strip.querySelector('#seen-bar').style.width = (seen.length / cards.length * 100) + '%';
        strip.querySelector('#seen-msg').innerHTML = seen.length === cards.length ? '<i class="fa-solid fa-trophy"></i> ¡Recorriste todos los temas!' : '';
    }

    cards.forEach((card, i) => {
        const body = card.querySelector('.content-body');
        if (!body) return;
        const key = body.querySelector('.key-note');
        const ex = Array.from(body.querySelectorAll('p')).find((p) => p.querySelector('strong') && /^Ejemplo/.test(p.querySelector('strong').textContent));
        if (!key || !ex) return;
        key.classList.add('reveal-hidden');
        ex.classList.add('reveal-hidden');
        const bar = document.createElement('div');
        bar.className = 'reveal-bar';
        const b1 = document.createElement('button');
        b1.type = 'button';
        b1.className = 'btn-soft reveal-btn';
        b1.innerHTML = '<i class="fa-solid fa-key"></i> Descubre la clave';
        const b2 = document.createElement('button');
        b2.type = 'button';
        b2.className = 'btn-soft reveal-btn hidden';
        b2.innerHTML = '<i class="fa-solid fa-lightbulb"></i> Ver un ejemplo';
        bar.append(b1, b2);
        body.appendChild(bar);
        function markSeen() {
            if (!seen.includes(i)) {
                seen.push(i);
                try { localStorage.setItem(seenKey, JSON.stringify(seen)); } catch (e) {}
            }
            refreshSeen();
        }
        b1.addEventListener('click', () => {
            key.classList.remove('reveal-hidden');
            key.classList.add('reveal-in');
            b1.classList.add('hidden');
            b2.classList.remove('hidden');
        });
        b2.addEventListener('click', () => {
            ex.classList.remove('reveal-hidden');
            ex.classList.add('reveal-in');
            b2.classList.add('hidden');
            markSeen();
        });
        // Si ya lo había explorado, se muestra todo abierto.
        if (seen.includes(i)) {
            key.classList.remove('reveal-hidden');
            ex.classList.remove('reveal-hidden');
            bar.classList.add('hidden');
        }
    });
    refreshSeen();

    /* ---------- Ruta de la unidad: cada parada lleva a su tema ---------- */
    const route = embed.querySelector('#introduccion .route');
    if (route && cards.length) {
        const stops = Array.from(route.querySelectorAll('.route-stop'));
        stops.forEach((stop, i) => {
            if (!cards[i]) return;
            stop.classList.add('route-stop--link');
            stop.setAttribute('role', 'button');
            stop.setAttribute('tabindex', '0');
            stop.setAttribute('title', 'Ir a este tema');
            const go = () => {
                activate('contenido');
                cards.forEach((c, k) => { c.open = k === i; });
                setTimeout(() => cards[i].scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
            };
            stop.addEventListener('click', go);
            stop.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
        });
        const hint = document.createElement('p');
        hint.className = 'route-hint';
        hint.innerHTML = '<i class="fa-solid fa-hand-pointer"></i> Pulsa una parada para ir directo a ese tema.';
        route.insertAdjacentElement('afterend', hint);
    }

    /* ---------- Actividad: progreso de campos + autoguardado + boceto ---------- */
    const activities = Array.from(embed.querySelectorAll('.activity-ledger[data-export-scope]'));
    activities.forEach((act) => {
        const scope = act.dataset.exportScope;
        const panel = act.querySelector('.field-panel');
        if (!panel) return;
        const fields = () => Array.from(act.querySelectorAll('[data-track]')).filter((el) => el.type !== 'checkbox');
        const bar = document.createElement('div');
        bar.className = 'progress-strip progress-strip--activity';
        bar.innerHTML = '<div class="progress-strip-top"><span><i class="fa-solid fa-list-check"></i> <strong class="act-done">0</strong> de <span class="act-total">0</span> campos completados</span><span class="progress-strip-msg act-msg"></span></div><div class="progress-bar"><div class="progress-bar-fill act-fill"></div></div>';
        panel.insertBefore(bar, panel.firstChild);

        const preview = act.querySelector('.mente-preview');
        function renderMentefacto() {
            if (!preview) return;
            const get = (id) => { const el = document.getElementById(id); return el ? (el.value || '').split('\n').map((x) => x.trim()).filter(Boolean) : []; };
            const chips = (id) => {
                const items = get(id);
                if (!items.length) return '<span class="mente-empty">Aún vacío</span>';
                return items.map((t) => { const n = document.createElement('span'); n.className = 'mente-chip'; n.textContent = t; return n.outerHTML; }).join('');
            };
            preview.innerHTML = '<p class="mente-title"><i class="fa-solid fa-diagram-project"></i> Así va tu mentefacto</p>'
                + '<div class="mente-row"><span class="mente-label">Supraordinadas</span><div class="mente-chips">' + chips('supraordinadas') + '</div></div>'
                + '<div class="mente-link"></div>'
                + '<div class="mente-row mente-row--core"><div class="mente-chips mente-side">' + chips('isoordinadas') + '</div><div class="mente-core">Didáctica</div><span class="mente-label mente-label--side">← Isoordinadas</span></div>'
                + '<div class="mente-link"></div>'
                + '<div class="mente-row"><span class="mente-label">Infraordinadas / exclusiones</span><div class="mente-chips">' + chips('infraordinadas') + '</div></div>';
        }

        function updateProgress() {
            const all = fields();
            const done = all.filter((el) => (el.value || '').trim() !== '').length;
            bar.querySelector('.act-done').textContent = done;
            bar.querySelector('.act-total').textContent = all.length;
            bar.querySelector('.act-fill').style.width = (all.length ? done / all.length * 100 : 0) + '%';
            bar.querySelector('.act-msg').innerHTML = all.length && done === all.length ? '<i class="fa-solid fa-circle-check"></i> ¡Actividad completa!' : '';
            renderMentefacto();
        }

        const status = act.querySelector('[data-status-for="' + scope + '"]');
        let saveTimer = null;
        function autosave() {
            clearTimeout(saveTimer);
            saveTimer = setTimeout(() => {
                const progress = {};
                Array.from(embed.querySelectorAll('[data-track]')).forEach((el) => {
                    progress[el.id] = el.type === 'checkbox' ? el.checked : el.value;
                });
                try {
                    localStorage.setItem(saveKey, JSON.stringify(progress));
                    if (status) status.textContent = 'Guardado automático ✓';
                } catch (e) {}
            }, 900);
        }

        // Los eventos "input"/"change" que dispara el propio script no burbujean, pero sí pasan por la fase de captura.
        ['input', 'change'].forEach((evt) => {
            act.addEventListener(evt, (e) => {
                if (e.target.matches && e.target.matches('[data-track]')) {
                    updateProgress();
                    if (e.isTrusted) autosave();
                }
            }, true);
        });
        // Agregar/quitar ítems, elegir tarjetas y "Limpiar" cambian valores sin evento propio: se recalcula tras el clic.
        act.addEventListener('click', (e) => {
            if (e.target.closest('.item-list-add, .item-remove, .choice-card, .chip-toggle, .local-clear-btn')) {
                const isClear = !!e.target.closest('.local-clear-btn');
                setTimeout(() => { updateProgress(); if (!isClear) autosave(); }, 0);
            }
        });
        act.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('item-list-input')) {
                setTimeout(() => { updateProgress(); autosave(); }, 0);
            }
        });

        setTimeout(updateProgress, 0);
    });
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

/* Actividad "Construyendo mi mentefacto": 6 elementos en 3 pantallas de 2. */
pantallasDeDosPorHijos(document.getElementById('mentefacto-pantallas'));
