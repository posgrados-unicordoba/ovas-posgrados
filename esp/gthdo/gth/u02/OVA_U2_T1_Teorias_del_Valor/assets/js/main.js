document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const joinList = arr => arr.length <= 1 ? (arr[0] || '') : arr.slice(0, -1).join(', ') + ' y ' + arr[arr.length - 1];

    /* =====================================================
       NAVEGACIÓN ENTRE SECCIONES
       ===================================================== */
    const panes = Array.from(document.querySelectorAll('.content-pane'));
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const mobileNav = document.getElementById('mobile-nav');

    function switchPane(targetId, scroll) {
        const idx = panes.findIndex(p => p.id === targetId);
        if (idx < 0) return;
        panes.forEach(p => p.classList.toggle('active', p.id === targetId));
        sidebarLinks.forEach(l => {
            const on = l.dataset.target === targetId;
            l.classList.toggle('active', on);
            if (on) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current');
        });
        if (mobileNav) mobileNav.value = targetId;
        if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    sidebarLinks.forEach(l => l.addEventListener('click', e => { e.preventDefault(); switchPane(l.dataset.target, true); }));
    if (mobileNav) mobileNav.addEventListener('change', () => switchPane(mobileNav.value, true));
    switchPane('introduccion', false);

    /* =====================================================
       ACORDEÓN Y TARJETAS FLIP
       ===================================================== */
    document.addEventListener('click', e => {
        const btn = e.target.closest('#ova-embed .accordion-btn');
        if (!btn) return;
        const open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!open));
        btn.nextElementSibling.hidden = open;
    });
    document.querySelectorAll('.flip-card').forEach(card => {
        const toggle = () => card.classList.toggle('flipped');
        card.addEventListener('click', toggle);
        card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });

    /* =====================================================
       PESTAÑAS Y SELECTORES (contenido, línea de tiempo, comparativo)
       ===================================================== */
    document.querySelectorAll('.js-switch').forEach(group => {
        const tabs = Array.from(group.querySelectorAll('[role="tab"]')).filter(t => t.closest('.js-switch') === group);
        const select = tab => {
            tabs.forEach(t => {
                const on = t === tab;
                t.setAttribute('aria-selected', String(on));
                t.tabIndex = on ? 0 : -1;
                document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
            });
        };
        tabs.forEach((t, i) => {
            t.tabIndex = t.getAttribute('aria-selected') === 'true' ? 0 : -1;
            t.addEventListener('click', () => select(t));
            t.addEventListener('keydown', e => {
                const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
                if (!d) return;
                e.preventDefault();
                const n = tabs[(i + d + tabs.length) % tabs.length];
                select(n);
                n.focus();
            });
        });
    });
    document.querySelectorAll('.js-next-tab').forEach(b => b.addEventListener('click', () => {
        const tab = document.getElementById(b.dataset.tab);
        tab.click();
        tab.closest('.topic-shell').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));

    /* =====================================================
       ACTIVIDAD: AUDITA CUATRO DECISIONES
       ===================================================== */
    const ENFOQUES = [
        { id: 'share', label: 'Shareholder Theory', icon: 'fa-sack-dollar' },
        { id: 'stake', label: 'Stakeholder Theory', icon: 'fa-people-group' },
        { id: 'cc', label: 'Capitalismo Consciente', icon: 'fa-seedling' }
    ];
    const PILARES = [
        { id: 'proposito', label: 'Propósito Superior', icon: 'fa-compass' },
        { id: 'stakeholders', label: 'Integración de Stakeholders', icon: 'fa-handshake' },
        { id: 'liderazgo', label: 'Liderazgo Consciente', icon: 'fa-user-tie' },
        { id: 'cultura', label: 'Cultura Consciente', icon: 'fa-people-roof' },
        { id: 'ninguno', label: 'Ninguno de los 4 pilares', icon: 'fa-ban', none: true }
    ];
    const DIMENSIONES = [
        { id: 'eco', label: 'Económica', icon: 'fa-coins' },
        { id: 'soc', label: 'Social', icon: 'fa-users' },
        { id: 'amb', label: 'Ambiental', icon: 'fa-leaf' }
    ];
    const lbl = (list, id) => list.find(x => x.id === id).label;

    const DECISIONES = [
        {
            titular: 'Una empresa de manufactura anuncia el despido del 15 % de su personal para elevar la utilidad del trimestre y repartir mayores dividendos.',
            key: { enfoque: 'share', pilares: ['ninguno'], tbl: ['eco'] },
            explicacion: 'La decisión prioriza la utilidad del trimestre y el dividendo del accionista por encima de cualquier otro grupo. Es el enfoque de la Shareholder Theory: el valor se mide por el retorno financiero. No hay un propósito superior, ni integración de otros grupos de interés, ni liderazgo o cultura orientados a un fin más amplio; y el criterio de decisión es solo económico.'
        },
        {
            titular: 'Una empresa agroindustrial consulta a sus empleados, proveedores y a la comunidad antes de abrir una nueva planta y ajusta el proyecto con sus observaciones, aunque la utilidad del primer año será menor.',
            key: { enfoque: 'stake', pilares: ['stakeholders'], tbl: ['eco', 'soc'] },
            explicacion: 'La empresa reconoce que su decisión afecta a más grupos que los accionistas y los consulta antes de actuar, aun a costa de la utilidad del primer año. Es Stakeholder Theory. Está presente la Integración de Stakeholders, pero no hay un propósito superior declarado ni un liderazgo y una cultura conscientes descritos; por eso todavía no es Capitalismo Consciente. Incorpora criterios económicos y sociales.'
        },
        {
            titular: 'Una cooperativa de servicios define como propósito "mejorar la calidad de vida de sus asociados y sus familias". Elige y evalúa a sus líderes por su capacidad de servir, forma a su gente en esa cultura de servicio, informa a asociados, empleados y proveedores, y publica un balance con resultados sociales y financieros.',
            key: { enfoque: 'cc', pilares: ['proposito', 'stakeholders', 'liderazgo', 'cultura'], tbl: ['eco', 'soc'] },
            explicacion: 'La cooperativa tiene un propósito superior y lo practica: en cómo elige y evalúa a sus líderes (liderazgo consciente), en su cultura de servicio (cultura consciente) y en cómo integra e informa a sus grupos de interés. Están presentes los 4 pilares del Capitalismo Consciente. Mide resultados económicos y sociales.'
        },
        {
            titular: 'Una cadena de tiendas afirma en su publicidad que "su gente es lo primero", pero mantiene contratos de corto plazo, salarios por debajo del mercado y alta rotación, mientras reparte dividendos récord.',
            key: { enfoque: 'share', pilares: ['ninguno'], tbl: ['eco'] },
            explicacion: 'El mensaje publicitario habla de las personas, pero las decisiones reales (contratos cortos, salarios bajos, alta rotación y dividendos récord) priorizan al accionista. Es Shareholder Theory con discurso de stakeholder: un propósito declarado pero no practicado no cuenta como pilar. Ninguno de los 4 pilares está presente y el criterio es solo económico.'
        }
    ];
    const REC_MIN = 500, REC_MAX = 1000;
    const REC_PROMPT = 'Si fueras asesor de la junta directiva, ¿cuál de estas cuatro decisiones recomendarías para una empresa que quiere crear valor sostenible, y por qué? Menciona qué tipo de capital intangible (humano, estructural o relacional) se vería más afectado por esa decisión.';
    const READINGS = [
        { key: 'enfoque', name: 'Enfoque', title: 'Enfoque que refleja la decisión', help: 'Elige una opción.' },
        { key: 'pilares', name: 'Pilares', title: 'Pilares del Capitalismo Consciente presentes', help: 'Marca todos los que apliquen, o "Ninguno de los 4 pilares".' },
        { key: 'tbl', name: 'Dimensiones TBL', title: 'Dimensiones del Triple Bottom Line que incorpora en su criterio', help: 'Marca al menos una.' }
    ];
    const REC_STEP = DECISIONES.length * READINGS.length;   // 12
    const TOTAL_STEPS = REC_STEP + 1;                         // 13

    const audit = {
        step: 0,
        answers: [],
        rec: '',
        verified: false,
        lastResult: null
    };
    function resetAuditState() {
        audit.step = 0;
        audit.answers = DECISIONES.map(() => ({ enfoque: null, pilares: [], tbl: [] }));
        audit.rec = '';
        audit.verified = false;
        audit.lastResult = null;
    }
    resetAuditState();

    const elAudit = document.getElementById('audit');
    const elSteps = document.getElementById('auditSteps');
    const elStage = document.getElementById('auditStage');
    const elTitle = document.getElementById('auditStepTitle');
    const elBar = document.getElementById('auditProgress');
    const elPrev = document.getElementById('auditPrev');
    const elNext = document.getElementById('auditNext');
    const elNotice = document.getElementById('auditNotice');
    const elResults = document.getElementById('auditResults');
    const elScore = document.getElementById('auditScore');
    const elGlobal = document.getElementById('auditGlobalMsg');
    const elReview = document.getElementById('auditReview');
    const elExportMsg = document.getElementById('auditExportMsg');

    const readingDone = (a, key) => key === 'enfoque' ? !!a.enfoque : a[key].length > 0;
    const cardComplete = a => READINGS.every(r => readingDone(a, r.key));
    const recLen = () => audit.rec.length;
    const recOk = () => recLen() >= REC_MIN && recLen() <= REC_MAX;
    const allComplete = () => audit.answers.every(cardComplete) && recOk();
    const stepInfo = s => s >= REC_STEP ? { rec: true } : { d: Math.floor(s / READINGS.length), r: s % READINGS.length };

    function choiceHTML(item, name, type, checked, extraClass) {
        return `<label class="choice ${type === 'radio' ? 'is-radio' : ''} ${extraClass || ''} ${checked ? 'checked' : ''}">
            <input type="${type}" name="${name}" value="${item.id}" ${checked ? 'checked' : ''}>
            <span class="choice-icon"><i class="fa-solid ${item.icon}"></i></span>
            <span class="choice-text">${esc(item.label)}</span>
            <span class="choice-check"><i class="fa-solid fa-check"></i></span>
        </label>`;
    }

    function renderStepper() {
        const cur = stepInfo(audit.step);
        elSteps.innerHTML = '';
        for (let i = 0; i <= DECISIONES.length; i++) {
            const isRec = i === DECISIONES.length;
            const done = isRec ? recOk() : cardComplete(audit.answers[i]);
            const current = isRec ? cur.rec : (!cur.rec && cur.d === i);
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'step-btn lift' + (current ? ' current' : '') + (done ? ' done' : '');
            b.setAttribute('aria-current', current ? 'step' : 'false');
            b.setAttribute('aria-label', (isRec ? 'Recomendación' : `Decisión ${i + 1}`) + (done ? ', completa' : ', pendiente'));
            b.innerHTML = `<span class="step-num">${done ? '<i class="fa-solid fa-check"></i>' : (isRec ? '<i class="fa-solid fa-pen"></i>' : i + 1)}</span><span class="step-label">${isRec ? 'Recomendación' : 'Decisión ' + (i + 1)}</span>`;
            b.addEventListener('click', () => { goStep(isRec ? REC_STEP : i * READINGS.length); });
            elSteps.appendChild(b);
        }
    }

    function caseCardHTML(tagIcon, tag, text) {
        return `<div class="case-card clamped" id="auditCase">
                <p class="case-tag"><i class="fa-solid ${tagIcon}"></i> ${tag}</p>
                <p class="case-text">${esc(text)}</p>
                <button type="button" class="case-toggle" id="auditCaseToggle" aria-expanded="false" hidden><span>Ver caso completo</span> <i class="fa-solid fa-chevron-down"></i></button>
            </div>`;
    }
    function bindCaseToggle() {
        const card = document.getElementById('auditCase');
        const btn = document.getElementById('auditCaseToggle');
        const txt = card.querySelector('.case-text');
        const update = () => {
            if (!card.classList.contains('clamped')) return;
            btn.hidden = !(txt.scrollHeight > txt.clientHeight + 2);
        };
        update();
        if (window.ResizeObserver) new ResizeObserver(update).observe(txt);
        btn.addEventListener('click', () => {
            const open = card.classList.toggle('clamped') === false;
            btn.setAttribute('aria-expanded', String(open));
            btn.querySelector('span').textContent = open ? 'Ver menos' : 'Ver caso completo';
        });
    }

    function renderReading(di, ri) {
        const a = audit.answers[di];
        const d = DECISIONES[di];
        const R = READINGS[ri];
        let options = '';
        if (R.key === 'enfoque') options = `<div class="choice-grid cols-3">${ENFOQUES.map(e => choiceHTML(e, 'enfoque', 'radio', a.enfoque === e.id)).join('')}</div>`;
        if (R.key === 'pilares') options = `<div class="choice-grid chips">${PILARES.map(p => choiceHTML(p, 'pilares', 'checkbox', a.pilares.includes(p.id), 'chip' + (p.none ? ' choice-none' : ''))).join('')}</div>`;
        if (R.key === 'tbl') options = `<div class="choice-grid chips chips-3">${DIMENSIONES.map(t => choiceHTML(t, 'tbl', 'checkbox', a.tbl.includes(t.id), 'chip')).join('')}</div>`;
        const pills = READINGS.map((x, k) => `<span class="reading-pill${k === ri ? ' current' : ''}${readingDone(a, x.key) ? ' done' : ''}">${readingDone(a, x.key) ? '<i class="fa-solid fa-check"></i> ' : ''}${esc(x.name)}</span>`).join('');
        elStage.innerHTML = `
            ${caseCardHTML('fa-building', `Decisión ${di + 1} de ${DECISIONES.length} · empresa ficticia`, d.titular)}
            <div class="reading-pills" aria-hidden="true">${pills}</div>
            <fieldset class="read-block">
                <legend>${esc(R.title)} <small>${esc(R.help)}</small></legend>
                ${options}
            </fieldset>`;
        bindCaseToggle();

        elStage.querySelectorAll('input').forEach(inp => {
            inp.addEventListener('change', () => {
                if (inp.name === 'enfoque') {
                    a.enfoque = inp.value;
                } else if (inp.name === 'pilares') {
                    if (inp.value === 'ninguno') {
                        a.pilares = inp.checked ? ['ninguno'] : [];
                    } else {
                        const set = a.pilares.filter(x => x !== 'ninguno' && x !== inp.value);
                        if (inp.checked) set.push(inp.value);
                        a.pilares = PILARES.map(p => p.id).filter(id => set.includes(id));
                    }
                } else if (inp.name === 'tbl') {
                    const set = a.tbl.filter(x => x !== inp.value);
                    if (inp.checked) set.push(inp.value);
                    a.tbl = DIMENSIONES.map(t => t.id).filter(id => set.includes(id));
                }
                syncChoices(a);
                elStage.querySelectorAll('.reading-pill').forEach((p, k) => {
                    const ok = readingDone(a, READINGS[k].key);
                    p.classList.toggle('done', ok);
                    p.innerHTML = (ok ? '<i class="fa-solid fa-check"></i> ' : '') + esc(READINGS[k].name);
                });
                onAnswerChanged();
            });
        });
    }

    function syncChoices(a) {
        elStage.querySelectorAll('input').forEach(inp => {
            let on = false;
            if (inp.name === 'enfoque') on = a.enfoque === inp.value;
            else if (inp.name === 'pilares') on = a.pilares.includes(inp.value);
            else if (inp.name === 'tbl') on = a.tbl.includes(inp.value);
            inp.checked = on;
            inp.closest('.choice').classList.toggle('checked', on);
        });
    }

    function renderRecommendation() {
        elStage.innerHTML = `
            ${caseCardHTML('fa-landmark', 'Recomendación a la junta directiva (obligatoria)', REC_PROMPT)}
            <div class="field-panel">
                <label for="auditRec">Tu recomendación (entre ${REC_MIN} y ${REC_MAX.toLocaleString('es-CO')} caracteres con espacios)</label>
                <textarea id="auditRec" maxlength="${REC_MAX}" rows="8" placeholder="Escribe aquí tu recomendación…"></textarea>
                <div class="counter-row"><span id="auditRecCounter"></span><span id="auditRecHint"></span></div>
            </div>
            <ul class="checklist" id="auditChecklist"></ul>`;
        bindCaseToggle();
        const ta = document.getElementById('auditRec');
        ta.value = audit.rec;
        ta.addEventListener('input', () => {
            audit.rec = ta.value;
            updateRecCounter();
            onAnswerChanged();
        });
        updateRecCounter();
        renderChecklist();
    }

    function updateRecCounter() {
        const c = document.getElementById('auditRecCounter');
        const h = document.getElementById('auditRecHint');
        if (!c) return;
        const n = recLen();
        c.textContent = `${n.toLocaleString('es-CO')}/${REC_MAX.toLocaleString('es-CO')} caracteres`;
        if (n < REC_MIN) { h.textContent = `Faltan ${REC_MIN - n} para el mínimo`; h.className = 'warn'; }
        else { h.textContent = 'Longitud adecuada'; h.className = 'ok'; }
    }

    function renderChecklist() {
        const ul = document.getElementById('auditChecklist');
        if (!ul) return;
        const items = audit.answers.map((a, i) => ({ ok: cardComplete(a), text: `Decisión ${i + 1}: tres lecturas respondidas`, step: i * READINGS.length }));
        items.push({ ok: recOk(), text: `Recomendación entre ${REC_MIN} y ${REC_MAX.toLocaleString('es-CO')} caracteres` });
        ul.innerHTML = items.map(it => `<li><i class="fa-${it.ok ? 'solid fa-circle-check' : 'regular fa-circle'}"></i>${esc(it.text)}${!it.ok && it.step !== undefined ? ` <button type="button" class="link-inline" data-step="${it.step}">Completar</button>` : ''}</li>`).join('');
        ul.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => {
            const a = audit.answers[Number(b.dataset.step) / READINGS.length];
            const firstMissing = READINGS.findIndex(r => !readingDone(a, r.key));
            goStep(Number(b.dataset.step) + Math.max(firstMissing, 0));
        }));
    }

    function updateNavButtons() {
        const last = audit.step === TOTAL_STEPS - 1;
        elPrev.disabled = audit.step === 0;
        if (last) {
            elNext.innerHTML = '<i class="fa-solid fa-check-double"></i> Verificar';
            elNext.disabled = !allComplete();
            elNext.title = allComplete() ? '' : 'Completa las cuatro decisiones y la recomendación para verificar';
        } else {
            elNext.innerHTML = 'Siguiente <i class="fa-solid fa-arrow-right"></i>';
            elNext.disabled = false;
            elNext.title = '';
        }
    }

    function renderAudit() {
        renderStepper();
        const info = stepInfo(audit.step);
        elTitle.textContent = info.rec
            ? `Paso ${audit.step + 1} de ${TOTAL_STEPS} · Recomendación`
            : `Paso ${audit.step + 1} de ${TOTAL_STEPS} · Decisión ${info.d + 1}`;
        elBar.style.width = `${((audit.step + 1) / TOTAL_STEPS) * 100}%`;
        if (info.rec) renderRecommendation(); else renderReading(info.d, info.r);
        updateNavButtons();
    }

    function goStep(s) {
        audit.step = Math.max(0, Math.min(TOTAL_STEPS - 1, s));
        renderAudit();
        if (elAudit.getBoundingClientRect().top < 0) elAudit.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function onAnswerChanged() {
        if (audit.verified) {
            audit.verified = false;
            elResults.hidden = true;
            elNotice.hidden = false;
            elNotice.textContent = 'Cambiaste tus respuestas después de verificar. Presiona "Verificar" de nuevo para ver tu resultado.';
        }
        renderStepper();
        renderChecklist();
        updateNavButtons();
    }

    function sameSet(a, b) { return a.length === b.length && a.every(x => b.includes(x)); }

    function evaluateAudit() {
        let score = 0;
        const cards = DECISIONES.map((d, i) => {
            const a = audit.answers[i];
            const k = d.key;
            const enfOk = a.enfoque === k.enfoque;
            const pilOk = sameSet(a.pilares, k.pilares);
            const tblOk = sameSet(a.tbl, k.tbl);
            score += (enfOk ? 1 : 0) + (pilOk ? 1 : 0) + (tblOk ? 1 : 0);
            const kEnf = lbl(ENFOQUES, k.enfoque);
            const kNinguno = k.pilares.length === 1 && k.pilares[0] === 'ninguno';
            const kPil = joinList(k.pilares.map(id => lbl(PILARES, id)));
            const kTbl = joinList(k.tbl.map(id => lbl(DIMENSIONES, id).toLowerCase()));
            return {
                titular: d.titular,
                explicacion: d.explicacion,
                lines: [
                    {
                        name: 'Enfoque', ok: enfOk,
                        yours: lbl(ENFOQUES, a.enfoque),
                        msg: enfOk ? `Enfoque correcto: ${kEnf}.` : `Revisa el enfoque: esta decisión refleja ${kEnf}.`
                    },
                    {
                        name: 'Pilares', ok: pilOk,
                        yours: joinList(a.pilares.map(id => lbl(PILARES, id))),
                        msg: pilOk
                            ? (kNinguno ? 'Pilares correctos: ninguno de los 4 pilares.' : `Pilares correctos: ${kPil}.`)
                            : (kNinguno ? 'Revisa los pilares: en esta decisión no está presente ninguno de los 4 pilares.' : `Revisa los pilares: en esta decisión están presentes ${kPil}.`)
                    },
                    {
                        name: 'Dimensiones TBL', ok: tblOk,
                        yours: joinList(a.tbl.map(id => lbl(DIMENSIONES, id))),
                        msg: tblOk ? `Dimensiones correctas: ${kTbl}.` : `Revisa las dimensiones: esta decisión incorpora en su criterio ${kTbl}.`
                    }
                ]
            };
        });
        let global;
        if (score >= 11) global = 'Excelente lectura: distingues con claridad los enfoques y los pilares.';
        else if (score >= 8) global = 'Buena lectura. Revisa las lecturas marcadas con "Revisa" y compáralas con la explicación de cada tarjeta.';
        else global = 'Te conviene repasar las partes 1 y 2 del contenido y volver a intentarlo. Puedes cambiar tus respuestas y verificar de nuevo.';
        return { score, global, cards, rec: audit.rec };
    }

    function verifyAudit() {
        if (!allComplete()) { updateNavButtons(); return; }
        const r = evaluateAudit();
        audit.verified = true;
        audit.lastResult = r;
        elScore.textContent = r.score;
        elGlobal.textContent = r.global;
        const accItem = (title, badge, ok, body) => `
            <div class="acc-item review-acc">
                <button type="button" class="accordion-btn" aria-expanded="false">
                    <span class="acc-title"><i class="fa-solid ${ok ? 'fa-circle-check acc-ok' : 'fa-circle-exclamation acc-bad'}"></i>${title}</span>
                    <span class="acc-right"><span class="acc-badge ${ok ? 'ok' : 'bad'}">${badge}</span><i class="fa-solid fa-chevron-down acc-chevron"></i></span>
                </button>
                <div class="accordion-content" hidden>${body}</div>
            </div>`;
        elReview.innerHTML = r.cards.map((c, i) => {
            const hits = c.lines.filter(l => l.ok).length;
            const body = `<p class="review-case">${esc(c.titular)}</p>
                ${c.lines.map(l => `
                    <div class="review-line ${l.ok ? 'ok' : 'bad'}">
                        <span class="yours">${esc(l.name)} · tu respuesta: ${esc(l.yours)}</span>
                        <strong class="mark"><i class="fa-solid ${l.ok ? 'fa-circle-check' : 'fa-circle-xmark'}"></i></strong> ${esc(l.msg)}
                    </div>`).join('')}
                <div class="review-explain"><b>Explicación:</b> ${esc(c.explicacion)}</div>`;
            return accItem(`Decisión ${i + 1}`, `${hits} de 3`, hits === 3, body);
        }).join('') + accItem('Recomendación a la junta', `${recLen().toLocaleString('es-CO')} car.`, true,
            `<p class="review-text">${esc(r.rec)}</p>`);
        elNotice.hidden = true;
        elExportMsg.textContent = '';
        elResults.hidden = false;
        elResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function restartAudit() {
        resetAuditState();
        elResults.hidden = true;
        elNotice.hidden = true;
        elExportMsg.textContent = '';
        renderAudit();
        document.getElementById('audit').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function auditBlocks() {
        const r = audit.lastResult;
        const fecha = new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' });
        const blocks = [
            { type: 'h1', text: 'Auditoría de cuatro decisiones' },
            { type: 'small', text: `Gerencia del Talento Humano · Unidad 2 · Tema 1: Teorías y enfoques conceptuales sobre valor organizacional y sostenibilidad empresarial · ${fecha}` },
            { type: 'p', text: `Lecturas que coinciden: ${r.score} de 12. ${r.global}` }
        ];
        r.cards.forEach((c, i) => {
            blocks.push({ type: 'h2', text: `Decisión ${i + 1}` });
            blocks.push({ type: 'small', text: c.titular });
            c.lines.forEach(l => {
                blocks.push({ type: 'h3', text: `${l.name} — tu respuesta: ${l.yours}` });
                blocks.push({ type: l.ok ? 'ok' : 'bad', text: `${l.ok ? '[Coincide]' : '[Revisa]'} ${l.msg}` });
            });
            blocks.push({ type: 'h3', text: 'Explicación' });
            blocks.push({ type: 'p', text: c.explicacion });
        });
        blocks.push({ type: 'h2', text: 'Recomendación a la junta directiva' });
        blocks.push({ type: 'small', text: REC_PROMPT });
        blocks.push({ type: 'p', text: r.rec });
        return blocks;
    }

    const FILE_BASE = 'Auditoria-decisiones-U2-T1';
    function guardExport() {
        if (!audit.verified || !audit.lastResult) {
            elExportMsg.textContent = 'Presiona "Verificar" antes de exportar.';
            return false;
        }
        return true;
    }
    document.getElementById('auditCopy').addEventListener('click', () => {
        if (!guardExport()) return;
        window.OvaExport.copyText(window.OvaExport.blocksToText(auditBlocks())).then(ok => {
            elExportMsg.textContent = ok ? 'Tu auditoría se copió al portapapeles.' : 'No se pudo copiar automáticamente. Descarga el archivo en Word o PDF.';
        });
    });
    document.getElementById('auditWord').addEventListener('click', () => {
        if (!guardExport()) return;
        window.OvaExport.downloadWord(auditBlocks(), FILE_BASE + '.doc', 'Auditoría de cuatro decisiones');
        elExportMsg.textContent = 'Se descargó tu auditoría en Word.';
    });
    document.getElementById('auditPdf').addEventListener('click', () => {
        if (!guardExport()) return;
        window.OvaExport.downloadPdf(auditBlocks(), FILE_BASE + '.pdf', 'Auditoría de cuatro decisiones · Unidad 2 · Tema 1');
        elExportMsg.textContent = 'Se descargó tu auditoría en PDF.';
    });

    elPrev.addEventListener('click', () => goStep(audit.step - 1));
    elNext.addEventListener('click', () => {
        if (audit.step < TOTAL_STEPS - 1) goStep(audit.step + 1);
        else verifyAudit();
    });
    document.getElementById('auditRestart').addEventListener('click', restartAudit);
    document.getElementById('auditRestart2').addEventListener('click', restartAudit);
    renderAudit();

    /* =====================================================
       AUTOEVALUACIÓN
       ===================================================== */
    const QUIZ = [
        {
            q: 'La Stakeholder Theory, a diferencia de la Shareholder Theory, propone que la empresa debe generar valor para:',
            correct: 'b',
            options: [
                { v: 'a', t: 'Únicamente los accionistas', f: 'Incorrecto. Eso describe la Shareholder Theory, no la Stakeholder Theory.' },
                { v: 'b', t: 'Todos los grupos de interés relacionados con la organización', f: 'Correcto. La Stakeholder Theory amplía el foco del valor más allá del retorno financiero a los accionistas.' },
                { v: 'c', t: 'Solo el Estado', f: 'Incorrecto. El Estado es un grupo de interés más, no el único destinatario del valor.' },
                { v: 'd', t: 'Exclusivamente los clientes', f: 'Incorrecto. Los clientes son un grupo de interés, pero el enfoque incluye a todos los demás.' }
            ]
        },
        {
            q: '¿Cuáles son las tres dimensiones del Triple Bottom Line (TBL)?',
            correct: 'a',
            options: [
                { v: 'a', t: 'Económica, social y ambiental', f: 'Correcto. El TBL mide el éxito organizacional considerando estas tres dimensiones al mismo tiempo.' },
                { v: 'b', t: 'Financiera, legal y operativa', f: 'Incorrecto. Son áreas de gestión, no las tres dimensiones del TBL.' },
                { v: 'c', t: 'Humana, tecnológica y comercial', f: 'Incorrecto. No corresponden a las dimensiones del TBL.' },
                { v: 'd', t: 'Local, nacional e internacional', f: 'Incorrecto. Son ámbitos geográficos, no dimensiones del TBL.' }
            ]
        },
        {
            q: 'El Capital Estructural, como tipo de activo intangible, se refiere a:',
            correct: 'b',
            options: [
                { v: 'a', t: 'Los conocimientos y habilidades de las personas', f: 'Incorrecto. Eso es el Capital Humano.' },
                { v: 'b', t: 'Los procesos y sistemas de la organización', f: 'Correcto. El Capital Humano son las personas, el Estructural los procesos y sistemas, y el Relacional la marca y las redes.' },
                { v: 'c', t: 'Las relaciones con clientes y la marca', f: 'Incorrecto. Eso es el Capital Relacional.' },
                { v: 'd', t: 'El salario de los empleados', f: 'Incorrecto. El salario es un costo, no un tipo de capital intangible.' }
            ]
        },
        {
            q: '¿Cuál de los siguientes ODS se menciona como prioritario para la GTH bajo el marco TBL?',
            correct: 'a',
            options: [
                { v: 'a', t: 'ODS 8 (Trabajo Decente)', f: 'Correcto. El ODS 8 y el ODS 10 se destacan por su relación directa con las prácticas de contratación, remuneración y desarrollo.' },
                { v: 'b', t: 'ODS 14 (Vida Submarina)', f: 'Incorrecto. No se relaciona directamente con las prácticas de gestión humana.' },
                { v: 'c', t: 'ODS 2 (Hambre Cero)', f: 'Incorrecto. No es uno de los ODS que el contenido destaca para la GTH.' },
                { v: 'd', t: 'ODS 6 (Agua Limpia y Saneamiento)', f: 'Incorrecto. No es uno de los ODS que el contenido destaca para la GTH.' }
            ]
        },
        {
            q: 'El "capital híbrido" mencionado en el contenido hace referencia a:',
            correct: 'b',
            options: [
                { v: 'a', t: 'La combinación de deuda y capital propio', f: 'Incorrecto. Eso es una estructura financiera, no el capital híbrido del contenido.' },
                { v: 'b', t: 'La orquestación entre capital humano y capacidades de inteligencia artificial', f: 'Correcto. Este concepto añade una nueva capa de valoración intangible en la economía del conocimiento.' },
                { v: 'c', t: 'Un tipo de moneda digital', f: 'Incorrecto. No tiene relación con monedas digitales.' },
                { v: 'd', t: 'La fusión entre dos empresas competidoras', f: 'Incorrecto. No se refiere a fusiones empresariales.' }
            ]
        }
    ];

    let qIndex = 0;
    let qAnswers = {};
    const quizBox = document.getElementById('quiz-box');
    const quizResults = document.getElementById('quiz-results');
    const quizProgress = document.getElementById('quiz-progress');
    const quizBar = document.getElementById('quiz-bar');
    const quizText = document.getElementById('quiz-text');
    const quizOptions = document.getElementById('quiz-options');
    const quizPrev = document.getElementById('quiz-prev');
    const quizNext = document.getElementById('quiz-next');
    const quizMsg = document.getElementById('quiz-message');
    const cierre = document.getElementById('cierre');

    function renderQuestion() {
        const item = QUIZ[qIndex];
        quizProgress.textContent = `Pregunta ${qIndex + 1} de ${QUIZ.length}`;
        quizBar.style.width = `${((qIndex + 1) / QUIZ.length) * 100}%`;
        quizText.textContent = item.q;
        quizMsg.textContent = '';
        quizOptions.innerHTML = '';
        item.options.forEach(opt => {
            const b = document.createElement('button');
            b.type = 'button';
            const sel = qAnswers[qIndex] === opt.v;
            b.className = 'quiz-option' + (sel ? ' selected' : '');
            b.setAttribute('role', 'radio');
            b.setAttribute('aria-checked', String(sel));
            b.innerHTML = `<span class="opt-letter">${opt.v}</span><span>${esc(opt.t)}</span>`;
            b.addEventListener('click', () => {
                qAnswers[qIndex] = opt.v;
                quizMsg.textContent = '';
                quizOptions.querySelectorAll('.quiz-option').forEach(x => { x.classList.remove('selected'); x.setAttribute('aria-checked', 'false'); });
                b.classList.add('selected');
                b.setAttribute('aria-checked', 'true');
            });
            quizOptions.appendChild(b);
        });
        quizPrev.disabled = qIndex === 0;
        quizNext.innerHTML = qIndex === QUIZ.length - 1 ? '<i class="fa-solid fa-check-double"></i> Verificar' : 'Siguiente <i class="fa-solid fa-arrow-right"></i>';
    }

    function showQuizResults() {
        let score = 0;
        const html = QUIZ.map((item, i) => {
            const mine = item.options.find(o => o.v === qAnswers[i]);
            const right = item.options.find(o => o.v === item.correct);
            const ok = mine.v === item.correct;
            if (ok) score++;
            const explanation = right.f.replace(/^Correcto\.\s*/, '');
            return `<div class="review-item">
                <h4>Pregunta ${i + 1}</h4>
                <p class="review-case">${esc(item.q)}</p>
                <div class="review-line ${ok ? 'ok' : 'bad'}">
                    <span class="yours">Tu respuesta: ${mine.v}) ${esc(mine.t)}</span>
                    <strong class="mark"><i class="fa-solid ${ok ? 'fa-circle-check' : 'fa-circle-xmark'}"></i></strong> ${esc(mine.f)}
                </div>
                <div class="review-explain"><b>Respuesta correcta: ${right.v}) ${esc(right.t)}.</b> ${esc(explanation)}</div>
            </div>`;
        }).join('');
        document.getElementById('quiz-score').textContent = score;
        document.getElementById('quiz-feedback').textContent = score === QUIZ.length
            ? '¡Excelente! Respondiste todas las preguntas correctamente.'
            : score >= Math.ceil(QUIZ.length / 2)
                ? 'Buen trabajo. Revisa las respuestas incorrectas y su explicación.'
                : 'Te recomiendo repasar el contenido antes de intentarlo de nuevo.';
        document.getElementById('quiz-review').innerHTML = html;
        quizBox.hidden = true;
        quizResults.hidden = false;
        cierre.hidden = false;
        quizResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    quizPrev.addEventListener('click', () => { if (qIndex > 0) { qIndex--; renderQuestion(); } });
    quizNext.addEventListener('click', () => {
        if (!qAnswers[qIndex]) { quizMsg.textContent = 'Selecciona una respuesta antes de continuar.'; return; }
        if (qIndex < QUIZ.length - 1) { qIndex++; renderQuestion(); return; }
        const missing = QUIZ.findIndex((_, i) => !qAnswers[i]);
        if (missing >= 0) { qIndex = missing; renderQuestion(); quizMsg.textContent = 'Responde esta pregunta para poder verificar.'; return; }
        showQuizResults();
    });
    document.getElementById('quiz-restart').addEventListener('click', () => {
        qIndex = 0;
        qAnswers = {};
        quizResults.hidden = true;
        cierre.hidden = true;
        quizBox.hidden = false;
        renderQuestion();
        document.getElementById('evaluacion').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    renderQuestion();
});
