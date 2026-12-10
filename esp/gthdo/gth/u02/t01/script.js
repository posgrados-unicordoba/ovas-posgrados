/* Interacciones del OVA gthdo-gth-u02-t01. */

/* Exportación de actividades de construcción: Word (.doc), PDF y copiar.
   Sin librerías externas. Expone window.OvaExport. */
(function () {
    'use strict';

    /* ---------- Utilidades ---------- */
    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function downloadBlob(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.rel = 'noopener';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 2000);
    }

    /* Bloques: [{type:'h1'|'h2'|'h3'|'p'|'small'|'ok'|'bad', text}] */
    function blocksToText(blocks) {
        const out = [];
        blocks.forEach(b => {
            if (b.type === 'h1') out.push(b.text.toUpperCase(), '');
            else if (b.type === 'h2') out.push('', b.text, '-'.repeat(Math.min(b.text.length, 60)));
            else if (b.type === 'h3') out.push('', b.text);
            else out.push(b.text);
        });
        return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    }

    /* ---------- Copiar ---------- */
    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
        }
        return Promise.resolve(fallbackCopy(text));
    }
    function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        document.body.appendChild(ta);
        ta.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        return ok;
    }

    /* ---------- Word (.doc basado en HTML) ---------- */
    function downloadWord(blocks, filename, title) {
        const styles = {
            h1: 'color:#3d6a3a;font-size:18pt;margin:0 0 10pt;',
            h2: 'color:#569151;font-size:14pt;margin:16pt 0 4pt;',
            h3: 'color:#374151;font-size:11.5pt;margin:10pt 0 2pt;',
            p: 'margin:0 0 6pt;',
            small: 'color:#6c757d;font-size:9.5pt;margin:0 0 6pt;',
            ok: 'margin:0 0 6pt;padding:4pt 8pt;border-left:3pt solid #3d6a3a;background:#eaf4e9;',
            bad: 'margin:0 0 6pt;padding:4pt 8pt;border-left:3pt solid #dc2626;background:#fdecec;'
        };
        const tag = { h1: 'h1', h2: 'h2', h3: 'h3' };
        const body = blocks.map(b => {
            const t = tag[b.type] || 'p';
            return `<${t} style="${styles[b.type] || styles.p}">${escapeHtml(b.text).replace(/\n/g, '<br>')}</${t}>`;
        }).join('');
        const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title></head><body style="font-family:Calibri,Arial,sans-serif;font-size:11pt;color:#374151;">${body}</body></html>`;
        downloadBlob(new Blob(['﻿', html], { type: 'application/msword' }), filename);
    }

    /* ---------- PDF (escritor mínimo, fuentes estándar Helvetica) ---------- */
    const W_REG = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
    const W_BOLD = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
    const WIN_SPECIAL = { '€': 0x80, '…': 0x85, '‘': 0x91, '’': 0x92, '“': 0x93, '”': 0x94, '•': 0x95, '–': 0x96, '—': 0x97 };
    const SPECIAL_W = { 0x80: 556, 0x85: 1000, 0x91: 222, 0x92: 222, 0x93: 333, 0x94: 333, 0x95: 350, 0x96: 556, 0x97: 1000, 0xA1: 333, 0xBF: 611, 0xB0: 400, 0xAB: 556, 0xBB: 556, 0xBA: 365, 0xAA: 370, 0xA0: 278 };

    function toWinAnsi(str) {
        const codes = [];
        for (const ch of String(str).normalize('NFC')) {
            const c = ch.codePointAt(0);
            if (c === 10) continue;
            if (c >= 32 && c <= 126) codes.push(c);
            else if (c >= 160 && c <= 255) codes.push(c);
            else if (WIN_SPECIAL[ch]) codes.push(WIN_SPECIAL[ch]);
            else if (c === 9) codes.push(32);
            else if (c === 0x2212) codes.push(45);
            else codes.push(63);
        }
        return codes;
    }
    function charWidth(code, bold) {
        if (code >= 32 && code <= 126) return (bold ? W_BOLD : W_REG)[code - 32];
        if (SPECIAL_W[code]) return SPECIAL_W[code];
        if (code >= 0xC0) {
            const base = String.fromCharCode(code).normalize('NFD').charCodeAt(0);
            if (base >= 32 && base <= 126) return (bold ? W_BOLD : W_REG)[base - 32];
        }
        return 556;
    }
    function textWidth(codes, size, bold) {
        let w = 0;
        codes.forEach(c => { w += charWidth(c, bold); });
        return (w / 1000) * size;
    }
    function pdfString(codes) {
        let s = '(';
        codes.forEach(c => {
            if (c === 40 || c === 41 || c === 92) s += '\\' + String.fromCharCode(c);
            else if (c < 32 || c > 126) s += '\\' + c.toString(8).padStart(3, '0');
            else s += String.fromCharCode(c);
        });
        return s + ')';
    }
    function wrapCodes(codes, maxW, size, bold) {
        const lines = [];
        const words = [];
        let cur = [];
        codes.forEach(c => { if (c === 32) { words.push(cur); cur = []; } else cur.push(c); });
        words.push(cur);
        let line = [];
        const spaceW = textWidth([32], size, bold);
        let lineW = 0;
        words.forEach(word => {
            let ww = textWidth(word, size, bold);
            if (ww > maxW) {
                // palabra demasiado larga: se corta por caracteres
                if (line.length) { lines.push(line); line = []; lineW = 0; }
                let chunk = [];
                word.forEach(c => {
                    if (textWidth(chunk.concat([c]), size, bold) > maxW) { lines.push(chunk); chunk = []; }
                    chunk.push(c);
                });
                line = chunk; lineW = textWidth(chunk, size, bold);
                return;
            }
            const add = line.length ? spaceW + ww : ww;
            if (lineW + add > maxW && line.length) {
                lines.push(line); line = word.slice(); lineW = ww;
            } else {
                if (line.length) line.push(32);
                line = line.concat(word); lineW += add;
            }
        });
        if (line.length || !lines.length) lines.push(line);
        return lines;
    }

    function buildPdf(blocks, footerText) {
        const PAGE_W = 595.28, PAGE_H = 841.89, M = 56, BOTTOM = 64;
        const maxW = PAGE_W - 2 * M;
        const STY = {
            h1: { bold: true, size: 16, color: '0.239 0.416 0.227', before: 0, after: 8 },
            h2: { bold: true, size: 12.5, color: '0.337 0.569 0.318', before: 14, after: 4 },
            h3: { bold: true, size: 10.5, color: '0.216 0.255 0.318', before: 8, after: 2 },
            p: { bold: false, size: 10, color: '0.216 0.255 0.318', before: 0, after: 5 },
            small: { bold: false, size: 9, color: '0.424 0.459 0.490', before: 0, after: 5 },
            ok: { bold: false, size: 10, color: '0.239 0.416 0.227', before: 0, after: 5, bar: '0.239 0.416 0.227' },
            bad: { bold: false, size: 10, color: '0.729 0.110 0.110', before: 0, after: 5, bar: '0.863 0.149 0.149' }
        };
        const pages = [];
        let ops = [];
        let y = PAGE_H - M;
        function newPage() { if (ops.length) pages.push(ops); ops = []; y = PAGE_H - M; }

        blocks.forEach(b => {
            const st = STY[b.type] || STY.p;
            const indent = st.bar ? 8 : 0;
            const lh = st.size * 1.38;
            const paragraphs = String(b.text).split('\n');
            let lines = [];
            paragraphs.forEach(par => { lines = lines.concat(wrapCodes(toWinAnsi(par), maxW - indent, st.size, st.bold)); });
            if (y - st.before - lh < BOTTOM) newPage(); else if (y < PAGE_H - M) y -= st.before;
            // evitar títulos huérfanos al final de página
            if ((b.type === 'h2' || b.type === 'h3') && y - lh * 3 < BOTTOM) newPage();
            const font = st.bold ? '/F2' : '/F1';
            let startY = y;
            lines.forEach((ln, i) => {
                if (y - lh < BOTTOM) {
                    if (st.bar) ops.push(`${st.bar} rg ${M} ${(y).toFixed(2)} 2.5 ${(startY - y).toFixed(2)} re f`);
                    newPage(); startY = y;
                }
                y -= lh;
                ops.push(`BT ${font} ${st.size} Tf ${st.color} rg ${(M + indent).toFixed(2)} ${(y + st.size * 0.28).toFixed(2)} Td ${pdfString(ln)} Tj ET`);
            });
            if (st.bar) ops.push(`${st.bar} rg ${M} ${(y).toFixed(2)} 2.5 ${(startY - y).toFixed(2)} re f`);
            y -= st.after;
        });
        if (ops.length) pages.push(ops);

        const total = pages.length;
        pages.forEach((p, i) => {
            const ft = toWinAnsi(`${footerText}  ·  Página ${i + 1} de ${total}`);
            p.push(`0.424 0.459 0.490 rg BT /F1 8 Tf ${M} 32 Td ${pdfString(ft)} Tj ET`);
        });

        // Ensamblar objetos
        const objs = [];
        objs[1] = '<< /Type /Catalog /Pages 2 0 R >>';
        objs[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
        objs[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
        const kids = [];
        pages.forEach((p, i) => {
            const pageNum = 5 + i * 2, contNum = pageNum + 1;
            const stream = p.join('\n');
            objs[pageNum] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contNum} 0 R >>`;
            objs[contNum] = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
            kids.push(`${pageNum} 0 R`);
        });
        objs[2] = `<< /Type /Pages /Kids [${kids.join(' ')}] /Count ${total} >>`;

        let out = '%PDF-1.4\n%âãÏÓ\n';
        const offsets = [];
        for (let n = 1; n < objs.length; n++) {
            offsets[n] = out.length;
            out += `${n} 0 obj\n${objs[n]}\nendobj\n`;
        }
        const xref = out.length;
        out += `xref\n0 ${objs.length}\n0000000000 65535 f \n`;
        for (let n = 1; n < objs.length; n++) out += String(offsets[n]).padStart(10, '0') + ' 00000 n \n';
        out += `trailer\n<< /Size ${objs.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;

        const bytes = new Uint8Array(out.length);
        for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 0xFF;
        return bytes;
    }

    function downloadPdf(blocks, filename, footerText) {
        downloadBlob(new Blob([buildPdf(blocks, footerText)], { type: 'application/pdf' }), filename);
    }

    window.OvaExport = { blocksToText, copyText, downloadWord, downloadPdf };
})();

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
    const quizQuestions = [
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
        const item = quizQuestions[qIndex];
        quizProgress.textContent = `Pregunta ${qIndex + 1} de ${quizQuestions.length}`;
        quizBar.style.width = `${((qIndex + 1) / quizQuestions.length) * 100}%`;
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
        quizNext.innerHTML = qIndex === quizQuestions.length - 1 ? '<i class="fa-solid fa-check-double"></i> Verificar' : 'Siguiente <i class="fa-solid fa-arrow-right"></i>';
    }

    function showQuizResults() {
        let score = 0;
        const html = quizQuestions.map((item, i) => {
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
        document.getElementById('quiz-feedback').textContent = score === quizQuestions.length
            ? '¡Excelente! Respondiste todas las preguntas correctamente.'
            : score >= Math.ceil(quizQuestions.length / 2)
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
        if (qIndex < quizQuestions.length - 1) { qIndex++; renderQuestion(); return; }
        const missing = quizQuestions.findIndex((_, i) => !qAnswers[i]);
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
