/* Interacciones del OVA gthdo-gth-u01-t04. */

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
        // Moodle: si el OVA está en un iframe del mismo dominio, sube la página contenedora hasta el OVA
        try {
            if (window.self !== window.top && window.frameElement) window.frameElement.scrollIntoView({ behavior: 'auto', block: 'start' });
        } catch (e) { /* iframe de otro dominio */ }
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
    links.forEach(function (l) {
        l.addEventListener('click', function (e) { e.preventDefault(); showPane(l.dataset.target); });
    });
    if (mobileNav) mobileNav.addEventListener('change', function () { showPane(mobileNav.value); });

    /* ================= ACORDEÓN ================= */
    root.querySelectorAll('.accordion-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var content = btn.nextElementSibling;
            var icon = btn.querySelector('.fa-chevron-down');
            var open = content.classList.toggle('hidden') === false;
            if (icon) icon.style.transform = open ? 'rotate(180deg)' : '';
            btn.setAttribute('aria-expanded', open);
        });
    });

    /* ================= CONTENIDO POR PESTAÑAS ================= */
    var ctTabs = root.querySelectorAll('.ct-tab');
    var ctPanels = root.querySelectorAll('.ct-panel');
    function showCt(n, focusTab) {
        ctTabs.forEach(function (t) {
            var on = +t.dataset.ct === n;
            t.classList.toggle('active', on);
            t.setAttribute('aria-selected', on);
            t.tabIndex = on ? 0 : -1;
            if (on) { t.classList.add('seen'); if (focusTab) t.focus(); }
        });
        ctPanels.forEach(function (p) { p.classList.toggle('hidden', +p.dataset.panel !== n); });
        var bar = $('ctProgress'); if (bar) bar.style.width = (n / ctTabs.length * 100) + '%';
    }
    ctTabs.forEach(function (t) {
        t.addEventListener('click', function () { showCt(+t.dataset.ct); });
        t.addEventListener('keydown', function (e) {
            var n = +t.dataset.ct, max = ctTabs.length;
            if (e.key === 'ArrowRight') { e.preventDefault(); showCt(n % max + 1, true); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); showCt((n + max - 2) % max + 1, true); }
        });
    });
    root.querySelectorAll('.ct-go').forEach(function (b) {
        b.addEventListener('click', function () { showCt(+b.dataset.go); scrollToEl(root.querySelector('.ct-nav-wrap')); });
    });
    root.querySelectorAll('.ct-to-activity').forEach(function (b) { b.addEventListener('click', function () { showPane('actividad'); }); });
    if (ctTabs.length) showCt(1);

    /* ================= TARJETAS FLIP (toque y teclado) ================= */
    root.querySelectorAll('.flip-card').forEach(function (c) {
        c.addEventListener('click', function () { c.classList.toggle('flipped'); });
        c.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.classList.toggle('flipped'); }
        });
    });

    /* ================= FORMATO DE NÚMEROS (es-CO) ================= */
    function miles(n) { // 11166667 -> "11.166.667"
        var s = String(Math.round(Math.abs(n)));
        return (n < 0 ? '-' : '') + s.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }
    function cop(n) { return '$' + miles(n); }
    function dec2(n) { return (Math.round(n * 100) / 100).toFixed(2).replace('.', ','); }
    function pct(n) { return dec2(n) + ' %'; } // n ya en porcentaje
    function parseNum(str) { var d = String(str).replace(/[^\d]/g, ''); return d === '' ? NaN : parseInt(d, 10); }

    /* ================= LABORATORIO DE COSTOS ================= */
    var FIX = { empleados: 120, turnos: 40, horasDom: 16, recNoc: 0.35, recDom: 0.80, divisor: 240, reemplazo: 4 };
    var FIELDS = [
        { key: 'salario', label: 'Salario mensual promedio (COP)', init: 2500000, min: 1800000, max: 6000000, step: 100000, pre: '$', unit: '', money: true },
        { key: 'horasNoc', label: 'Horas nocturnas por empleado al mes', init: 40, min: 0, max: 120, step: 1, unit: 'h' },
        { key: 'rotacion', label: 'Rotación anual', init: 24, min: 0, max: 60, step: 1, unit: '%' },
        { key: 'admin', label: 'Tiempo de RR. HH. en tareas administrativas repetitivas', init: 70, min: 0, max: 100, step: 1, unit: '%' }
    ];
    var IND = {
        A: { name: 'Recargos sobre la nómina', umbral: 5, strategy: 'Rediseño de turnos' },
        B: { name: 'Rotación sobre la nómina', umbral: 6, strategy: 'Inversión en retención' },
        C: { name: 'Tiempo administrativo', umbral: 60, strategy: 'Automatización de tareas' }
    };
    // Orden de la consigna de la guía
    var STRATS = [
        { id: 'C', name: 'Automatización de tareas', icon: 'fa-robot' },
        { id: 'A', name: 'Rediseño de turnos', icon: 'fa-business-time' },
        { id: 'B', name: 'Inversión en retención', icon: 'fa-user-shield' }
    ];
    var MIN_J = 200, MAX_J = 500;
    var vals = {};
    var strategy = null;
    var verified = false;
    var curStep = 1;

    function resetVals() { FIELDS.forEach(function (f) { vals[f.key] = f.init; }); }
    resetVals();

    function fmtField(f, v) { return f.money ? miles(v) : String(v); }

    function buildInputs() {
        var box = $('labInputs');
        box.innerHTML = FIELDS.map(function (f) {
            return '<div class="edit-card">' +
                '<label for="in_' + f.key + '">' + esc(f.label) + '</label>' +
                '<div class="stepper-ctrl">' +
                '<button type="button" data-dec="' + f.key + '" aria-label="Disminuir ' + esc(f.label) + '">−</button>' +
                '<div class="num-wrap">' + (f.pre ? '<span class="unit pre">' + f.pre + '</span>' : '') +
                '<input id="in_' + f.key + '" type="text" inputmode="numeric" autocomplete="off" data-key="' + f.key + '" value="' + fmtField(f, vals[f.key]) + '">' +
                (f.unit ? '<span class="unit">' + f.unit + '</span>' : '') + '</div>' +
                '<button type="button" data-inc="' + f.key + '" aria-label="Aumentar ' + esc(f.label) + '">+</button>' +
                '</div>' +
                '<span class="edit-range">Rango permitido: ' + (f.money ? cop(f.min) + ' a ' + cop(f.max) : f.min + ' ' + f.unit + ' a ' + f.max + ' ' + f.unit) + '</span>' +
                '</div>';
        }).join('');
        box.querySelectorAll('[data-dec]').forEach(function (b) { b.addEventListener('click', function () { bump(b.dataset.dec, -1); }); });
        box.querySelectorAll('[data-inc]').forEach(function (b) { b.addEventListener('click', function () { bump(b.dataset.inc, 1); }); });
        box.querySelectorAll('input').forEach(function (inp) {
            inp.addEventListener('input', function () {
                // Mientras escribe: si el valor está dentro del rango, recalcula; el ajuste al rango se hace al salir
                var f = getField(inp.dataset.key), n = parseNum(inp.value);
                if (!isNaN(n) && n >= f.min && n <= f.max) { vals[f.key] = n; onDataChange(); }
            });
            inp.addEventListener('change', function () { commit(inp); });
            inp.addEventListener('blur', function () { commit(inp); });
            inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); } });
        });
    }
    function getField(key) { return FIELDS.filter(function (f) { return f.key === key; })[0]; }
    var clampTimer = null;
    function clampMsg(txt) {
        var m = $('labClampMsg'); m.textContent = txt;
        clearTimeout(clampTimer); clampTimer = setTimeout(function () { m.textContent = ''; }, 4500);
    }
    function setVal(f, n, fromTyping) {
        var v = n;
        if (isNaN(v)) { v = vals[f.key]; }
        if (v < f.min) { v = f.min; clampMsg('El valor de "' + f.label + '" estaba por debajo del rango; se ajustó a ' + (f.money ? cop(v) : v + ' ' + f.unit) + '.'); }
        else if (v > f.max) { v = f.max; clampMsg('El valor de "' + f.label + '" superaba el rango; se ajustó a ' + (f.money ? cop(v) : v + ' ' + f.unit) + '.'); }
        var changed = v !== vals[f.key];
        vals[f.key] = v;
        $('in_' + f.key).value = fmtField(f, v);
        if (changed || !fromTyping) onDataChange();
    }
    function commit(inp) { var f = getField(inp.dataset.key); setVal(f, parseNum(inp.value), true); }
    function bump(key, dir) { var f = getField(key); setVal(f, vals[key] + dir * f.step, false); }

    function calc() {
        var s = vals.salario;
        var hora = s / FIX.divisor;
        var nomina = FIX.empleados * s;
        var recargos = FIX.turnos * hora * (vals.horasNoc * FIX.recNoc + FIX.horasDom * FIX.recDom);
        var rotacion = FIX.empleados * (vals.rotacion / 100) * FIX.reemplazo * s;
        var A = recargos / nomina * 100;
        var B = rotacion / (nomina * 12) * 100;
        var C = vals.admin;
        return {
            hora: hora, nomina: nomina, recargos: recargos, rotacion: rotacion,
            ind: { A: A, B: B, C: C },
            pres: { A: A / IND.A.umbral, B: B / IND.B.umbral, C: C / IND.C.umbral }
        };
    }

    function renderCalc() {
        var r = calc();
        $('outHora').textContent = cop(r.hora);
        $('outNomina').textContent = cop(r.nomina);
        $('outRecargos').textContent = cop(r.recargos);
        $('outRotacion').textContent = cop(r.rotacion);
        $('kpiGrid').innerHTML = ['A', 'B', 'C'].map(function (k) {
            var d = IND[k], v = r.ind[k], p = r.pres[k], over = p >= 1 - 1e-9;
            // La barra representa de 0 a 2 veces el umbral; la marca del umbral queda en el 50 %
            var w = Math.min(p / 2, 1) * 100;
            return '<div class="kpi-card' + (over ? ' over' : '') + '">' +
                '<p class="kpi-name"><span class="kpi-letter">' + k + '</span>' + esc(d.name) + '</p>' +
                '<p class="kpi-value">' + pct(v) + '</p>' +
                '<p class="kpi-meta">Umbral: ' + d.umbral + ' %</p>' +
                '<div class="kpi-bar" role="img" aria-label="Presión ' + dec2(p) + '"><div class="kpi-fill" style="width:' + w + '%"></div><span class="kpi-mark" style="left:calc(50% - 1px)"></span></div>' +
                '<p class="kpi-pressure">Presión: ' + dec2(p) + '</p>' +
                '<p class="kpi-strategy">Estrategia asociada: ' + esc(d.strategy) + '</p>' +
                '</div>';
        }).join('');
        $('kpiMini').innerHTML = ['A', 'B', 'C'].map(function (k) {
            return '<span>' + k + ': ' + pct(r.ind[k]) + ' · presión ' + dec2(r.pres[k]) + '</span>';
        }).join('');
        return r;
    }

    function invalidate() {
        // Cualquier cambio después de verificar exige volver a verificar
        if (verified) {
            verified = false;
            $('labFeedback').innerHTML = ''; $('labSummary').innerHTML = '';
            updateStepper();
        }
    }
    function onDataChange() { renderCalc(); invalidate(); }

    /* Estrategias */
    function renderStrategies() {
        var box = $('strategyOptions');
        box.innerHTML = '';
        STRATS.forEach(function (s) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'strategy-opt' + (strategy === s.id ? ' selected' : '');
            b.setAttribute('role', 'radio');
            b.setAttribute('aria-checked', strategy === s.id);
            b.innerHTML = '<i class="fa-solid ' + s.icon + '"></i><span>' + esc(s.name) + '</span><small>Indicador ' + s.id + '</small>';
            b.addEventListener('click', function () { strategy = s.id; renderStrategies(); updateVerifyBtn(); invalidate(); $('labMsg').textContent = ''; });
            box.appendChild(b);
        });
    }

    /* Justificación */
    var just = $('labJust');
    function updateVerifyBtn() {
        var n = just.value.trim().length, raw = just.value.length;
        $('labJustCounter').textContent = raw + '/' + MAX_J;
        $('labJustCounter').style.color = raw >= MAX_J ? '#d97706' : '#6c757d';
        var hint = $('labJustHint');
        if (n < MIN_J) { hint.textContent = 'Faltan ' + (MIN_J - n) + ' caracteres para habilitar Verificar.'; hint.style.color = '#6c757d'; }
        else { hint.textContent = 'Justificación completa.'; hint.style.color = '#166534'; }
        $('labVerify').disabled = !(strategy && n >= MIN_J);
    }
    just.addEventListener('input', function () { updateVerifyBtn(); invalidate(); });

    /* Regla de coherencia (especificación A y mensajes B de la guía) */
    function evaluate(r) {
        var keys = ['A', 'B', 'C'], EPS = 1e-9;
        var maxP = Math.max(r.pres.A, r.pres.B, r.pres.C);
        var top = keys.filter(function (k) { return Math.abs(r.pres[k] - maxP) < EPS; })[0];
        var anyOver = keys.some(function (k) { return r.pres[k] >= 1 - EPS; });
        var s = strategy, ps = r.pres[s];
        var dS = IND[s], dT = IND[top];
        var vS = pct(r.ind[s]), uS = dS.umbral + ' %', vT = pct(r.ind[top]), uT = dT.umbral + ' %';
        // {indicador elegido} como sujeto y {indicador mayor} como referencia
        var nS = 'el indicador ' + s + ' —' + dS.name.toLowerCase() + '—', nT = 'el indicador ' + top + ', ' + dT.name.toLowerCase();
        if (!anyOver) {
            return { cls: 'fb-none', icon: 'fa-circle-info', title: 'Sin presión', text: 'Con estos datos ningún indicador supera su umbral. Ninguna estrategia es urgente: en este escenario la decisión depende de otros criterios, que debes explicar en tu justificación.' };
        }
        if (ps >= 1 - EPS && ps >= maxP - EPS) {
            return { cls: 'fb-ok', icon: 'fa-circle-check', title: 'Coherente', text: 'Tu elección es coherente con los datos: ' + nS + ' es de ' + vS + ', supera su umbral de ' + uS + ' y es la mayor presión del caso. Esta estrategia ataca el costo que más pesa hoy.' };
        }
        if (ps >= 1 - EPS) {
            return { cls: 'fb-partial', icon: 'fa-circle-half-stroke', title: 'Parcialmente coherente', text: 'Tu elección tiene respaldo en los datos (' + nS + ' es de ' + vS + ', por encima de su umbral de ' + uS + '). Sin embargo, la mayor presión del caso es ' + nT + ' (' + vT + ' frente a un umbral de ' + uT + '). Revisa si conviene priorizar esa estrategia.' };
        }
        return { cls: 'fb-bad', icon: 'fa-circle-xmark', title: 'No coherente', text: 'Con estos datos, ' + nS + ' es de ' + vS + ', por debajo de su umbral de ' + uS + ': no es hoy la mayor presión del caso. La mayor presión es ' + nT + ' (' + vT + ' frente a un umbral de ' + uT + '). Revisa tus cálculos o ajusta tu decisión.' };
    }

    var FIXED_PHRASE = 'Recuerda: un buen cálculo no reemplaza la justificación. Defiende tu decisión ante la junta con estos números.';
    var lastResult = null, lastCalc = null;

    function scenarioLines() {
        return [
            'Empleados totales: 120 (40 en turnos nocturnos y dominicales; 16 horas dominicales o festivas por empleado al mes)',
            'Salario mensual promedio: ' + cop(vals.salario),
            'Horas nocturnas por empleado al mes: ' + vals.horasNoc,
            'Rotación anual: ' + vals.rotacion + ' %',
            'Tiempo de RR. HH. en tareas administrativas repetitivas: ' + vals.admin + ' %',
            'Parámetros ficticios: recargo nocturno 35 %, recargo dominical o festivo 80 %, divisor 240, reemplazo = 4 salarios'
        ];
    }
    function resultLines(r) {
        return [
            'Valor de la hora: ' + cop(r.hora),
            'Nómina base mensual: ' + cop(r.nomina),
            'Recargos mensuales: ' + cop(r.recargos),
            'Costo anual de rotación: ' + cop(r.rotacion),
            'Indicador A (recargos sobre la nómina): ' + pct(r.ind.A) + ' · umbral 5 % · presión ' + dec2(r.pres.A),
            'Indicador B (rotación sobre la nómina): ' + pct(r.ind.B) + ' · umbral 6 % · presión ' + dec2(r.pres.B),
            'Indicador C (tiempo administrativo): ' + pct(r.ind.C) + ' · umbral 60 % · presión ' + dec2(r.pres.C)
        ];
    }
    function stratName() { return STRATS.filter(function (s) { return s.id === strategy; })[0].name; }

    function renderVerified() {
        var r = lastCalc, res = lastResult;
        $('labFeedback').className = 'feedback-box ' + res.cls;
        $('labFeedback').innerHTML = '<p class="fb-title"><i class="fa-solid ' + res.icon + '"></i>' + esc(res.title) + '</p><p>' + esc(res.text) + '</p>';
        function block(h, b) { return '<div class="sum-block"><p class="sum-h">' + h + '</p><p class="sum-b">' + b + '</p></div>'; }
        $('labSummary').innerHTML =
            block('Datos del escenario', esc(scenarioLines().join('\n'))) +
            block('Resultados del cálculo', esc(resultLines(r).join('\n'))) +
            block('Estrategia elegida', '<strong>' + esc(stratName()) + '</strong>') +
            block('Justificación', esc(just.value.trim()));
    }

    $('labVerify').addEventListener('click', function () {
        if (!strategy) { $('labMsg').textContent = 'Elige una estrategia de optimización.'; return; }
        if (just.value.trim().length < MIN_J) { $('labMsg').textContent = 'Tu justificación debe tener al menos ' + MIN_J + ' caracteres.'; return; }
        $('labMsg').textContent = '';
        lastCalc = calc();
        lastResult = evaluate(lastCalc);
        verified = true;
        renderVerified();
        goStep(4);
    });

    /* Pasos */
    var stepBtns = root.querySelectorAll('.lab-step');
    function updateStepper() {
        stepBtns.forEach(function (b) {
            var n = +b.dataset.step;
            b.classList.toggle('active', n === curStep);
            b.classList.toggle('done', n < curStep);
            if (n === curStep) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
            if (n === 4) b.disabled = !verified;
        });
        if (!verified && curStep === 4) goStep(3);
    }
    function goStep(n) {
        if (n === 4 && !verified) return;
        curStep = n;
        root.querySelectorAll('.lab-panel').forEach(function (p) { p.classList.toggle('hidden', +p.dataset.panel !== n); });
        updateStepper();
        scrollToEl(root.querySelector('.lab-stepper'));
    }
    stepBtns.forEach(function (b) { b.addEventListener('click', function () { goStep(+b.dataset.step); }); });
    root.querySelectorAll('.lab-go').forEach(function (b) { b.addEventListener('click', function () { goStep(+b.dataset.go); }); });

    $('labReset').addEventListener('click', function () {
        resetVals();
        FIELDS.forEach(function (f) { $('in_' + f.key).value = fmtField(f, vals[f.key]); });
        $('labClampMsg').textContent = '';
        onDataChange();
    });
    $('labAdjust').addEventListener('click', function () { goStep(1); });
    $('labRestart').addEventListener('click', function () {
        resetVals(); strategy = null; verified = false; lastCalc = null; lastResult = null;
        just.value = '';
        buildInputs(); renderStrategies(); renderCalc(); updateVerifyBtn();
        $('labFeedback').innerHTML = ''; $('labSummary').innerHTML = ''; $('labMsg').textContent = ''; $('labCopyMsg').textContent = '';
        goStep(1);
    });

    /* Copiar / exportar (Word y PDF) */
    var copyMsg = $('labCopyMsg'), copyTimer = null;
    function flash(msg) { copyMsg.textContent = msg; clearTimeout(copyTimer); copyTimer = setTimeout(function () { copyMsg.textContent = ''; }, 3500); }
    function plainText() {
        return 'LABORATORIO DE COSTOS — MI ANÁLISIS\nGerencia del Talento Humano · Unidad 1 · Tema 4\n\n' +
            'DATOS DEL ESCENARIO\n' + scenarioLines().map(function (l) { return '- ' + l; }).join('\n') + '\n\n' +
            'RESULTADOS DEL CÁLCULO\n' + resultLines(lastCalc).map(function (l) { return '- ' + l; }).join('\n') + '\n\n' +
            'ESTRATEGIA ELEGIDA\n' + stratName() + '\n\n' +
            'JUSTIFICACIÓN\n' + just.value.trim() + '\n\n' +
            'RETROALIMENTACIÓN: ' + lastResult.title + '\n' + lastResult.text + '\n\n' + FIXED_PHRASE + '\n';
    }
    $('labCopy').addEventListener('click', function () {
        if (!verified) return;
        var txt = plainText();
        var fallback = function () {
            var ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', '');
            ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); flash('Análisis copiado al portapapeles.'); } catch (e) { flash('No se pudo copiar automáticamente.'); }
            document.body.removeChild(ta);
        };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(function () { flash('Análisis copiado al portapapeles.'); }, fallback);
        else fallback();
    });
    function download(name, content, type) {
        var blob = content instanceof Blob ? content : new Blob([content], { type: type });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = name;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
    }
    $('labWord').addEventListener('click', function () {
        if (!verified) return;
        var f = 'font-family:Poppins,Arial,sans-serif;';
        function ul(lines) { return '<ul style="' + f + '">' + lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>'; }
        var html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>Laboratorio de costos</title></head><body>' +
            '<h1 style="color:#569151;' + f + '">Laboratorio de costos — Mi análisis</h1>' +
            '<p style="color:#6c757d;' + f + '">Gerencia del Talento Humano · Unidad 1 · Tema 4</p>' +
            '<h2 style="color:#3d6a3a;' + f + '">Datos del escenario</h2>' + ul(scenarioLines()) +
            '<h2 style="color:#3d6a3a;' + f + '">Resultados del cálculo</h2>' + ul(resultLines(lastCalc)) +
            '<h2 style="color:#3d6a3a;' + f + '">Estrategia elegida</h2><p style="' + f + '"><b>' + esc(stratName()) + '</b></p>' +
            '<h2 style="color:#3d6a3a;' + f + '">Justificación</h2><p style="' + f + 'word-wrap:break-word;">' + esc(just.value.trim()).replace(/\n/g, '<br>') + '</p>' +
            '<h2 style="color:#3d6a3a;' + f + '">Retroalimentación: ' + esc(lastResult.title) + '</h2><p style="' + f + '">' + esc(lastResult.text) + '</p>' +
            '<p style="' + f + 'font-style:italic;">' + esc(FIXED_PHRASE) + '</p></body></html>';
        download('Laboratorio_de_costos.doc', '﻿' + html, 'application/msword');
        flash('Archivo Word exportado.');
    });
    $('labPdf').addEventListener('click', function () {
        if (!verified || !window.OvaPDF) return;
        var G = '#3d6a3a', T = '#374151', MUT = '#6c757d';
        var blocks = [
            { text: 'Laboratorio de costos — Mi análisis', size: 17, bold: true, color: '#569151', after: 2 },
            { text: 'Gerencia del Talento Humano · Unidad 1 · Tema 4', size: 9, color: MUT, after: 10 },
            { line: true, after: 10 },
            { text: 'Datos del escenario', size: 12, bold: true, color: G, after: 4 }
        ];
        scenarioLines().forEach(function (l) { blocks.push({ text: '• ' + l, size: 10, color: T, indent: 8, after: 2 }); });
        blocks.push({ text: 'Resultados del cálculo', size: 12, bold: true, color: G, before: 10, after: 4 });
        resultLines(lastCalc).forEach(function (l) { blocks.push({ text: '• ' + l, size: 10, color: T, indent: 8, after: 2 }); });
        blocks.push({ text: 'Estrategia elegida', size: 12, bold: true, color: G, before: 10, after: 2 });
        blocks.push({ text: stratName(), size: 10.5, bold: true, color: T, after: 4 });
        blocks.push({ text: 'Justificación', size: 12, bold: true, color: G, before: 8, after: 2 });
        blocks.push({ text: just.value.trim(), size: 10.5, color: T, after: 4 });
        blocks.push({ text: 'Retroalimentación: ' + lastResult.title, size: 12, bold: true, color: G, before: 8, after: 2 });
        blocks.push({ text: lastResult.text, size: 10.5, color: T, after: 6 });
        blocks.push({ text: FIXED_PHRASE, size: 10, color: '#0c7b8a', after: 4 });
        var blob = window.OvaPDF.build(blocks, { title: 'Laboratorio de costos — Mi análisis', footer: 'CINTIA — Universidad de Córdoba' });
        download('Laboratorio_de_costos.pdf', blob, 'application/pdf');
        flash('Archivo PDF exportado.');
    });

    buildInputs(); renderStrategies(); renderCalc(); updateVerifyBtn(); updateStepper();

    /* ================= AUTOEVALUACIÓN ================= */
    var quiz = [
        { q: "En la curva de madurez de People Analytics, el nivel que responde a '¿qué podría pasar?' es:", c: 2, o: [
            ['Descriptivo', "Incorrecto. El nivel descriptivo responde a '¿qué pasó?' con métricas básicas como rotación y ausentismo."],
            ['Diagnóstico', "Incorrecto. El nivel de diagnóstico responde a '¿por qué pasó?' con benchmarking y tableros de KPIs."],
            ['Predictivo', 'Correcto. El análisis predictivo usa modelos estadísticos para anticipar, por ejemplo, la salida de talentos críticos.'],
            ['Prescriptivo', "Incorrecto. El nivel prescriptivo responde a '¿cómo podemos hacer que suceda?' con acciones concretas basadas en IA."]] },
        { q: 'El nivel de madurez analítica que sugiere acciones concretas basadas en IA se llama:', c: 3, o: [
            ['Descriptivo', 'Incorrecto. Describe lo que ya pasó; no sugiere acciones.'],
            ['Diagnóstico', 'Incorrecto. Explica por qué pasó algo, pero no recomienda qué hacer.'],
            ['Predictivo', 'Incorrecto. Anticipa lo que podría pasar, pero el siguiente nivel es el que recomienda la acción.'],
            ['Prescriptivo', 'Correcto. Es el nivel más avanzado: no solo anticipa, sino que recomienda la acción a tomar.']] },
        { q: 'El marco normativo laboral vigente en Colombia impacta la gestión de costos, entre otros aspectos, mediante:', c: 1, o: [
            ['La eliminación de todos los recargos nocturnos', 'Incorrecto. El contenido señala un ajuste del inicio de la jornada nocturna, no la eliminación de los recargos.'],
            ['El ajuste del inicio de la jornada nocturna y el incremento de recargos dominicales', 'Correcto. Estos cambios elevan el costo laboral y exigen una planificación de turnos más rigurosa.'],
            ['La eliminación del contrato indefinido', 'Incorrecto. Al contrario: el contrato indefinido se favorece como regla general frente a la contratación temporal.'],
            ['La reducción del salario mínimo', 'Incorrecto. No es uno de los puntos clave que señala el contenido.']] },
        { q: 'El uso de sistemas HCM y automatización por IA en RR. HH. busca principalmente:', c: 1, o: [
            ['Eliminar por completo el área de talento humano', 'Incorrecto. Busca liberar tiempo del área, no eliminarla.'],
            ['Liberar tiempo de tareas administrativas repetitivas para enfocarse en actividades de alto valor', 'Correcto. La automatización redirige el esfuerzo humano hacia liderazgo, cultura e innovación.'],
            ['Aumentar el número de reportes manuales', 'Incorrecto. La automatización reduce el trabajo manual repetitivo.'],
            ['Sustituir el cálculo del ROI', 'Incorrecto. El ROI sigue siendo la herramienta para justificar iniciativas; la automatización no lo reemplaza.']] },
        { q: 'El ROI de capacitación es una métrica que permite:', c: 1, o: [
            ['Medir exclusivamente la satisfacción del cliente externo', 'Incorrecto. El ROI mide el retorno financiero de una inversión, no la satisfacción del cliente.'],
            ['Justificar inversiones en talento humano ante la junta directiva con evidencia financiera', 'Correcto. Convierte la inversión en personas en un argumento financiero, no solo en un gasto.'],
            ['Calcular la jornada laboral nocturna', 'Incorrecto. La jornada nocturna se rige por la norma laboral, no por el ROI.'],
            ['Sustituir la evaluación de desempeño', 'Incorrecto. Son herramientas distintas con propósitos distintos.']] }
    ];
    var qi = 0;
    var qSel = quiz.map(function () { return null; }); // sin calificar hasta Verificar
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
            b.setAttribute('aria-pressed', i === sel);
            b.innerHTML = letters[i] + ') ' + esc(opt[0]);
            b.addEventListener('click', function () { qSel[qi] = i; $('quiz-message').textContent = ''; renderQuiz(); });
            box.appendChild(b);
        });
        $('quiz-prev').disabled = qi === 0;
        $('quiz-next').innerHTML = last ? '<i class="fa-solid fa-check mr-1"></i> Verificar' : 'Siguiente <i class="fa-solid fa-arrow-right ml-1"></i>';
    }
    function showQuizResults() {
        var score = qSel.reduce(function (s, a, i) { return s + (a === quiz[i].c ? 1 : 0); }, 0);
        $('quiz-score').textContent = score;
        $('quiz-feedback').textContent = score === quiz.length ? '¡Excelente! Dominas People Analytics, el impacto de los costos laborales y el ROI del capital humano.'
            : score >= 3 ? 'Buen trabajo. Repasa en el acordeón de Contenido las partes donde tuviste dudas.'
            : 'Te recomendamos revisar de nuevo los niveles de madurez y las tres partes del Contenido antes de continuar.';
        $('quiz-review').innerHTML = quiz.map(function (item, i) {
            var a = qSel[i], ok = a === item.c;
            var html = '<div class="p-3 rounded-lg" style="background: var(--surface); border: 1px solid ' + (ok ? '#86efac' : '#fca5a5') + ';">' +
                '<p class="text-sm font-bold m-0" style="color: var(--heading);"><span style="color:' + (ok ? '#16a34a' : '#dc2626') + ';"><i class="fa-solid ' + (ok ? 'fa-circle-check' : 'fa-circle-xmark') + ' mr-1"></i></span>' + (i + 1) + '. ' + esc(item.q) + '</p>';
            if (!ok) html += '<p class="review-line" style="color:#991b1b;">Tu respuesta: <strong>' + letters[a] + ') ' + esc(item.o[a][0]) + '</strong> — ' + esc(explain(item.o[a][1])) + '</p>';
            html += '<p class="review-line" style="color:#166534;">Respuesta correcta: <strong>' + letters[item.c] + ') ' + esc(item.o[item.c][0]) + '</strong></p>' +
                '<p class="review-line" style="color: var(--text);">' + esc(explain(item.o[item.c][1])) + '</p></div>';
            return html;
        }).join('');
        $('quiz-box').classList.add('hidden');
        $('quiz-results').classList.remove('hidden');
        $('quiz-closing').classList.remove('hidden'); // Cierre del tema: solo al verificar
    }
    $('quiz-prev').addEventListener('click', function () { if (qi > 0) { qi--; $('quiz-message').textContent = ''; renderQuiz(); } });
    $('quiz-next').addEventListener('click', function () {
        if (qSel[qi] === null) { $('quiz-message').textContent = 'Selecciona una opción para continuar.'; return; }
        if (qi < quiz.length - 1) { qi++; renderQuiz(); return; }
        var miss = qSel.map(function (a, i) { return a === null ? i + 1 : null; }).filter(function (x) { return x !== null; });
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
