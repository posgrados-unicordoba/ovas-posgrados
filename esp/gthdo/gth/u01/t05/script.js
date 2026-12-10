/* Interacciones del OVA gthdo-gth-u01-t05. */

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

(function () {
    'use strict';
    var root = document.getElementById('ova-embed');
    if (!root) return;
    var $ = function (id) { return document.getElementById(id); };
    var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };

    /* ================= NAVEGACIÓN ================= */
    var links = root.querySelectorAll('.sidebar-link');
    var panes = root.querySelectorAll('.content-pane');
    var mobileNav = $('mobile-nav');
    function goTop() {
        try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); }
        document.documentElement.scrollTop = 0; document.body.scrollTop = 0;
        // Moodle: si el OVA está en un iframe del mismo dominio, la página contenedora sube hasta el OVA
        try { if (window.self !== window.top && window.frameElement) window.frameElement.scrollIntoView({ behavior: 'auto', block: 'start' }); } catch (e) { /* iframe de otro dominio */ }
    }
    function scrollToEl(el) {
        if (!el) return;
        var r = el.getBoundingClientRect();
        if (r.top < 0 || r.top > window.innerHeight * 0.6) {
            try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { el.scrollIntoView(true); }
        }
    }
    function showPane(id) {
        panes.forEach(function (p) { p.classList.toggle('active', p.id === id); });
        links.forEach(function (l) { l.classList.toggle('active', l.dataset.target === id); });
        if (mobileNav) mobileNav.value = id;
        goTop();
    }
    links.forEach(function (l) { l.addEventListener('click', function (e) { e.preventDefault(); showPane(l.dataset.target); }); });
    if (mobileNav) mobileNav.addEventListener('change', function () { showPane(mobileNav.value); });

    /* ================= ACORDEÓN ================= */
    root.querySelectorAll('.accordion-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var content = btn.nextElementSibling;
            var open = content.classList.toggle('hidden') === false;
            var icon = btn.querySelector('.fa-chevron-down');
            if (icon) icon.style.transform = open ? 'rotate(180deg)' : '';
            btn.setAttribute('aria-expanded', open);
        });
    });

    /* ================= TARJETAS FLIP (toque y teclado) ================= */
    root.querySelectorAll('.flip-card').forEach(function (c) {
        c.addEventListener('click', function () { c.classList.toggle('flipped'); });
        c.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.classList.toggle('flipped'); }
        });
    });

    /* ================= CONTENIDO POR PARTES (botones tipo pestaña) ================= */
    var topicTabs = root.querySelectorAll('.topic-tab');
    function showTopic(id, focus) {
        topicTabs.forEach(function (t) {
            var on = t.dataset.topic === id;
            t.classList.toggle('active', on);
            t.setAttribute('aria-selected', on);
            t.tabIndex = on ? 0 : -1;
            if (on && focus) t.focus();
        });
        root.querySelectorAll('.topic-panel').forEach(function (p) { p.classList.toggle('hidden', p.id !== 'panel-' + id); });
    }
    topicTabs.forEach(function (t, i) {
        t.addEventListener('click', function () { showTopic(t.dataset.topic); });
        t.addEventListener('keydown', function (e) {
            var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
            if (!d) return;
            e.preventDefault();
            showTopic(topicTabs[(i + d + topicTabs.length) % topicTabs.length].dataset.topic, true);
        });
    });
    root.querySelectorAll('.topic-go').forEach(function (b) {
        b.addEventListener('click', function () { showTopic(b.dataset.go); scrollToEl(root.querySelector('.topic-tabs')); });
    });
    root.querySelectorAll('[data-pane]').forEach(function (b) {
        b.addEventListener('click', function () { showPane(b.dataset.pane); });
    });
    // Fases de Prosci: un botón por fase muestra su descripción
    var phaseBtns = root.querySelectorAll('.phase-btn');
    phaseBtns.forEach(function (b) {
        b.addEventListener('click', function () {
            phaseBtns.forEach(function (x) { var on = x === b; x.classList.toggle('active', on); x.setAttribute('aria-selected', on); });
            root.querySelectorAll('.phase-detail').forEach(function (d) { d.classList.toggle('hidden', d.dataset.phd !== b.dataset.ph); });
        });
    });

    /* =====================================================================
       ACTIVIDAD: De la actividad al resultado (5 pasos con desbloqueo)
       ===================================================================== */
    var SIN = 'sin', ALI = 'ali';
    var CHOICES = [
        { id: SIN, label: 'Actividad sin impacto', icon: 'fa-list-check' },
        { id: ALI, label: 'Actividad alineada a resultados', icon: 'fa-bullseye' }
    ];
    var FINDINGS = [
        { t: 'Se realizaron 12 talleres de bienestar con 85 % de asistencia.', k: SIN,
          ok: 'Correcto. Cuenta cuántas actividades se hicieron y quién asistió, pero no demuestra efecto en ninguna meta del negocio.',
          bad: 'Revisa: asistir a talleres mide actividad, no un resultado como la rotación, los reclamos o el ausentismo.' },
        { t: 'El programa se diseñó sin vincularlo a ninguna meta de ventas, rotación o calidad.', k: SIN,
          ok: 'Correcto. Sin vínculo con un objetivo crítico, el programa no puede mover ningún indicador del negocio. Esta es la causa raíz de la desalineación.',
          bad: 'Revisa: un programa que no se conecta con ninguna meta es justamente el síntoma de la desalineación estratégica.' },
        { t: 'La satisfacción con las pausas activas fue de 8,5 sobre 10.', k: SIN,
          ok: 'Correcto. La satisfacción con una actividad es útil, pero no demuestra efecto sobre un resultado del negocio.',
          bad: 'Revisa: que a las personas les guste una actividad no prueba que cambie la rotación, los reclamos ni el ausentismo.' },
        { t: 'En un equipo piloto de servicio, la capacitación se vinculó con la meta de reducir reclamos y estos bajaron 18 %.', k: ALI,
          ok: 'Correcto. Aquí la capacitación se conectó con una meta de cliente y el resultado se midió: así se ve una actividad alineada.',
          bad: 'Revisa: este caso sí tiene un vínculo con una meta (reducir reclamos) y un resultado medido (−18 %).' },
        { t: 'En operaciones se ajustaron los horarios con base en datos de ausentismo y este bajó de 6 % a 4 %.', k: ALI,
          ok: 'Correcto. La decisión usó datos y movió un indicador del negocio: es un ejemplo de causalidad demostrada.',
          bad: 'Revisa: este caso sí tiene un vínculo con una meta (ausentismo) y un resultado medido (de 6 % a 4 %).' }
    ];
    var DIAGNOSIS = 'Diagnóstico: 3 de las 5 evidencias miden actividad, no resultados. La causa raíz probable de la desalineación es que el programa se lanzó sin conectarse a un objetivo crítico del negocio. Los dos casos alineados (el piloto de servicio y el ajuste de horarios) muestran cómo se ve el vínculo cuando existe.';

    // Fases de Prosci: opciones en el orden de la guía (a, b, c); "order" define cómo se muestran
    var PHASES = [
        { name: 'Fase 1: Definir la ambición', q: '¿Cuál es la mejor acción para que el cambio coincida con los objetivos estratégicos?', correct: 0, order: [1, 0, 2], opts: [
            { t: 'Definir con la gerencia qué meta del negocio debe mover el programa (por ejemplo, reducir la rotación en ventas) y acordarla como objetivo del cambio.', icon: 'fa-bullseye', fb: 'Correcto. Definir la ambición es asegurar que el cambio apunte a un objetivo estratégico concreto antes de actuar.' },
            { t: 'Lanzar más talleres de bienestar para aumentar la participación.', icon: 'fa-calendar-plus', fb: 'Incorrecto. Más actividad no corrige la desalineación: el problema es que el programa no está conectado a una meta.' },
            { t: 'Cambiar el nombre del programa para que suene más estratégico.', icon: 'fa-tag', fb: 'Incorrecto. Cambiar el nombre no conecta el programa con ningún objetivo del negocio.' }] },
        { name: 'Fase 2: Evaluar la madurez', q: '¿Cuál es la mejor acción para conocer la capacidad actual de cambio de la empresa?', correct: 0, order: [1, 2, 0], opts: [
            { t: 'Aplicar una encuesta de pulso y entrevistas a líderes y equipos para medir su capacidad y disposición al cambio antes de actuar.', icon: 'fa-clipboard-question', fb: 'Correcto. Evaluar la madurez es analizar la capacidad actual de cambio de las personas y la infraestructura, antes de diseñar acciones.' },
            { t: 'Asumir que todos están listos porque la participación en el programa fue alta.', icon: 'fa-check-double', fb: 'Incorrecto. La participación en actividades no demuestra capacidad de cambio ni disposición para un cambio de comportamiento.' },
            { t: 'Esperar a que aparezcan resistencias para evaluarlas después.', icon: 'fa-hourglass-half', fb: 'Incorrecto. Evaluar tarde significa reaccionar; la fase consiste en anticipar la capacidad de cambio.' }] },
        { name: 'Fase 3: Definir acciones y comunicación', q: '¿Cuál es la mejor acción para unir a todos los grupos de interés en una visión compartida?', correct: 0, order: [0, 1, 2], opts: [
            { t: 'Diseñar mensajes para cada grupo (gerencia, líderes y equipos) con la misma visión, y asignar un responsable por cada acción.', icon: 'fa-comments', fb: 'Correcto. Crear mensajes alineados para cada grupo de interés une a todos en una visión compartida.' },
            { t: 'Enviar un único comunicado general desde RR. HH. a toda la empresa.', icon: 'fa-envelope', fb: 'Incorrecto. Un mensaje único no tiene en cuenta que cada grupo tiene preocupaciones y necesidades distintas.' },
            { t: 'Comunicar solo a la gerencia y dejar que ella decida qué contar al resto.', icon: 'fa-user-tie', fb: 'Incorrecto. Excluir a líderes y equipos deja fuera a quienes deben cambiar su comportamiento y aumenta la resistencia.' }] }
    ];
    var LIM = { just: [150, 300], obj: [50, 120], kr: [50, 120], refl: [500, 1000] };
    var STEP_NAMES = ['El caso', 'Diagnóstico', 'Plan Prosci', 'Ciclo de 30 días', 'Reflexión'];

    var S; // estado
    function freshState() {
        return {
            started: false,
            diagSel: FINDINGS.map(function () { return null; }),
            diagVerified: false,
            diagPage: 0,
            phases: PHASES.map(function () { return { sel: null, just: '', verified: false }; }),
            phaseIdx: 0,
            summary: false,
            step: 1
        };
    }
    S = freshState();

    var elJust = $('phaseJust'), elObj = $('okrObj'), elKr = $('okrKr'), elRefl = $('reflection');
    function len(s) { return String(s || '').trim().length; }
    function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

    /* ---- Condiciones (especificación A de la guía) ---- */
    function diagOk() { return S.diagVerified && S.diagSel.every(function (s, i) { return s === FINDINGS[i].k; }); }
    function phaseOk(i) { var p = S.phases[i]; return p.verified && p.sel === PHASES[i].correct && len(p.just) >= LIM.just[0]; }
    function okrOk() {
        var o = len(elObj.value), k = len(elKr.value);
        return o >= LIM.obj[0] && o <= LIM.obj[1] && k >= LIM.kr[0] && k <= LIM.kr[1] && /\d/.test(elKr.value);
    }
    function reflOk() { var r = len(elRefl.value); return r >= LIM.refl[0] && r <= LIM.refl[1]; }
    function cond(n) {
        if (n === 1) return S.started;
        if (n === 2) return diagOk();
        if (n === 3) return phaseOk(0) && phaseOk(1) && phaseOk(2);
        if (n === 4) return okrOk();
        return reflOk();
    }
    function unlocked(n) { for (var i = 1; i < n; i++) if (!cond(i)) return false; return true; }
    function phaseUnlocked(i) { for (var j = 0; j < i; j++) if (!phaseOk(j)) return false; return true; }

    /* ---- Barra de pasos ---- */
    var stepBtns = root.querySelectorAll('.act-step');
    function renderStepper() {
        var doneCount = 0;
        stepBtns.forEach(function (b) {
            var n = +b.dataset.step, un = unlocked(n), dn = un && cond(n);
            if (dn) doneCount++;
            b.disabled = !un;
            b.classList.toggle('active', n === S.step);
            b.classList.toggle('done', dn);
            if (n === S.step) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
            b.setAttribute('aria-label', 'Paso ' + n + ': ' + STEP_NAMES[n - 1] + (dn ? ' (completado)' : un ? '' : ' (bloqueado)'));
        });
        $('actStepLabel').textContent = 'Paso ' + S.step + ' de 5 · ' + STEP_NAMES[S.step - 1];
        $('actStepCount').textContent = doneCount + ' de 5 completados';
        $('actProgress').style.width = (doneCount / 5 * 100) + '%';
    }
    function goStep(n, noScroll) {
        if (!unlocked(n)) return;
        S.step = n;
        root.querySelectorAll('.act-panel').forEach(function (p) { p.classList.toggle('hidden', +p.dataset.panel !== n); });
        if (n === 3) renderPhase();
        renderStepper();
        if (!noScroll) scrollToEl(root.querySelector('.stepper-card'));
    }
    stepBtns.forEach(function (b) { b.addEventListener('click', function () { goStep(+b.dataset.step); }); });
    root.querySelectorAll('.act-go').forEach(function (b) { b.addEventListener('click', function () { goStep(+b.dataset.go); }); });

    // Cualquier cambio de datos: refresca el estado general y oculta el resumen si ya estaba generado
    function onChange() {
        if (S.summary) {
            S.summary = false;
            $('summaryCard').classList.add('hidden');
            $('reflMsg').textContent = 'Cambiaste tus respuestas: genera de nuevo tu resumen para actualizarlo.';
        }
        renderStepper();
        updateOkr(); updateRefl(); updatePhaseControls();
    }

    /* ---- Avisos de límite de texto: si se pega más del máximo, se ajusta y se avisa ---- */
    function attachLimit(el, max, msgEl) {
        el.addEventListener('paste', function (e) {
            var data = (e.clipboardData || window.clipboardData);
            if (!data) return;
            var txt = data.getData('text') || '';
            var selLen = (el.selectionEnd || 0) - (el.selectionStart || 0);
            if (el.value.length - selLen + txt.length > max) {
                setTimeout(function () { flashMsg(msgEl, 'El texto superaba el máximo de ' + fmt(max) + ' caracteres; se ajustó al límite.'); }, 0);
            }
        });
    }
    var msgTimers = {};
    function flashMsg(el, txt) {
        el.textContent = txt;
        clearTimeout(msgTimers[el.id]);
        msgTimers[el.id] = setTimeout(function () { if (el.textContent === txt) el.textContent = ''; }, 5000);
    }
    function counter(el, cEl, hEl, lim, extraWarn) {
        var n = len(el.value);
        cEl.textContent = fmt(n) + '/' + fmt(lim[1]);
        var ok = n >= lim[0] && n <= lim[1];
        cEl.classList.toggle('ok', ok);
        hEl.className = 'hint';
        if (extraWarn) { hEl.textContent = extraWarn; hEl.className = 'hint warn'; }
        else if (n === 0) hEl.textContent = 'Mínimo ' + fmt(lim[0]) + ' caracteres.';
        else if (n < lim[0]) hEl.textContent = 'Faltan ' + fmt(lim[0] - n) + ' caracteres.';
        else { hEl.textContent = 'Longitud correcta.'; hEl.className = 'hint ok'; }
    }

    /* ---- Paso 1 ---- */
    $('startDiag').addEventListener('click', function () { S.started = true; renderStepper(); goStep(2); });

    /* ---- Paso 2: Diagnóstico ----
       Criterio 3 de CINTIA: máximo 2 hallazgos por pantalla, con Anterior y Siguiente.
       Verificar y Continuar se ven solo en la última pantalla. */
    var DIAG_PER = 2;
    var DIAG_PAGES = Math.ceil(FINDINGS.length / DIAG_PER);
    function pageOf(i) { return Math.floor(i / DIAG_PER); }
    function listPages(nums) {
        var pg = [];
        nums.forEach(function (n) { var p = pageOf(n - 1) + 1; if (pg.indexOf(p) < 0) pg.push(p); });
        return pg;
    }
    function joinY(a) { return a.length < 2 ? String(a[0]) : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1]; }
    function renderFindings(focusSel) {
        var from = S.diagPage * DIAG_PER, to = Math.min(from + DIAG_PER, FINDINGS.length);
        var html = '';
        for (var i = from; i < to; i++) {
            var f = FINDINGS[i], sel = S.diagSel[i], cls = '', fb = '';
            if (S.diagVerified) {
                var ok = sel === f.k;
                cls = ok ? ' is-ok' : ' is-bad';
                fb = '<p class="fb-line ' + (ok ? 'ok' : 'bad') + '"><i class="fa-solid ' + (ok ? 'fa-circle-check' : 'fa-circle-xmark') + '"></i><span>' + esc(ok ? f.ok : f.bad) + '</span></p>';
            }
            html += '<div class="finding' + cls + '">' +
                '<p class="finding-text" tabindex="-1"><span class="finding-num">' + (i + 1) + '</span><span>' + esc(f.t) + '</span></p>' +
                '<div class="choice-row" role="radiogroup" aria-label="Clasificación del hallazgo ' + (i + 1) + '">' +
                CHOICES.map(function (c) {
                    var on = sel === c.id;
                    return '<button type="button" class="choice-btn' + (on ? ' selected' : '') + '" role="radio" aria-checked="' + on + '" data-f="' + i + '" data-c="' + c.id + '"><i class="fa-solid ' + c.icon + '"></i><span>' + c.label + '</span></button>';
                }).join('') + '</div>' + fb + '</div>';
        }
        $('findings').innerHTML = html;
        $('findings').querySelectorAll('.choice-btn').forEach(function (b) {
            b.addEventListener('click', function () {
                var i = +b.dataset.f;
                if (S.diagSel[i] === b.dataset.c) return;
                S.diagSel[i] = b.dataset.c;
                if (S.diagVerified) {
                    S.diagVerified = false;
                    flashMsg($('diagMsg'), 'Cambiaste una respuesta: presiona Verificar de nuevo en la pantalla ' + DIAG_PAGES + '.');
                }
                renderDiag('.choice-btn[data-f="' + i + '"][data-c="' + b.dataset.c + '"]'); onChange();
            });
        });
        // Al redibujar, el foco vuelve al botón que se pulsó (navegación con teclado)
        if (focusSel) { var el = $('findings').querySelector(focusSel); if (el) el.focus({ preventScroll: true }); }
        // Barra de pantallas
        var last = S.diagPage === DIAG_PAGES - 1;
        $('diagPageLabel').textContent = 'Pantalla ' + (S.diagPage + 1) + ' de ' + DIAG_PAGES + (to - from > 1 ? ' · hallazgos ' + (from + 1) + ' y ' + to : ' · hallazgo ' + to);
        $('diagPagePrev').disabled = S.diagPage === 0;
        $('diagPageNext').disabled = last;
        $('diagPageNext').style.visibility = last ? 'hidden' : '';
        $('diagVerify').style.display = last ? '' : 'none';
        $('diagNext').style.display = last ? '' : 'none';
    }
    function goDiagPage(n, focus) {
        S.diagPage = Math.max(0, Math.min(DIAG_PAGES - 1, n));
        renderDiag();
        if (focus) {
            var t = $('findings').querySelector('.finding-text');
            if (t) { t.focus({ preventScroll: true }); scrollToEl($('findings')); }
        }
    }
    $('diagPagePrev').addEventListener('click', function () { goDiagPage(S.diagPage - 1, true); });
    $('diagPageNext').addEventListener('click', function () { goDiagPage(S.diagPage + 1, true); });
    function renderDiag(focusSel) {
        renderFindings(focusSel);
        var all = diagOk();
        $('diagNext').disabled = !all;
        var sc = $('diagScore'), res = $('diagResult');
        var last = S.diagPage === DIAG_PAGES - 1;
        if (S.diagVerified && last) {
            var n = S.diagSel.filter(function (s, i) { return s === FINDINGS[i].k; }).length;
            var bad = [];
            S.diagSel.forEach(function (s, i) { if (s !== FINDINGS[i].k) bad.push(i + 1); });
            var revisa = bad.length ? 'Revisa ' + (bad.length > 1 ? 'los hallazgos ' : 'el hallazgo ') + joinY(bad) + ' (' + (listPages(bad).length > 1 ? 'pantallas ' : 'pantalla ') + joinY(listPages(bad)) + '), cambia tu elección y verifica de nuevo. Continuar se habilita con los 5 hallazgos bien clasificados.' : '';
            sc.className = 'feedback-box ' + (all ? 'fb-ok' : 'fb-partial');
            sc.innerHTML = '<p class="fb-title"><i class="fa-solid ' + (all ? 'fa-circle-check' : 'fa-circle-half-stroke') + '"></i>' + n + ' de 5 hallazgos bien clasificados</p>' +
                '<p>' + (all ? 'Clasificaste correctamente todos los hallazgos. Ya puedes continuar.' : esc(revisa)) + '</p>';
            if (all) {
                res.className = 'feedback-box fb-ok';
                res.innerHTML = '<p class="fb-title"><i class="fa-solid fa-stethoscope"></i>Tu diagnóstico</p><p>' + esc(DIAGNOSIS) + '</p>';
            } else { res.className = 'hidden'; res.innerHTML = ''; }
        } else {
            sc.className = 'hidden'; sc.innerHTML = '';
            res.className = 'hidden'; res.innerHTML = '';
        }
    }
    $('diagVerify').addEventListener('click', function () {
        var miss = [];
        S.diagSel.forEach(function (s, i) { if (s === null) miss.push(i + 1); });
        if (miss.length) {
            flashMsg($('diagMsg'), 'Clasifica todos los hallazgos antes de verificar. Falta: ' + joinY(miss) + ' (' + (listPages(miss).length > 1 ? 'pantallas ' : 'pantalla ') + joinY(listPages(miss)) + ').');
            return;
        }
        $('diagMsg').textContent = '';
        S.diagVerified = true;
        renderDiag(); onChange();
        scrollToEl($('diagScore'));
    });
    $('diagNext').addEventListener('click', function () { if (diagOk()) { S.phaseIdx = 0; goStep(3); } });

    /* ---- Paso 3: Plan de cambio (3 fases de Prosci) ---- */
    var phaseTabs = root.querySelectorAll('.phase-tab');
    function renderPhase() {
        var i = S.phaseIdx, P = PHASES[i], st = S.phases[i];
        phaseTabs.forEach(function (t) {
            var k = +t.dataset.phase;
            t.classList.toggle('active', k === i);
            t.classList.toggle('done', phaseOk(k));
            t.disabled = !phaseUnlocked(k);
        });
        $('phaseTitle').textContent = P.name;
        $('phaseQuestion').textContent = P.q;
        var box = $('phaseOptions');
        box.innerHTML = '';
        P.order.forEach(function (oi) {
            var o = P.opts[oi], on = st.sel === oi;
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'option-card' + (on ? ' selected' : '');
            b.setAttribute('role', 'radio');
            b.setAttribute('aria-checked', on);
            b.innerHTML = '<i class="fa-solid ' + o.icon + '"></i><span>' + esc(o.t) + '</span>';
            b.addEventListener('click', function () {
                if (S.phases[i].sel === oi) return;
                S.phases[i].sel = oi;
                invalidatePhase(i);
                renderPhase(); onChange();
            });
            box.appendChild(b);
        });
        if (elJust.value !== st.just) elJust.value = st.just;
        renderPhaseFeedback();
        updatePhaseControls();
    }
    function invalidatePhase(i) {
        if (S.phases[i].verified) {
            S.phases[i].verified = false;
            flashMsg($('phaseMsg'), 'Hiciste un cambio: presiona Verificar de nuevo.');
        }
    }
    function renderPhaseFeedback() {
        var i = S.phaseIdx, st = S.phases[i], fb = $('phaseFeedback');
        if (!st.verified) { fb.className = 'hidden'; fb.innerHTML = ''; return; }
        var ok = st.sel === PHASES[i].correct, o = PHASES[i].opts[st.sel];
        fb.className = 'feedback-box ' + (ok ? 'fb-ok' : 'fb-bad');
        fb.innerHTML = '<p class="fb-title"><i class="fa-solid ' + (ok ? 'fa-circle-check' : 'fa-circle-xmark') + '"></i>' + (ok ? 'Correcto' : 'Incorrecto') + '</p>' +
            '<p>' + esc(o.fb.replace(/^(Correcto|Incorrecto)\.\s*/, '')) + '</p>' +
            (ok ? '' : '<p class="mt-2"><strong>Elige otra acción y verifica de nuevo.</strong></p>');
    }
    function updatePhaseControls() {
        if (S.step !== 3) return;
        var i = S.phaseIdx;
        counter(elJust, $('phaseJustCounter'), $('phaseJustHint'), LIM.just);
        $('phaseNext').disabled = !phaseOk(i);
        $('phaseNext').innerHTML = i < 2 ? 'Siguiente <i class="fa-solid fa-arrow-right ml-1"></i>' : 'Continuar al paso 4 <i class="fa-solid fa-arrow-right ml-1"></i>';
        phaseTabs.forEach(function (t) { var k = +t.dataset.phase; t.classList.toggle('done', phaseOk(k)); t.disabled = !phaseUnlocked(k); });
    }
    elJust.addEventListener('input', function () {
        var i = S.phaseIdx;
        S.phases[i].just = elJust.value;
        invalidatePhase(i);
        renderPhaseFeedback(); onChange();
    });
    attachLimit(elJust, LIM.just[1], $('phaseMsg'));
    $('phaseVerify').addEventListener('click', function () {
        var i = S.phaseIdx, st = S.phases[i];
        if (st.sel === null) { flashMsg($('phaseMsg'), 'Elige una acción antes de verificar.'); return; }
        if (len(st.just) < LIM.just[0]) { flashMsg($('phaseMsg'), 'Tu justificación debe tener al menos ' + LIM.just[0] + ' caracteres para verificar.'); return; }
        $('phaseMsg').textContent = '';
        st.verified = true;
        renderPhaseFeedback(); onChange();
        scrollToEl($('phaseFeedback'));
    });
    $('phaseNext').addEventListener('click', function () {
        var i = S.phaseIdx;
        if (!phaseOk(i)) return;
        $('phaseMsg').textContent = '';
        if (i < 2) { S.phaseIdx = i + 1; renderPhase(); scrollToEl(root.querySelector('.stepper-card')); }
        else goStep(4);
    });
    $('phasePrev').addEventListener('click', function () {
        $('phaseMsg').textContent = '';
        if (S.phaseIdx > 0) { S.phaseIdx--; renderPhase(); } else goStep(2);
    });
    phaseTabs.forEach(function (t) {
        t.addEventListener('click', function () { var k = +t.dataset.phase; if (phaseUnlocked(k)) { S.phaseIdx = k; $('phaseMsg').textContent = ''; renderPhase(); } });
    });

    /* ---- Paso 4: OKR ---- */
    var DIGIT_MSG = 'Un resultado clave debe ser medible. Incluye un número (por ejemplo, un porcentaje o una cantidad).';
    function updateOkr() {
        counter(elObj, $('okrObjCounter'), $('okrObjHint'), LIM.obj);
        var kr = elKr.value;
        counter(elKr, $('okrKrCounter'), $('okrKrHint'), LIM.kr, len(kr) > 0 && !/\d/.test(kr) ? DIGIT_MSG : '');
        $('okrNext').disabled = !okrOk();
    }
    [elObj, elKr].forEach(function (el) { el.addEventListener('input', onChange); });
    attachLimit(elObj, LIM.obj[1], $('okrMsg'));
    attachLimit(elKr, LIM.kr[1], $('okrMsg'));
    $('okrNext').addEventListener('click', function () { if (okrOk()) goStep(5); });

    /* ---- Paso 5: Reflexión y resumen ---- */
    function updateRefl() {
        counter(elRefl, $('reflCounter'), $('reflHint'), LIM.refl);
        $('genSummary').disabled = !(unlocked(5) && reflOk());
    }
    elRefl.addEventListener('input', onChange);
    attachLimit(elRefl, LIM.refl[1], $('reflMsg'));

    function summaryData() {
        return {
            diag: DIAGNOSIS,
            plan: PHASES.map(function (P, i) { return { name: P.name, action: P.opts[S.phases[i].sel].t, just: S.phases[i].just.trim() }; }),
            obj: elObj.value.trim(), kr: elKr.value.trim(),
            refl: elRefl.value.trim()
        };
    }
    function renderSummary() {
        var d = summaryData();
        function block(h, inner) { return '<div class="sum-block"><p class="sum-h">' + h + '</p>' + inner + '</div>'; }
        $('summaryBody').innerHTML =
            block('1. Diagnóstico', '<p class="sum-b">' + esc(d.diag) + '</p>') +
            block('2. Plan de cambio (3 fases de Prosci)', d.plan.map(function (p) {
                return '<div class="sum-phase"><p class="sum-b"><strong>' + esc(p.name) + '</strong></p><p class="sum-b"><em>Acción elegida:</em> ' + esc(p.action) + '</p><p class="sum-b"><em>Justificación:</em> ' + esc(p.just) + '</p></div>';
            }).join('')) +
            block('3. OKR del primer ciclo de 30 días', '<p class="sum-b"><em>Objetivo:</em> ' + esc(d.obj) + '</p><p class="sum-b"><em>Resultado clave:</em> ' + esc(d.kr) + '</p>') +
            block('4. Reflexión de cierre de la Unidad 1', '<p class="sum-b">' + esc(d.refl) + '</p>');
    }
    $('genSummary').addEventListener('click', function () {
        if (!(unlocked(5) && reflOk())) return;
        S.summary = true;
        $('reflMsg').textContent = '';
        $('sumMsg').textContent = '';
        renderSummary();
        $('summaryCard').classList.remove('hidden');
        scrollToEl($('summaryCard'));
    });

    /* ---- Copiar / exportar (Word y PDF, sin librerías externas) ---- */
    var TITLE = 'De la actividad al resultado — Mi plan de cambio';
    var SUB = 'Gerencia del Talento Humano · Unidad 1 · Tema 5';
    function plainText() {
        var d = summaryData();
        return TITLE.toUpperCase() + '\n' + SUB + '\n\n' +
            '1. DIAGNÓSTICO\n' + d.diag + '\n\n' +
            '2. PLAN DE CAMBIO (3 FASES DE PROSCI)\n' + d.plan.map(function (p) { return p.name + '\nAcción elegida: ' + p.action + '\nJustificación: ' + p.just; }).join('\n\n') + '\n\n' +
            '3. OKR DEL PRIMER CICLO DE 30 DÍAS\nObjetivo: ' + d.obj + '\nResultado clave: ' + d.kr + '\n\n' +
            '4. REFLEXIÓN DE CIERRE DE LA UNIDAD 1\n' + d.refl + '\n';
    }
    function sumFlash(t) { flashMsg($('sumMsg'), t); }
    $('sumCopy').addEventListener('click', function () {
        if (!S.summary) return;
        var txt = plainText();
        var fallback = function () {
            var ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', '');
            ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); sumFlash('Resumen copiado al portapapeles.'); } catch (e) { sumFlash('No se pudo copiar automáticamente.'); }
            document.body.removeChild(ta);
        };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(function () { sumFlash('Resumen copiado al portapapeles.'); }, fallback);
        else fallback();
    });
    function download(name, content, type) {
        var blob = content instanceof Blob ? content : new Blob([content], { type: type });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = name;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
    }
    $('sumWord').addEventListener('click', function () {
        if (!S.summary) return;
        var d = summaryData(), f = 'font-family:Poppins,Arial,sans-serif;';
        function h2(t) { return '<h2 style="color:#3d6a3a;font-size:14pt;' + f + '">' + esc(t) + '</h2>'; }
        function p(t) { return '<p style="' + f + 'font-size:11pt;line-height:1.5;">' + t + '</p>'; }
        var html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>' + esc(TITLE) + '</title></head><body>' +
            '<h1 style="color:#569151;font-size:18pt;' + f + '">' + esc(TITLE) + '</h1>' +
            p('<span style="color:#6c757d;">' + esc(SUB) + '</span>') +
            h2('1. Diagnóstico') + p(esc(d.diag)) +
            h2('2. Plan de cambio (3 fases de Prosci)') +
            d.plan.map(function (x) { return p('<b>' + esc(x.name) + '</b>') + p('<i>Acción elegida:</i> ' + esc(x.action)) + p('<i>Justificación:</i> ' + esc(x.just)); }).join('') +
            h2('3. OKR del primer ciclo de 30 días') + p('<i>Objetivo:</i> ' + esc(d.obj)) + p('<i>Resultado clave:</i> ' + esc(d.kr)) +
            h2('4. Reflexión de cierre de la Unidad 1') + p(esc(d.refl).replace(/\n/g, '<br>')) +
            '</body></html>';
        download('Plan_de_cambio_Tema5.doc', '﻿' + html, 'application/msword');
        sumFlash('Archivo Word descargado.');
    });
    $('sumPdf').addEventListener('click', function () {
        if (!S.summary || !window.OvaPDF) return;
        var d = summaryData(), G = '#3d6a3a', T = '#374151';
        var B = [
            { text: TITLE, size: 16, bold: true, color: '#569151', after: 2 },
            { text: SUB, size: 9, color: '#6c757d', after: 10 },
            { line: true, after: 10 },
            { text: '1. Diagnóstico', size: 12, bold: true, color: G, after: 3 },
            { text: d.diag, size: 10.5, color: T, after: 4 },
            { text: '2. Plan de cambio (3 fases de Prosci)', size: 12, bold: true, color: G, before: 10, after: 3 }
        ];
        d.plan.forEach(function (x) {
            B.push({ text: x.name, size: 10.5, bold: true, color: T, before: 4, after: 2 });
            B.push({ text: 'Acción elegida: ' + x.action, size: 10.5, color: T, indent: 8, after: 2 });
            B.push({ text: 'Justificación: ' + x.just, size: 10.5, color: T, indent: 8, after: 4 });
        });
        B.push({ text: '3. OKR del primer ciclo de 30 días', size: 12, bold: true, color: G, before: 10, after: 3 });
        B.push({ text: 'Objetivo: ' + d.obj, size: 10.5, color: T, after: 2 });
        B.push({ text: 'Resultado clave: ' + d.kr, size: 10.5, color: T, after: 4 });
        B.push({ text: '4. Reflexión de cierre de la Unidad 1', size: 12, bold: true, color: G, before: 10, after: 3 });
        B.push({ text: d.refl, size: 10.5, color: T, after: 4 });
        download('Plan_de_cambio_Tema5.pdf', window.OvaPDF.build(B, { title: TITLE, footer: 'CINTIA — Universidad de Córdoba' }), 'application/pdf');
        sumFlash('Archivo PDF descargado.');
    });

    /* ---- Reiniciar actividad (con confirmación en pantalla, sin ventanas emergentes) ---- */
    $('actRestart').addEventListener('click', function () { $('actRestartConfirm').classList.remove('hidden'); $('actRestart').classList.add('hidden'); });
    $('actRestartNo').addEventListener('click', function () { $('actRestartConfirm').classList.add('hidden'); $('actRestart').classList.remove('hidden'); });
    $('actRestartYes').addEventListener('click', function () {
        S = freshState();
        elJust.value = ''; elObj.value = ''; elKr.value = ''; elRefl.value = '';
        ['diagMsg', 'phaseMsg', 'okrMsg', 'reflMsg', 'sumMsg'].forEach(function (id) { $(id).textContent = ''; });
        $('summaryCard').classList.add('hidden'); $('summaryBody').innerHTML = '';
        $('actRestartConfirm').classList.add('hidden'); $('actRestart').classList.remove('hidden');
        renderDiag(); updateOkr(); updateRefl();
        goStep(1);
    });

    renderDiag(); updateOkr(); updateRefl(); goStep(1, true);

    /* =====================================================================
       AUTOEVALUACIÓN (resultados y cierre solo al presionar Verificar)
       ===================================================================== */
    var quiz = [
        { q: 'El desalineamiento estratégico en RR. HH. ocurre principalmente cuando:', c: 0, o: [
            ['Se implementan programas que no impactan los objetivos críticos del negocio', "Correcto. Confundir 'actividad' con 'productividad' es la causa raíz más común de la desalineación."],
            ['Se usan demasiados KPIs', 'Incorrecto. El problema no es la cantidad de KPIs, sino que los programas no se conecten con los objetivos críticos.'],
            ['El área de RR. HH. tiene mucho presupuesto', 'Incorrecto. El presupuesto no define la desalineación; la define la falta de conexión con las metas del negocio.'],
            ['Se contrata personal externo', 'Incorrecto. Contratar personal externo no es la causa de la desalineación estratégica.']] },
        { q: 'Según el enfoque de Prosci para alinear el cambio con la estrategia, estudiado en este tema, ¿cuál es la primera fase?', c: 2, o: [
            ['Evaluar la madurez', 'Incorrecto. Es la segunda fase: analiza la capacidad actual de cambio de las personas y la infraestructura.'],
            ['Definir acciones y comunicación', 'Incorrecto. Es la tercera fase: crea mensajes alineados para los grupos de interés.'],
            ['Definir la ambición', 'Correcto. Asegura que el proyecto de cambio coincida con los objetivos estratégicos.'],
            ['Medir el ROI', 'Incorrecto. Medir el ROI es una práctica del tema anterior, no una fase del enfoque de Prosci descrito en este tema.']] },
        { q: 'El Balanced Scorecard (BSC) y los OKR se utilizan en este tema para:', c: 1, o: [
            ['Reemplazar la nómina', 'Incorrecto. No tienen relación con la liquidación de la nómina.'],
            ['Conectar cada proceso de talento humano con una meta financiera o de cliente', 'Correcto. Estos marcos dan trazabilidad entre las acciones de RR. HH. y los resultados del negocio.'],
            ['Eliminar la resistencia al cambio automáticamente', 'Incorrecto. Ningún marco elimina la resistencia por sí solo; para gestionarla sirve el modelo de cambio.'],
            ['Sustituir el modelo Prosci', 'Incorrecto. Son marcos complementarios: uno alinea con metas y el otro gestiona el cambio.']] },
        { q: 'El acrónimo BANI describe un entorno:', c: 1, o: [
            ['Estable, predecible y lineal', 'Incorrecto. Es lo opuesto: BANI describe entornos quebradizos, ansiosos, no lineales e incomprensibles.'],
            ['Quebradizo, ansioso, no lineal e incomprensible', 'Correcto. En estos entornos, la planificación rígida de largo plazo se reemplaza por ciclos cortos de iteración.'],
            ['Basado únicamente en normativa laboral', 'Incorrecto. BANI no se refiere a la normativa, sino a las características del entorno.'],
            ['Exclusivo del sector público', 'Incorrecto. Describe el entorno general de las organizaciones, no solo del sector público.']] },
        { q: 'En entornos BANI, la resolución de problemas en talento humano debe alinearse principalmente con:', c: 1, o: [
            ['Planes rígidos a 5 años', 'Incorrecto. En entornos BANI, los planes rígidos fueron reemplazados por ciclos cortos de iteración.'],
            ['Los Objetivos de Desarrollo Sostenible (ODS)', 'Correcto. Alinear las prácticas de RR. HH. con los ODS responde a las expectativas de impacto social de las nuevas generaciones.'],
            ['La reducción de personal', 'Incorrecto. Reducir personal no es el eje de la resolución de problemas descrita en este tema.'],
            ['La eliminación de la comunicación con los grupos de interés', 'Incorrecto. Es lo contrario: la fase 3 de Prosci exige comunicación alineada con todos los grupos de interés.']] }
    ];
    var qi = 0, qSel = quiz.map(function () { return null; });
    var letters = ['a', 'b', 'c', 'd'];
    function explain(s) { return String(s).replace(/^(Correcto|Incorrecto)\.\s*/, ''); }
    function renderQuiz() {
        var item = quiz[qi], sel = qSel[qi], last = qi === quiz.length - 1;
        $('quiz-title').textContent = 'Pregunta ' + (qi + 1);
        $('quiz-progress').textContent = (qi + 1) + '/' + quiz.length;
        $('quiz-dots').innerHTML = quiz.map(function (x, i) { return '<span class="' + (i === qi ? 'current' : (qSel[i] !== null ? 'answered' : '')) + '"></span>'; }).join('');
        $('quiz-text').textContent = item.q;
        var box = $('quiz-options'); box.innerHTML = '';
        item.o.forEach(function (opt, i) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'quiz-option' + (i === sel ? ' selected' : '');
            b.setAttribute('role', 'radio');
            b.setAttribute('aria-checked', i === sel);
            b.innerHTML = '<span class="quiz-letter">' + letters[i] + '</span><span>' + esc(opt[0]) + '</span>';
            b.addEventListener('click', function () { qSel[qi] = i; $('quiz-message').textContent = ''; renderQuiz(); });
            box.appendChild(b);
        });
        $('quiz-prev').disabled = qi === 0;
        $('quiz-next').innerHTML = last ? '<i class="fa-solid fa-check mr-1"></i> Verificar' : 'Siguiente <i class="fa-solid fa-arrow-right ml-1"></i>';
    }
    function showQuizResults() {
        var score = qSel.reduce(function (s, a, i) { return s + (a === quiz[i].c ? 1 : 0); }, 0);
        $('quiz-score').textContent = score;
        $('quiz-feedback').textContent = score === quiz.length ? '¡Excelente! Dominas el diagnóstico de la desalineación, el enfoque de Prosci y la planeación en entornos BANI.'
            : score >= 3 ? 'Buen trabajo. Repasa en Contenido los temas de las preguntas que fallaste.'
            : 'Te recomendamos revisar de nuevo las tres partes del Contenido antes de continuar.';
        $('quiz-review').innerHTML = quiz.map(function (item, i) {
            var a = qSel[i], ok = a === item.c;
            var h = '<div class="review-item ' + (ok ? 'ok' : 'bad') + '"><p class="review-q"><i class="fa-solid ' + (ok ? 'fa-circle-check' : 'fa-circle-xmark') + ' mr-1" style="color:' + (ok ? '#16a34a' : '#dc2626') + ';"></i>' + (i + 1) + '. ' + esc(item.q) + '</p>';
            h += '<p class="review-line" style="color:' + (ok ? '#166534' : '#991b1b') + ';">Tu respuesta: <strong>' + letters[a] + ') ' + esc(item.o[a][0]) + '</strong> — ' + (ok ? 'Correcto. ' : 'Incorrecto. ') + esc(explain(item.o[a][1])) + '</p>';
            if (!ok) h += '<p class="review-line" style="color:#166534;">Respuesta correcta: <strong>' + letters[item.c] + ') ' + esc(item.o[item.c][0]) + '</strong> — ' + esc(explain(item.o[item.c][1])) + '</p>';
            return h + '</div>';
        }).join('');
        $('quiz-box').classList.add('hidden');
        $('quiz-results').classList.remove('hidden');
        $('quiz-closing').classList.remove('hidden');
    }
    $('quiz-prev').addEventListener('click', function () { if (qi > 0) { qi--; $('quiz-message').textContent = ''; renderQuiz(); } });
    $('quiz-next').addEventListener('click', function () {
        if (qSel[qi] === null) { $('quiz-message').textContent = 'Selecciona una opción para continuar.'; return; }
        if (qi < quiz.length - 1) { qi++; renderQuiz(); return; }
        var miss = [];
        qSel.forEach(function (a, i) { if (a === null) miss.push(i + 1); });
        if (miss.length) { $('quiz-message').textContent = 'Te falta responder: pregunta ' + miss.join(', ') + '.'; return; }
        showQuizResults();
        scrollToEl($('quiz-results'));
    });
    $('quiz-restart').addEventListener('click', function () {
        qi = 0; qSel = quiz.map(function () { return null; });
        $('quiz-message').textContent = '';
        $('quiz-results').classList.add('hidden'); $('quiz-box').classList.remove('hidden');
        $('quiz-closing').classList.add('hidden');
        renderQuiz();
        scrollToEl($('quiz-box'));
    });
    renderQuiz();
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
