/* Interacciones del OVA gthdo-gth-u02-t02. */

/* OvaPDF: generador de PDF ligero y autónomo (sin librerías externas) para exportar
   resultados de las actividades del OVA. Usa Helvetica (WinAnsi), ajusta el texto a los
   márgenes (incluidas palabras muy largas) y agrega páginas automáticamente. */
(function (w) {
    'use strict';
    var WID = { F1: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,761,556,761,222,556,333,1000,556,556,333,1000,667,333,1000,761,611,761,761,222,222,333,333,350,556,1000,333,1000,500,333,944,761,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500], F2: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,761,556,761,278,556,500,1000,556,556,333,1000,667,333,1000,761,611,761,761,278,278,500,500,350,556,1000,333,1000,556,333,944,761,500,667,278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,400,584,333,333,333,611,556,278,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556] };
    var SPECIAL = { 0x20AC: 128, 0x201A: 130, 0x0192: 131, 0x201E: 132, 0x2026: 133, 0x2020: 134, 0x2021: 135, 0x02C6: 136, 0x2030: 137, 0x0160: 138, 0x2039: 139, 0x0152: 140, 0x017D: 142,
        0x2018: 145, 0x2019: 146, 0x201C: 147, 0x201D: 148, 0x2022: 149, 0x2013: 150, 0x2014: 151, 0x02DC: 152, 0x2122: 153, 0x0161: 154, 0x203A: 155, 0x0153: 156, 0x017E: 158, 0x0178: 159 };
    var REPL = { '≥': '>=', '≤': '<=', '→': '->', '✓': 'v', '✗': 'x', ' ': ' ' };
    function toCodes(str) {
        var out = [];
        str = String(str).replace(/[≥≤→✓✗ ]/g, function (c) { return REPL[c]; });
        for (var i = 0; i < str.length; i++) {
            var c = str.charCodeAt(i);
            if (c === 9) c = 32;
            if (c >= 32 && c < 127) out.push(c);
            else if (c >= 160 && c <= 255) out.push(c);
            else if (SPECIAL[c]) out.push(SPECIAL[c]);
            else if (c >= 0xD800 && c <= 0xDBFF) { i++; out.push(63); }
            else out.push(63);
        }
        return out;
    }
    function width(codes, font, size) {
        var t = 0, tb = WID[font];
        for (var i = 0; i < codes.length; i++) t += tb[codes[i]] || 556;
        return t * size / 1000;
    }
    // Divide un párrafo en líneas que caben en maxW; corta palabras más largas que la línea
    function wrap(text, font, size, maxW) {
        var lines = [];
        String(text).split(/\r?\n/).forEach(function (para) {
            var words = para.split(/ +/), line = [];
            if (para.trim() === '') { lines.push([]); return; }
            words.forEach(function (wd) {
                if (!wd) return;
                var codes = toCodes(wd);
                while (width(codes, font, size) > maxW) {
                    // palabra demasiado larga: se corta en trozos
                    if (line.length) { lines.push(line); line = []; }
                    var n = codes.length;
                    while (n > 1 && width(codes.slice(0, n), font, size) > maxW) n--;
                    lines.push(codes.slice(0, n));
                    codes = codes.slice(n);
                }
                if (!codes.length) return;
                var cand = line.length ? line.concat([32], codes) : codes;
                if (width(cand, font, size) <= maxW) line = cand;
                else { lines.push(line); line = codes; }
            });
            lines.push(line);
        });
        return lines;
    }
    function pdfStr(codes) {
        var s = '(';
        codes.forEach(function (c) {
            if (c === 40 || c === 41 || c === 92) s += '\\' + String.fromCharCode(c);
            else if (c > 126) s += '\\' + ('00' + c.toString(8)).slice(-3);
            else s += String.fromCharCode(c);
        });
        return s + ')';
    }
    function hex2rgb(h) {
        h = (h || '#374151').replace('#', '');
        return [parseInt(h.substr(0, 2), 16) / 255, parseInt(h.substr(2, 2), 16) / 255, parseInt(h.substr(4, 2), 16) / 255]
            .map(function (v) { return v.toFixed(3); }).join(' ');
    }
    /* blocks: [{ text, size, bold, color, before, after, indent, line }] */
    function build(blocks, opts) {
        opts = opts || {};
        var PW = 595.28, PH = 841.89, M = 56, maxW = PW - 2 * M;
        var pages = [], ops = [], y = PH - M;
        function newPage() { if (ops.length) pages.push(ops.join('\n')); ops = []; y = PH - M; }
        function footer() { }
        blocks.forEach(function (b) {
            var size = b.size || 11, font = b.bold ? 'F2' : 'F1', lh = size * 1.4, ind = b.indent || 0;
            y -= (b.before || 0);
            if (b.line) {
                if (y - 6 < M) newPage();
                ops.push('0.85 0.88 0.9 RG 0.8 w ' + M + ' ' + y.toFixed(2) + ' m ' + (PW - M) + ' ' + y.toFixed(2) + ' l S');
                y -= (b.after || 8);
                return;
            }
            wrap(b.text || '', font, size, maxW - ind).forEach(function (ln) {
                if (y - lh < M) newPage();
                y -= lh;
                if (ln.length) ops.push('BT /' + font + ' ' + size + ' Tf ' + hex2rgb(b.color) + ' rg ' + (M + ind).toFixed(2) + ' ' + y.toFixed(2) + ' Td ' + pdfStr(ln) + ' Tj ET');
            });
            y -= (b.after || 4);
        });
        if (ops.length || !pages.length) pages.push(ops.join('\n'));
        // pie de página con numeración
        var total = pages.length;
        pages = pages.map(function (c, i) {
            var ft = toCodes((opts.footer ? opts.footer + '   |   ' : '') + 'Página ' + (i + 1) + ' de ' + total);
            return c + '\nBT /F1 8 Tf 0.424 0.459 0.490 rg ' + M + ' 30 Td ' + pdfStr(ft) + ' Tj ET';
        });
        // ensamblado del archivo
        var objs = [];
        objs[1] = '<< /Type /Catalog /Pages 2 0 R >>';
        objs[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
        objs[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
        var kids = [], n = 5;
        pages.forEach(function (content) {
            var pid = n++, cid = n++;
            kids.push(pid + ' 0 R');
            objs[pid] = '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ' + cid + ' 0 R >>';
            objs[cid] = '<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream';
        });
        objs[2] = '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + kids.length + ' >>';
        var info = n;
        objs[info] = '<< /Title ' + pdfStr(toCodes(opts.title || 'Documento')) + ' /Producer (OVA CINTIA) >>';
        var out = '%PDF-1.4\n', offs = [];
        for (var i = 1; i < objs.length; i++) { offs[i] = out.length; out += i + ' 0 obj\n' + objs[i] + '\nendobj\n'; }
        var xref = out.length;
        out += 'xref\n0 ' + objs.length + '\n0000000000 65535 f \n';
        for (i = 1; i < objs.length; i++) out += ('0000000000' + offs[i]).slice(-10) + ' 00000 n \n';
        out += 'trailer\n<< /Size ' + objs.length + ' /Root 1 0 R /Info ' + info + ' 0 R >>\nstartxref\n' + xref + '\n%%EOF';
        var bytes = new Uint8Array(out.length);
        for (i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
        return new Blob([bytes], { type: 'application/pdf' });
    }
    w.OvaPDF = { build: build };
})(window);

/* =====================================================================
   OVA · Unidad 2 · Tema 2 — Metodologías para la planeación y control
   de presupuestos estratégicos (ZBB y Beyond Budgeting)
   ===================================================================== */
document.addEventListener('DOMContentLoaded', function () {
    'use strict';
    var root = document.getElementById('ova-embed');
    if (!root) return;
    function $(id) { return document.getElementById(id); }
    function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    function inView(el) { var r = el.getBoundingClientRect(); return r.top >= 0 && r.top < (window.innerHeight || 800) * 0.5; }
    function scrollToEl(el) { if (el && !inView(el)) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

    /* ---------------- Navegación entre secciones ---------------- */
    var sidebarLinks = root.querySelectorAll('.sidebar-link');
    var panes = root.querySelectorAll('.content-pane');
    var mobileNav = $('mobile-nav');

    function switchPane(id, scroll) {
        panes.forEach(function (p) { p.classList.toggle('active', p.id === id); });
        sidebarLinks.forEach(function (l) { l.classList.toggle('active', l.dataset.target === id); });
        if (mobileNav && mobileNav.value !== id) mobileNav.value = id;
        if (scroll !== false) scrollToEl(root);
    }
    sidebarLinks.forEach(function (l) {
        l.addEventListener('click', function (e) { e.preventDefault(); switchPane(l.dataset.target); });
    });
    if (mobileNav) mobileNav.addEventListener('change', function () { switchPane(mobileNav.value); });

    /* ---------------- Acordeón ---------------- */
    root.querySelectorAll('.accordion-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var content = btn.nextElementSibling;
            var icon = btn.querySelector('.fa-chevron-down');
            var open = content.classList.toggle('hidden') === false;
            if (icon) icon.classList.toggle('rotate-180', open);
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    });

    /* ---------------- Mini-tarjetas y tarjetas flip (toque en celular) ---------------- */
    function tapToggle(el, cls) {
        function t() {
            var on = el.classList.toggle(cls);
            if (el.hasAttribute('aria-expanded')) el.setAttribute('aria-expanded', on ? 'true' : 'false');
        }
        el.addEventListener('click', t);
        el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t(); } });
    }
    root.querySelectorAll('.mini-card').forEach(function (c) { tapToggle(c, 'open'); });
    root.querySelectorAll('.flip-card').forEach(function (c) { tapToggle(c, 'flipped'); });

    /* ---------------- Autoevaluación ---------------- */
    var quizQuestions = [
        {
            question: 'La principal diferencia entre el presupuesto tradicional incremental y el ZBB es que el ZBB:',
            options: [
                { value: 'a', text: 'Se basa siempre en el presupuesto del año anterior.', feedback: 'Incorrecto. Eso describe el presupuesto incremental, no el ZBB.' },
                { value: 'b', text: 'Exige que cada programa se justifique desde cero en cada ciclo.', feedback: 'Correcto. El ZBB permite identificar beneficios redundantes o procesos obsoletos que un presupuesto incremental arrastraría automáticamente.' },
                { value: 'c', text: 'Elimina la necesidad de indicadores de desempeño.', feedback: 'Incorrecto. El ZBB prioriza las actividades según su impacto en los KPI del negocio.' },
                { value: 'd', text: 'Solo aplica al área financiera.', feedback: 'Incorrecto. En este tema se aplica a las partidas de talento humano.' }
            ],
            correct: 'b'
        },
        {
            question: 'Los "Rolling Forecasts" del modelo Beyond Budgeting se caracterizan por ser:',
            options: [
                { value: 'a', text: 'Estáticos y anuales.', feedback: 'Incorrecto. Eso describe el presupuesto anual tradicional que Beyond Budgeting busca superar.' },
                { value: 'b', text: 'Pronósticos móviles actualizados periódicamente.', feedback: 'Correcto. Reemplazan el presupuesto anual estático y dan mayor agilidad frente a los cambios del entorno.' },
                { value: 'c', text: 'Exclusivos del área de ventas.', feedback: 'Incorrecto. En este tema se aplican también a la contratación y el desarrollo del talento.' },
                { value: 'd', text: 'Prohibidos en entornos volátiles.', feedback: 'Incorrecto. Son precisamente la respuesta propuesta a los entornos volátiles.' }
            ],
            correct: 'b'
        },
        {
            question: 'El control presupuestal moderno, según este tema, debe enfocarse en:',
            options: [
                { value: 'a', text: 'Solo evitar exceder el techo de gasto.', feedback: 'Incorrecto. El contenido señala que el control no se limita a vigilar el techo de gasto.' },
                { value: 'b', text: 'Asegurar la calidad de la inversión y analizar si los ahorros son estructurales o temporales.', feedback: 'Correcto. El análisis de varianza en tiempo real distingue los ahorros reales de los recortes temporales.' },
                { value: 'c', text: 'Eliminar cualquier tipo de reporte financiero.', feedback: 'Incorrecto. El control requiere información, no su eliminación.' },
                { value: 'd', text: 'Delegar el control exclusivamente a auditoría externa.', feedback: 'Incorrecto. El especialista debe dominar el análisis y la explicación de las desviaciones.' }
            ],
            correct: 'b'
        },
        {
            question: 'El ZBB organiza la evaluación de gastos mediante:',
            options: [
                { value: 'a', text: 'Departamentos jerárquicos únicamente.', feedback: 'Incorrecto. La evaluación no sigue solo la jerarquía, sino unidades que se justifican por separado.' },
                { value: 'b', text: 'Unidades de decisión que se justifican individualmente.', feedback: 'Correcto. Cada unidad de decisión se evalúa y se prioriza según su impacto en los KPI del negocio.' },
                { value: 'c', text: 'El promedio histórico de gasto.', feedback: 'Incorrecto. Basarse en el gasto histórico es propio del presupuesto incremental.' },
                { value: 'd', text: 'Comités externos no vinculados al negocio.', feedback: 'Incorrecto. La evaluación se vincula con los KPI del negocio.' }
            ],
            correct: 'b'
        },
        {
            question: 'El "storytelling de datos" en el control presupuestal sirve para:',
            options: [
                { value: 'a', text: 'Ocultar las desviaciones negativas.', feedback: 'Incorrecto. El control debe integrar criterios de transparencia.' },
                { value: 'b', text: 'Explicar las desviaciones presupuestales en términos de impacto estratégico.', feedback: 'Correcto. Permite comunicar el "por qué" detrás de las cifras, no solo reportar números negativos aislados.' },
                { value: 'c', text: 'Sustituir por completo los reportes numéricos.', feedback: 'Incorrecto. Complementa las cifras; no las reemplaza.' },
                { value: 'd', text: 'Evitar la transparencia con la junta directiva.', feedback: 'Incorrecto. Busca justamente lo contrario: explicar con claridad ante la junta.' }
            ],
            correct: 'b'
        }
    ];
    var qIdx = 0, qAns = {};
    var quizBox = $('quiz-box'), quizResults = $('quiz-results');
    function renderQuestion() {
        var q = quizQuestions[qIdx];
        $('quiz-title').textContent = 'Pregunta ' + (qIdx + 1);
        $('quiz-progress').textContent = (qIdx + 1) + '/' + quizQuestions.length;
        $('quiz-text').textContent = q.question;
        $('quiz-message').textContent = '';
        var box = $('quiz-options');
        box.innerHTML = '';
        q.options.forEach(function (opt) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'quiz-option' + (qAns[qIdx] === opt.value ? ' selected' : '');
            b.setAttribute('role', 'radio');
            b.setAttribute('aria-checked', qAns[qIdx] === opt.value ? 'true' : 'false');
            b.textContent = opt.value + ') ' + opt.text;
            b.addEventListener('click', function () {
                qAns[qIdx] = opt.value;
                $('quiz-message').textContent = '';
                box.querySelectorAll('.quiz-option').forEach(function (x) { x.classList.remove('selected'); x.setAttribute('aria-checked', 'false'); });
                b.classList.add('selected'); b.setAttribute('aria-checked', 'true');
            });
            box.appendChild(b);
        });
        $('quiz-prev').disabled = qIdx === 0;
        $('quiz-next').innerHTML = qIdx === quizQuestions.length - 1 ? '<i class="fa-solid fa-check mr-1"></i> Verificar' : 'Siguiente';
    }
    function showQuizResults() {
        var score = 0, html = '';
        quizQuestions.forEach(function (q, i) {
            var u = q.options.filter(function (o) { return o.value === qAns[i]; })[0];
            var c = q.options.filter(function (o) { return o.value === q.correct; })[0];
            var ok = qAns[i] === q.correct;
            if (ok) score++;
            html += '<div class="p-4 rounded-lg" style="background: var(--surface); border: 1px solid ' + (ok ? '#a7f3d0' : '#fecaca') + ';">' +
                '<p class="font-bold" style="color: var(--heading);">Pregunta ' + (i + 1) + ' <span class="text-sm" style="color:' + (ok ? '#16a34a' : '#dc2626') + ';">' + (ok ? '✓ Correcto' : '✗ Incorrecto') + '</span></p>' +
                '<p class="mt-2 text-sm" style="color: var(--text);">' + esc(q.question) + '</p>' +
                '<p class="mt-2 text-sm" style="color: var(--text);"><strong>Tu respuesta:</strong> ' + esc(u.value + ') ' + u.text) + '</p>' +
                '<p class="mt-2 text-sm" style="color: ' + (ok ? '#166534' : '#991b1b') + ';">' + esc(u.feedback) + '</p>' +
                (ok ? '' : '<p class="mt-2 text-sm" style="color: #166534;"><strong>Respuesta correcta:</strong> ' + esc(c.value + ') ' + c.text) + '</p>') +
                '</div>';
        });
        $('quiz-score').textContent = score;
        $('quiz-feedback').textContent = score === quizQuestions.length ? '¡Excelente! Respondiste todas las preguntas correctamente.' :
            score >= 3 ? 'Buen trabajo. Revisa la retroalimentación de las respuestas incorrectas.' : 'Te recomendamos repasar el contenido y volver a intentarlo.';
        $('quiz-review').innerHTML = html;
        quizBox.classList.add('hidden');
        quizResults.classList.remove('hidden');
        scrollToEl(quizResults);
    }
    if (quizBox) {
        $('quiz-prev').addEventListener('click', function () { if (qIdx > 0) { qIdx--; renderQuestion(); } });
        $('quiz-next').addEventListener('click', function () {
            if (!qAns[qIdx]) { $('quiz-message').textContent = 'Selecciona una respuesta antes de continuar.'; return; }
            if (qIdx < quizQuestions.length - 1) { qIdx++; renderQuestion(); } else showQuizResults();
        });
        $('quiz-restart').addEventListener('click', function () {
            qIdx = 0; qAns = {};
            quizResults.classList.add('hidden'); quizBox.classList.remove('hidden');
            renderQuestion(); scrollToEl($('evaluacion'));
        });
        renderQuestion();
    }

    /* =====================================================================
       ACTIVIDAD: PRESUPUESTO CON TOPE (simulación de 5 pasos)
       ===================================================================== */
    var CAP = 240;
    var EV_NAME = ['Ninguna', 'Baja', 'Media', 'Alta'];
    var ITEMS = [
        { id: 1, name: 'Plataforma de e-learning', cost: 80, kpi: 'Productividad por colaborador', ev: 3, evText: 'La usa el 70 % de la plantilla y los cursos están ligados a metas de cada área.', icon: 'fa-laptop' },
        { id: 2, name: 'Programa de bienestar', cost: 60, kpi: 'Ausentismo', ev: 2, evText: 'Participa el 85 %, pero hay datos parciales de su efecto en el ausentismo.', icon: 'fa-heart-pulse' },
        { id: 3, name: 'Feria de reclutamiento', cost: 40, kpi: 'Tiempo de cobertura de vacantes', ev: 1, evText: 'Dio 3 contrataciones en los últimos 3 años.', icon: 'fa-people-roof' },
        { id: 4, name: 'Bono de retención de cargos críticos', cost: 50, kpi: 'Rotación en cargos críticos', ev: 3, evText: 'La rotación bajó de 14 % a 8 % donde se aplicó.', icon: 'fa-user-shield' },
        { id: 5, name: 'Capacitación en software descontinuado', cost: 30, kpi: 'Ninguno', ev: 0, evText: 'La herramienta fue reemplazada el año pasado.', icon: 'fa-floppy-disk' },
        { id: 6, name: 'Plataforma de encuestas de clima', cost: 20, kpi: 'Compromiso', ev: 1, evText: 'Solo se usa el 10 % de su funcionalidad.', icon: 'fa-square-poll-vertical' },
        { id: 7, name: 'Plan de formación de líderes', cost: 70, kpi: 'Productividad y rotación', ev: 3, evText: 'Los equipos de líderes formados tienen menor rotación y mejores resultados.', icon: 'fa-chalkboard-user' },
        { id: 8, name: 'Auditoría externa de clima', cost: 50, kpi: 'Compromiso', ev: 0, evText: 'Duplica los resultados de la encuesta interna.', icon: 'fa-magnifying-glass' }
    ];
    var byId = {}; ITEMS.forEach(function (it) { byId[it.id] = it; });
    function isGood(id) { return byId[id].ev >= 2; }
    var RF_OPTIONS = [
        { value: 'a', text: 'Mantener el presupuesto anual tal como se aprobó y revisar la situación al cierre del año.', ok: false, feedback: 'Incorrecto. Un presupuesto anual estático no se adapta a los cambios del entorno. El enfoque Beyond Budgeting propone pronósticos móviles que se actualizan periódicamente.' },
        { value: 'b', text: 'Reasignar fondos desde la partida de menor evidencia hacia la retención de cargos críticos y revisar el pronóstico de nuevo en tres meses.', ok: true, feedback: 'Correcto. Es la lógica del Rolling Forecast: ajustar los recursos según la realidad y volver a revisar con frecuencia.' },
        { value: 'c', text: 'Congelar todo el gasto de talento humano hasta tener más claridad.', ok: false, feedback: 'Incorrecto. Congelar todo frena también las partidas con evidencia de impacto. El ajuste debe ser dirigido, no total.' }
    ];
    var VARS = [
        { id: 'V1', name: 'Plataforma de e-learning', plan: 80, real: 62, reason: 'Se renegoció el contrato con un descuento permanente por volumen.', key: 'Estructural',
          ok: 'Correcto. Un descuento permanente reduce el costo en ciclos futuros: es un ahorro estructural.',
          bad: 'Revisa: el motivo es un descuento permanente en el contrato, no un desplazamiento del gasto; por eso el ahorro se mantiene en el tiempo.' },
        { id: 'V2', name: 'Bono de retención', plan: 50, real: 35, reason: 'La contratación de personal crítico se aplazó dos trimestres.', key: 'Temporal',
          ok: 'Correcto. El gasto no se eliminó, se desplazó: cuando se contrate al personal, la partida se ejecutará. Es un ahorro temporal.',
          bad: 'Revisa: al aplazarse la contratación, el gasto se desplaza; no es un ahorro que se mantenga en el tiempo.' }
    ];
    var STEP_LABELS = ['Selección', 'Verificación', 'Rolling Forecast', 'Varianza', 'Justificación'];
    var STEP_SHORT = ['Elegir', 'Verificar', 'Forecast', 'Varianza', 'Justificar'];
    var JMIN = 400, JMAX = 800;
    var STORE_KEY = 'ova-u2t2-presupuesto-con-tope';

    function freshState() { return { order: [], verified: false, rf: null, rfChecked: false, vsel: { V1: null, V2: null }, vChecked: false, just: '', done: false, step: 1 }; }
    var S = freshState();
    try {
        var saved = JSON.parse(window.localStorage.getItem(STORE_KEY) || 'null');
        if (saved && Array.isArray(saved.order)) { S = Object.assign(freshState(), saved); S.vsel = Object.assign({ V1: null, V2: null }, saved.vsel || {}); }
    } catch (e) { /* almacenamiento no disponible: se trabaja en memoria */ }
    function save() { try { window.localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { } }

    function spent(list) { return (list || S.order).reduce(function (a, id) { return a + byId[id].cost; }, 0); }
    function joinList(arr) {
        if (arr.length <= 1) return arr.join('');
        return arr.slice(0, -1).join(', ') + ' y ' + arr[arr.length - 1];
    }
    function names(ids) { return ids.map(function (id) { return byId[id].name; }); }

    /* Reglas de la especificación (secciones A, B y C de la guía) */
    function evaluate(list) {
        var goods = [1, 2, 4, 7];
        var inGood = list.filter(isGood), inWeak = list.filter(function (id) { return !isGood(id); });
        var outGood = goods.filter(function (id) { return list.indexOf(id) < 0; });
        var B = inGood.length, W = inWeak.length, score = B - W, level, msg;
        if (score >= 3) {
            level = 'Sólida';
            msg = 'Selección sólida: financiaste partidas con evidencia de impacto y no incluiste ninguna débil. Como el tope era menor que el costo de las cuatro mejores, dejar una fuera es parte del ejercicio.';
        } else if (score === 2) {
            level = 'Aceptable';
            msg = W >= 1
                ? 'Selección aceptable. Incluiste ' + joinList(names(inWeak)) + ', con evidencia baja o ninguna; con ZBB cada gasto debe justificarse desde cero.'
                : 'Selección aceptable. Dejaste fuera más de una partida con evidencia de impacto (' + joinList(names(outGood)) + '); el tope permitía financiar una más.';
        } else {
            level = 'Débil';
            msg = 'Selección débil.';
            if (W >= 1) msg += ' Incluiste ' + joinList(names(inWeak)) + ', con evidencia baja o ninguna.';
            if (B <= 1) msg += ' Dejaste fuera ' + joinList(names(outGood)) + ', que sí tienen evidencia de impacto.';
            msg += ' Revisa la evidencia de cada partida antes de decidir.';
        }
        var orderOk = true, orderMsg = 'Tu orden de prioridad es coherente con la evidencia de impacto.';
        outer: for (var i = 0; i < list.length; i++) {
            for (var j = i + 1; j < list.length; j++) {
                var A = byId[list[i]], Bt = byId[list[j]];
                if (A.ev < Bt.ev) {
                    orderOk = false;
                    orderMsg = 'Tu orden pone ' + A.name + ' (evidencia ' + EV_NAME[A.ev] + ') por encima de ' + Bt.name + ' (evidencia ' + EV_NAME[Bt.ev] + '). Con ZBB, a igual costo, se prioriza la partida con mayor evidencia de impacto.';
                    break outer;
                }
            }
        }
        return { B: B, W: W, score: score, level: level, msg: msg, orderOk: orderOk, orderMsg: orderMsg, outGood: outGood, inWeak: inWeak };
    }
    window.OvaZBB = { evaluate: evaluate, spent: spent }; // útil para pruebas

    function rfCorrect() { return S.rf === 'b'; }
    function varCorrect() { return VARS.every(function (v) { return S.vsel[v.id] === v.key; }); }
    function canReach(n) {
        if (n <= 1) return true;
        if (n <= 3) return S.verified;
        if (n === 4) return S.verified && S.rfChecked && !!S.rf; // cualquier opción confirmada permite continuar
        if (n === 5) return canReach(4) && S.vChecked && varCorrect();
        if (n === 6) return canReach(5) && S.done && S.just.trim().length >= JMIN;
        return false;
    }

    /* ---------- Barra de pasos ---------- */
    var stepsEl = $('simSteps');
    function renderSteps() {
        stepsEl.innerHTML = STEP_LABELS.map(function (lbl, i) {
            var n = i + 1, reach = canReach(n), cur = S.step === n || (S.step === 6 && n === 5 && false);
            var done = canReach(n + 1) || (n === 5 && S.done);
            return '<li><button type="button" class="sim-step-btn' + (cur ? ' current' : '') + (done ? ' done' : '') + '" data-step="' + n + '"' + (reach ? '' : ' disabled') +
                ' aria-label="Paso ' + n + ': ' + lbl + (reach ? '' : ' (bloqueado)') + '"' + (cur ? ' aria-current="step"' : '') + '>' +
                '<span class="num">' + (done ? '<i class="fa-solid fa-check"></i>' : (reach ? n : '<i class="fa-solid fa-lock" style="font-size:0.65rem;"></i>')) + '</span><span class="lbl lbl-long">' + lbl + '</span><span class="lbl lbl-short">' + STEP_SHORT[i] + '</span></button></li>';
        }).join('');
        var pct = S.step === 6 ? 100 : (S.step / 5) * 100;
        $('simProgress').style.width = pct + '%';
        stepsEl.querySelectorAll('.sim-step-btn').forEach(function (b) {
            b.addEventListener('click', function () { goStep(parseInt(b.dataset.step, 10)); });
        });
    }
    function goStep(n, noScroll) {
        if (!canReach(n)) return;
        S.step = n; save();
        root.querySelectorAll('.sim-panel').forEach(function (p) { p.classList.toggle('active', parseInt(p.dataset.step, 10) === n); });
        renderSteps();
        if (n === 2) renderVerify();
        if (n === 3) renderRF();
        if (n === 4) renderVar();
        if (n === 5) renderStep5();
        if (n === 6) renderSummary();
        if (!noScroll) scrollToEl($('simShell'));
    }

    /* ---------- Paso 1 ---------- */
    var capTimer;
    function renderItems() {
        // Criterio 3: las tarjetas se crean una sola vez y después solo se actualiza su estado,
        // para que las pantallas de 2 partidas no vuelvan a la primera al incluir o quitar una.
        var grid = $('itemGrid');
        if (!grid.querySelector('.item-card')) {
            grid.innerHTML = ITEMS.map(function (it) {
                return '<article class="item-card" id="item-' + it.id + '">' +
                    '<div class="item-top"><div><span class="item-num">Partida ' + it.id + '</span><h5 class="item-name"><i class="fa-solid ' + it.icon + ' mr-1" style="color:#0c7b8a;"></i> ' + esc(it.name) + '</h5></div>' +
                    '<div class="item-cost">' + it.cost + '<small>millones</small></div></div>' +
                    '<div class="item-meta"><span class="chip"><i class="fa-solid fa-bullseye"></i> KPI: ' + esc(it.kpi) + '</span>' +
                    '<span class="chip ev ev-' + it.ev + '"><i class="fa-solid fa-signal"></i> Evidencia: ' + EV_NAME[it.ev] + '</span></div>' +
                    '<p class="item-evidence">' + esc(it.evText) + '</p>' +
                    '<button type="button" class="toggle-btn" data-id="' + it.id + '" aria-pressed="false"></button></article>';
            }).join('');
            grid.querySelectorAll('.toggle-btn').forEach(function (b) {
                b.addEventListener('click', function () { toggleItem(parseInt(b.dataset.id, 10)); });
            });
        }
        ITEMS.forEach(function (it) {
            var on = S.order.indexOf(it.id) >= 0;
            var card = $('item-' + it.id), b = card.querySelector('.toggle-btn');
            card.classList.toggle('included', on);
            b.classList.toggle('on', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
            b.innerHTML = on ? '<i class="fa-solid fa-xmark"></i> Quitar' : '<i class="fa-solid fa-plus"></i> Incluir';
        });
    }
    function renderMeter() {
        var s = spent(), n = S.order.length;
        $('meterSpent').textContent = s;
        $('meterSide').textContent = 'Disponible: ' + (CAP - s) + ' · ' + n + (n === 1 ? ' partida' : ' partidas');
        $('meterFill').style.width = Math.min(100, (s / CAP) * 100) + '%';
        var m = $('budgetMeter');
        m.classList.toggle('full', s === CAP);
        m.classList.toggle('near', s >= CAP * 0.85 && s < CAP);
    }
    function renderPrio() {
        var el = $('prioList');
        if (!S.order.length) { el.innerHTML = '<li class="prio-empty">Aún no has incluido partidas. Usa el botón <strong>Incluir</strong> de cada tarjeta.</li>'; }
        else {
            el.innerHTML = S.order.map(function (id, i) {
                var it = byId[id];
                return '<li class="prio-item"><span class="prio-rank">' + (i + 1) + '</span><div class="prio-body"><p>' + esc(it.name) + '</p><span>' + it.cost + ' millones · Evidencia ' + EV_NAME[it.ev] + '</span></div>' +
                    '<div class="prio-moves"><button type="button" class="icon-btn" data-move="-1" data-id="' + id + '"' + (i === 0 ? ' disabled' : '') + ' aria-label="Subir ' + esc(it.name) + '" title="Subir"><i class="fa-solid fa-arrow-up"></i></button>' +
                    '<button type="button" class="icon-btn" data-move="1" data-id="' + id + '"' + (i === S.order.length - 1 ? ' disabled' : '') + ' aria-label="Bajar ' + esc(it.name) + '" title="Bajar"><i class="fa-solid fa-arrow-down"></i></button></div></li>';
            }).join('');
            el.querySelectorAll('[data-move]').forEach(function (b) {
                b.addEventListener('click', function () { moveItem(parseInt(b.dataset.id, 10), parseInt(b.dataset.move, 10)); });
            });
        }
        $('btnVerify').disabled = S.order.length < 2;
        var m1 = $('step1Msg');
        if (S.order.length < 2) { m1.style.color = ''; m1.textContent = S.order.length === 1 ? 'Incluye al menos una partida más para verificar.' : ''; }
        else if (m1.textContent.indexOf('Incluye') === 0) m1.textContent = '';
    }
    function invalidate() {
        if (S.verified) {
            S.verified = false;
            $('step1Msg').style.color = '#d97706';
            $('step1Msg').textContent = 'Cambiaste tu selección: vuelve a verificar tu presupuesto para continuar (tus respuestas de los demás pasos se conservan).';
        }
    }
    function toggleItem(id) {
        var i = S.order.indexOf(id);
        if (i >= 0) { S.order.splice(i, 1); $('capMsg').textContent = ''; }
        else {
            if (spent() + byId[id].cost > CAP) {
                $('capMsg').textContent = 'No puedes superar el tope de 240 millones. Quita otra partida primero.';
                var card = $('item-' + id);
                if (card) { card.classList.remove('blocked'); void card.offsetWidth; card.classList.add('blocked'); }
                clearTimeout(capTimer); capTimer = setTimeout(function () { $('capMsg').textContent = ''; }, 5000);
                return;
            }
            S.order.push(id); $('capMsg').textContent = '';
        }
        invalidate();
        renderItems(); renderMeter(); renderPrio(); renderSteps(); save();
        var btn = $('itemGrid').querySelector('[data-id="' + id + '"]'); if (btn) btn.focus({ preventScroll: true });
    }
    function moveItem(id, dir) {
        var i = S.order.indexOf(id), j = i + dir;
        if (j < 0 || j >= S.order.length) return;
        S.order[i] = S.order[j]; S.order[j] = id;
        invalidate();
        renderPrio(); renderSteps(); save();
        var btn = $('prioList').querySelector('[data-id="' + id + '"][data-move="' + dir + '"]');
        if (btn && !btn.disabled) btn.focus({ preventScroll: true });
        else { btn = $('prioList').querySelector('[data-id="' + id + '"][data-move="' + (-dir) + '"]'); if (btn) btn.focus({ preventScroll: true }); }
    }
    $('btnVerify').addEventListener('click', function () {
        if (S.order.length < 2) { $('step1Msg').textContent = 'Incluye al menos 2 partidas para verificar.'; return; }
        S.verified = true; $('step1Msg').textContent = ''; $('step1Msg').style.color = '';
        save(); goStep(2);
    });

    /* ---------- Paso 2 ---------- */
    function renderVerify() {
        var r = evaluate(S.order), cls = { 'Sólida': 'solida', 'Aceptable': 'aceptable', 'Débil': 'debil' }[r.level];
        var icon = { 'Sólida': 'fa-circle-check', 'Aceptable': 'fa-circle-exclamation', 'Débil': 'fa-circle-xmark' }[r.level];
        $('verifyBox').innerHTML =
            '<div class="verdict ' + cls + '"><span class="badge"><i class="fa-solid ' + icon + '"></i> Selección ' + r.level + '</span>' +
            '<p class="text-sm mt-3 mb-0 leading-relaxed">' + esc(r.msg) + '</p></div>' +
            '<div class="stat-row"><div class="stat"><b>' + spent() + '</b><span>de 240 M</span></div>' +
            '<div class="stat"><b style="color:#16a34a;">' + r.B + '</b><span>con evidencia</span></div>' +
            '<div class="stat"><b style="color:' + (r.W ? '#dc2626' : '#374151') + ';">' + r.W + '</b><span>débiles</span></div></div>' +
            '<div class="order-msg ' + (r.orderOk ? 'ok' : 'bad') + '"><i class="fa-solid ' + (r.orderOk ? 'fa-arrow-down-short-wide' : 'fa-shuffle') + ' mt-1"></i><span>' + esc(r.orderMsg) + '</span></div>' +
            '<div class="summary-block"><h4>Tu orden de prioridad</h4><ol>' + S.order.map(function (id) { var it = byId[id]; return '<li>' + esc(it.name) + ' — ' + it.cost + ' M (evidencia ' + EV_NAME[it.ev] + ')</li>'; }).join('') + '</ol></div>';
    }
    $('btnBackTo1').addEventListener('click', function () { goStep(1); });
    $('btnTo3').addEventListener('click', function () { goStep(3); });

    /* ---------- Paso 3 ---------- */
    function rfNote() {
        return S.order.indexOf(4) < 0
            ? 'En tu selección inicial no financiaste el bono de retención, que tenía evidencia alta y se vincula directamente con este indicador.'
            : 'Tu partida de bono de retención ya estaba financiada; el Rolling Forecast te permite reforzarla sin esperar al siguiente ciclo.';
    }
    function renderRF() {
        var box = $('rfOptions');
        box.innerHTML = RF_OPTIONS.map(function (o) {
            var sel = S.rf === o.value, cls = 'quiz-option';
            if (sel) cls += S.rfChecked ? (o.ok ? ' correct' : ' wrong') : ' selected';
            return '<button type="button" class="' + cls + '" role="radio" aria-checked="' + sel + '" data-v="' + o.value + '">' + o.value + ') ' + esc(o.text) + '</button>';
        }).join('');
        box.querySelectorAll('.quiz-option').forEach(function (b) {
            b.addEventListener('click', function () {
                S.rf = b.dataset.v; S.rfChecked = false; save(); renderRF(); renderSteps();
            });
        });
        var fb = '';
        if (S.rfChecked && S.rf) {
            var o = RF_OPTIONS.filter(function (x) { return x.value === S.rf; })[0];
            fb = '<div class="feedback ' + (o.ok ? 'ok' : 'bad') + '"><strong>' + (o.ok ? '✓ ' : '✗ ') + '</strong>' + esc(o.feedback) + '</div>' +
                 '<div class="feedback note"><i class="fa-solid fa-circle-info mr-1"></i> ' + esc(rfNote()) + '</div>';
        }
        $('rfFeedback').innerHTML = fb;
        setActionBtn($('btnRfVerify'), !!S.rf, S.rfChecked, true, 'Confirmar respuesta');
        $('step3Msg').style.color = '#6c757d';
        $('step3Msg').textContent = (S.rfChecked && !rfCorrect()) ? 'Puedes continuar, o elegir otra opción y confirmar de nuevo antes de avanzar.' : '';
    }
    /* Botón único de los pasos 3 y 4:
       sin respuesta -> desactivado; con respuesta -> "Confirmar";
       confirmado y correcto -> "Continuar"; confirmado e incorrecto -> desactivado hasta cambiar la respuesta */
    function setActionBtn(btn, hasAnswer, checked, correct, label) {
        if (checked && correct) {
            btn.disabled = false;
            btn.innerHTML = 'Continuar <i class="fa-solid fa-arrow-right ml-1"></i>';
            btn.dataset.mode = 'next';
        } else {
            btn.disabled = !hasAnswer || checked;
            btn.innerHTML = '<i class="fa-solid fa-check mr-1"></i> ' + label;
            btn.dataset.mode = 'check';
        }
    }
    $('btnRfVerify').addEventListener('click', function () {
        if (this.dataset.mode === 'next') { goStep(4); return; }
        if (!S.rf) return;
        S.rfChecked = true; save(); renderRF(); renderSteps();
        var f = $('rfFeedback'); if (f.firstChild) scrollToEl(f);
    });

    /* ---------- Paso 4 ---------- */
    function renderVar() {
        var box = $('varList');
        box.innerHTML = VARS.map(function (v) {
            var sel = S.vsel[v.id], diff = v.plan - v.real;
            var fb = '';
            if (S.vChecked && sel) fb = '<div class="feedback ' + (sel === v.key ? 'ok' : 'bad') + '">' + (sel === v.key ? '✓ ' : '✗ ') + esc(sel === v.key ? v.ok : v.bad) + '</div>';
            return '<div class="var-card"><p class="text-xs font-bold uppercase tracking-wide m-0" style="color:#6c757d;">' + v.id + '</p>' +
                '<h5 class="text-base font-bold m-0 mt-1" style="color:#374151;">' + esc(v.name) + '</h5>' +
                '<div class="var-bars"><div class="var-bar"><span>Presupuestado</span><div class="track"><div class="fill plan" style="width:' + (v.plan / 80 * 100) + '%"></div></div><b>' + v.plan + '</b></div>' +
                '<div class="var-bar"><span>Ejecutado</span><div class="track"><div class="fill real" style="width:' + (v.real / 80 * 100) + '%"></div></div><b>' + v.real + '</b></div></div>' +
                '<p class="text-xs m-0"><span class="chip" style="background:#ecfdf5;color:#166534;border-color:#a7f3d0;">Ahorro: ' + diff + ' millones</span></p>' +
                '<p class="text-sm mt-2 mb-3"><strong>Motivo:</strong> ' + esc(v.reason) + '</p>' +
                '<div class="seg" role="radiogroup" aria-label="Clasificación de ' + esc(v.name) + '">' +
                ['Estructural', 'Temporal'].map(function (k) {
                    return '<button type="button" class="' + (sel === k ? 'selected' : '') + '" data-var="' + v.id + '" data-k="' + k + '" role="radio" aria-checked="' + (sel === k) + '">' +
                        '<i class="fa-solid ' + (k === 'Estructural' ? 'fa-lock' : 'fa-hourglass-half') + '"></i> ' + k + '</button>';
                }).join('') + '</div>' + fb + '</div>';
        }).join('');
        box.querySelectorAll('[data-var]').forEach(function (b) {
            b.addEventListener('click', function () {
                S.vsel[b.dataset.var] = b.dataset.k; S.vChecked = false; save(); renderVar(); renderSteps();
            });
        });
        var both = !!(S.vsel.V1 && S.vsel.V2);
        setActionBtn($('btnVarVerify'), both, S.vChecked, varCorrect(), 'Confirmar clasificación');
        $('step4Msg').style.color = both ? '' : '#6c757d';
        $('step4Msg').textContent = !both ? 'Clasifica las dos partidas para poder confirmar.' :
            (S.vChecked && !varCorrect()) ? 'Corrige la clasificación marcada en rojo y vuelve a confirmar.' : '';
    }
    $('btnVarVerify').addEventListener('click', function () {
        if (this.dataset.mode === 'next') { goStep(5); return; }
        if (!S.vsel.V1 || !S.vsel.V2) return;
        S.vChecked = true; save(); renderVar(); renderSteps();
    });

    /* ---------- Paso 5 ---------- */
    var just = $('justInput');
    function outItems() { return ITEMS.filter(function (it) { return S.order.indexOf(it.id) < 0; }); }
    function renderStep5() {
        var outs = outItems();
        $('helperList').innerHTML =
            '<li><strong>Partidas que dejaste fuera:</strong> ' + (outs.length ? esc(joinList(outs.map(function (it) { return it.name + ' (evidencia ' + EV_NAME[it.ev] + ')'; }))) : 'ninguna') + '.</li>' +
            '<li><strong>Tu decisión con Rolling Forecast:</strong> ' + esc(rfDecision().text) + ' (' + rfDecision().verdict.toLowerCase() + ').</li>' +
            '<li><strong>Dato que lo motivó:</strong> la rotación en cargos críticos subió de 8 % a 14 %.</li>';
        if (just.value !== S.just) just.value = S.just;
        updateLen();
    }
    function updateLen() {
        var n = just.value.length, t = just.value.trim().length;
        $('lenCount').textContent = n + '/' + JMAX;
        var fill = $('lenFill');
        fill.style.width = Math.min(100, n / JMAX * 100) + '%';
        fill.classList.toggle('ok', t >= JMIN);
        var st = $('lenState');
        if (t >= JMIN) { st.textContent = n >= JMAX ? 'Llegaste al máximo de 800 caracteres' : '✓ Mínimo alcanzado'; st.className = 'ok'; }
        else { st.textContent = 'Faltan ' + (JMIN - t) + ' caracteres para el mínimo'; st.className = 'warn'; }
        $('btnFinish').disabled = t < JMIN;
    }
    just.addEventListener('input', function () {
        S.just = just.value;
        if (S.done && just.value.trim().length < JMIN) S.done = false;
        $('step5Msg').textContent = '';
        updateLen(); save();
    });
    $('btnFinish').addEventListener('click', function () {
        if (just.value.trim().length < JMIN) { $('step5Msg').textContent = 'Tu justificación debe tener al menos 400 caracteres.'; return; }
        S.just = just.value; S.done = true; save(); goStep(6);
    });

    /* ---------- Resumen y exportación ---------- */
    function data() {
        var r = evaluate(S.order), rf = RF_OPTIONS.filter(function (o) { return o.value === S.rf; })[0];
        return {
            r: r, rf: rf,
            sel: S.order.map(function (id, i) { var it = byId[id]; return (i + 1) + '. ' + it.name + ' — ' + it.cost + ' millones (evidencia ' + EV_NAME[it.ev] + ')'; }),
            outs: outItems().map(function (it) { return it.name + ' (evidencia ' + EV_NAME[it.ev] + ')'; }),
            vars: VARS.map(function (v) { return v.id + ' ' + v.name + ' (presupuestado ' + v.plan + ', ejecutado ' + v.real + '): ' + S.vsel[v.id]; }),
            date: new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })
        };
    }
    function rfDecision() {
        var o = RF_OPTIONS.filter(function (x) { return x.value === S.rf; })[0];
        return o ? { text: o.value + ') ' + o.text, verdict: o.ok ? 'Correcta' : 'Incorrecta', feedback: o.feedback } : { text: '', verdict: '', feedback: '' };
    }
    function renderSummary() {
        var d = data();
        $('summaryBox').innerHTML =
            '<div class="summary-block"><h4>1. Selección ordenada (gasto: ' + spent() + ' de 240 millones)</h4><ol>' + d.sel.map(function (s) { return '<li>' + esc(s.replace(/^\d+\.\s/, '')) + '</li>'; }).join('') + '</ol>' +
            '<p class="mt-2"><strong>Quedaron fuera:</strong> ' + esc(d.outs.join('; ') || 'ninguna') + '</p></div>' +
            '<div class="summary-block"><h4>2. Verificación ZBB: selección ' + d.r.level.toLowerCase() + '</h4><p>' + esc(d.r.msg) + '</p><p class="mt-2">' + esc(d.r.orderMsg) + '</p></div>' +
            '<div class="summary-block"><h4>3. Rolling Forecast</h4><p><strong>Decisión (' + rfDecision().verdict.toLowerCase() + '):</strong> ' + esc(rfDecision().text) + '</p><p class="mt-2">' + esc(rfDecision().feedback) + '</p><p class="mt-2">' + esc(rfNote()) + '</p></div>' +
            '<div class="summary-block"><h4>4. Lectura de varianza</h4><ul class="helper-list">' + d.vars.map(function (v) { return '<li>' + esc(v) + '</li>'; }).join('') + '</ul></div>' +
            '<div class="summary-block"><h4>5. Justificación</h4><p style="white-space: pre-wrap;">' + esc(S.just.trim()) + '</p></div>';
        $('exportMsg').textContent = '';
    }
    var TITLE = 'Presupuesto con tope — Mi presupuesto de talento humano';
    var SUB = 'Gerencia del Talento Humano · Unidad 2 · Tema 2: Metodologías para la planeación y control de presupuestos estratégicos';
    function summaryText() {
        var d = data();
        return TITLE + '\n' + SUB + '\nFecha: ' + d.date + '\n\n' +
            '1. Selección ordenada (gasto: ' + spent() + ' de 240 millones)\n' + d.sel.join('\n') + '\nQuedaron fuera: ' + (d.outs.join('; ') || 'ninguna') + '\n\n' +
            '2. Verificación ZBB: selección ' + d.r.level.toLowerCase() + '\n' + d.r.msg + '\n' + d.r.orderMsg + '\n\n' +
            '3. Rolling Forecast\nDato: la rotación en cargos críticos subió de 8 % a 14 %.\nDecisión (' + rfDecision().verdict.toLowerCase() + '): ' + rfDecision().text + '\n' + rfDecision().feedback + '\n' + rfNote() + '\n\n' +
            '4. Lectura de varianza\n' + d.vars.join('\n') + '\n\n' +
            '5. Justificación\n' + S.just.trim() + '\n\n' +
            'Nota: los costos, las evidencias y los datos de este ejercicio son ficticios y sirven solo para practicar.';
    }
    function download(name, content, type) {
        var blob = content instanceof Blob ? content : new Blob([content], { type: type });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = name;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
    }
    function flash(t) { $('exportMsg').textContent = t; }
    $('btnWord').addEventListener('click', function () {
        var d = data(), G = '#3d6a3a';
        function h(t) { return '<h2 style="color:' + G + ';font-size:13pt;margin:14pt 0 4pt;">' + esc(t) + '</h2>'; }
        function p(t) { return '<p style="margin:0 0 4pt;">' + esc(t).replace(/\n/g, '<br>') + '</p>'; }
        var body = '<h1 style="color:#569151;font-size:17pt;margin:0;">' + esc(TITLE) + '</h1>' +
            '<p style="color:#6c757d;font-size:9pt;">' + esc(SUB) + ' · ' + esc(d.date) + '</p>' +
            h('1. Selección ordenada (gasto: ' + spent() + ' de 240 millones)') + '<ol>' + d.sel.map(function (s) { return '<li>' + esc(s.replace(/^\d+\.\s/, '')) + '</li>'; }).join('') + '</ol>' + p('Quedaron fuera: ' + (d.outs.join('; ') || 'ninguna')) +
            h('2. Verificación ZBB: selección ' + d.r.level.toLowerCase()) + p(d.r.msg) + p(d.r.orderMsg) +
            h('3. Rolling Forecast') + p('Dato: la rotación en cargos críticos subió de 8 % a 14 %.') + p('Decisión (' + rfDecision().verdict.toLowerCase() + '): ' + rfDecision().text) + p(rfDecision().feedback) + p(rfNote()) +
            h('4. Lectura de varianza') + '<ul>' + d.vars.map(function (v) { return '<li>' + esc(v) + '</li>'; }).join('') + '</ul>' +
            h('5. Justificación') + p(S.just.trim()) +
            '<p style="color:#92400e;font-size:9pt;margin-top:14pt;">Los costos, las evidencias y los datos de este ejercicio son ficticios y sirven solo para practicar.</p>';
        var doc = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>Presupuesto con tope</title></head><body style="font-family:Calibri,Arial,sans-serif;font-size:11pt;color:#374151;">' + body + '</body></html>';
        download('Presupuesto_con_tope_ZBB.doc', '﻿' + doc, 'application/msword');
        flash('Archivo Word exportado.');
    });
    $('btnPdf').addEventListener('click', function () {
        var d = data(), G = '#3d6a3a', T = '#374151', MUT = '#6c757d';
        var blocks = [
            { text: TITLE, size: 16, bold: true, color: '#569151', after: 2 },
            { text: SUB + ' · ' + d.date, size: 9, color: MUT, after: 10 },
            { line: true, after: 10 },
            { text: '1. Selección ordenada (gasto: ' + spent() + ' de 240 millones)', size: 12, bold: true, color: G, after: 3 }
        ];
        d.sel.forEach(function (s) { blocks.push({ text: s, size: 10.5, color: T, indent: 10, after: 2 }); });
        blocks.push({ text: 'Quedaron fuera: ' + (d.outs.join('; ') || 'ninguna'), size: 10.5, color: T, before: 4, after: 12 });
        blocks.push({ text: '2. Verificación ZBB: selección ' + d.r.level.toLowerCase(), size: 12, bold: true, color: G, after: 3 });
        blocks.push({ text: d.r.msg, size: 10.5, color: T, after: 4 });
        blocks.push({ text: d.r.orderMsg, size: 10.5, color: T, after: 12 });
        blocks.push({ text: '3. Rolling Forecast', size: 12, bold: true, color: G, after: 3 });
        blocks.push({ text: 'Dato: la rotación en cargos críticos subió de 8 % a 14 %.', size: 10.5, color: T, after: 3 });
        blocks.push({ text: 'Decisión (' + rfDecision().verdict.toLowerCase() + '): ' + rfDecision().text, size: 10.5, color: T, after: 3 });
        blocks.push({ text: rfDecision().feedback, size: 10, color: T, after: 3 });
        blocks.push({ text: rfNote(), size: 10, color: '#0c7b8a', after: 12 });
        blocks.push({ text: '4. Lectura de varianza', size: 12, bold: true, color: G, after: 3 });
        d.vars.forEach(function (v) { blocks.push({ text: v, size: 10.5, color: T, after: 3 }); });
        blocks.push({ text: '5. Justificación', size: 12, bold: true, color: G, before: 9, after: 3 });
        blocks.push({ text: S.just.trim(), size: 10.5, color: T, after: 14 });
        blocks.push({ text: 'Los costos, las evidencias y los datos de este ejercicio son ficticios y sirven solo para practicar.', size: 8.5, color: '#92400e' });
        var blob = window.OvaPDF.build(blocks, { title: 'Presupuesto con tope', footer: 'CINTIA — Universidad de Córdoba' });
        download('Presupuesto_con_tope_ZBB.pdf', blob, 'application/pdf');
        flash('Archivo PDF exportado.');
    });
    $('btnCopy').addEventListener('click', function () {
        var text = summaryText();
        function fallback() {
            var ta = document.createElement('textarea');
            ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-1000px';
            document.body.appendChild(ta); ta.select();
            var ok = false; try { ok = document.execCommand('copy'); } catch (e) { }
            document.body.removeChild(ta);
            flash(ok ? 'Resumen copiado al portapapeles.' : 'No se pudo copiar automáticamente; usa la descarga en Word o PDF.');
        }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { flash('Resumen copiado al portapapeles.'); }, fallback);
        else fallback();
    });
    $('btnEditJust').addEventListener('click', function () { goStep(5); just.focus({ preventScroll: true }); });
    $('btnRestart').addEventListener('click', function () {
        S = freshState(); save();
        just.value = ''; $('capMsg').textContent = ''; $('step1Msg').textContent = ''; $('step1Msg').style.color = '';
        ['step3Msg', 'step4Msg', 'step5Msg', 'exportMsg'].forEach(function (id) { $(id).textContent = ''; });
        renderItems(); renderMeter(); renderPrio(); goStep(1);
        if (window.pantallasPartidas && window.pantallasPartidas.api) window.pantallasPartidas.api.ir(0, false);
    });

    /* ---------- Inicio ---------- */
    renderItems(); renderMeter(); renderPrio();
    var start = S.step || 1;
    while (start > 1 && !canReach(start)) start--;
    goStep(start, true);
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

/* Criterio 3: las 8 partidas del paso 1 se muestran de 2 en 2. */
document.addEventListener('DOMContentLoaded', function () {
    window.pantallasPartidas = pantallasDeDosPorHijos(document.getElementById('itemGrid'), { finales: false });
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
