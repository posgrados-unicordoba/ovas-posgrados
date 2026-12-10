/* Interacciones del OVA gthdo-gth-u01-t03. */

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

(function () {
    'use strict';
    var root = document.getElementById('ova-embed');
    if (!root) return;
    var $ = function (id) { return document.getElementById(id); };
    var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
    var fmt = function (x) { return x.toLocaleString('es-CO'); };

    /* ================= NAVEGACIÓN ================= */
    var links = root.querySelectorAll('.sidebar-link');
    var panes = root.querySelectorAll('.content-pane');
    var mobileNav = $('mobile-nav');
    function goTop() {
        try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); }
        document.documentElement.scrollTop = 0; document.body.scrollTop = 0;
        // Moodle: si el OVA está embebido en un iframe, también sube la página contenedora hasta el OVA
        try {
            if (window.self !== window.top && window.frameElement) window.frameElement.scrollIntoView({ behavior: 'auto', block: 'start' });
        } catch (e) { /* iframe de otro dominio */ }
    }
    function scrollToEl(el) { if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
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
            var icon = btn.querySelector('.fa-chevron-down');
            var open = content.classList.toggle('hidden') === false;
            if (icon) icon.style.transform = open ? 'rotate(180deg)' : '';
            btn.setAttribute('aria-expanded', open);
        });
    });

    /* ================= TARJETAS FLIP (toque en móvil) ================= */
    root.querySelectorAll('.flip-card').forEach(function (c) {
        c.setAttribute('tabindex', '0');
        c.addEventListener('click', function () { c.classList.toggle('flipped'); });
        c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.classList.toggle('flipped'); } });
    });

    /* ================= CADENA DE HESKETT (contenido) ================= */
    var CHAIN = [
        { name: 'Calidad interna', icon: 'fa-gears', base: true,
          text: 'Es el eslabón fundamental. Si el sistema de gestión humana proporciona una selección adecuada, capacitación de calidad, herramientas de apoyo efectivas y reconocimiento genuino, se pone en marcha toda la cadena.' },
        { name: 'Satisfacción del empleado', icon: 'fa-face-smile',
          text: 'Cuando la calidad interna es sólida, los empleados están más satisfechos: se sienten valorados y respaldados como \'clientes internos\' de la organización.' },
        { name: 'Productividad y valor del servicio', icon: 'fa-hand-holding-heart',
          text: 'Los empleados satisfechos son más productivos, y esa productividad se convierte en el valor que el cliente percibe en el servicio.' },
        { name: 'Satisfacción del cliente', icon: 'fa-face-grin-stars',
          text: 'La satisfacción del cliente proviene del valor percibido del servicio que recibe.' },
        { name: 'Lealtad del cliente', icon: 'fa-heart',
          text: 'La lealtad es el resultado de la satisfacción del cliente: un cliente satisfecho vuelve y recomienda.' },
        { name: 'Resultados financieros', icon: 'fa-sack-dollar',
          text: 'Los resultados financieros superiores y el crecimiento organizacional están impulsados por la lealtad del cliente.' }
    ];
    var chainBox = $('chainExplore'), chainDetail = $('chainDetail');
    function renderChainDetail(i) {
        chainBox.querySelectorAll('.chain-link').forEach(function (b, j) { b.classList.toggle('active', i === j); b.setAttribute('aria-selected', i === j); });
        chainDetail.innerHTML = '<h4><span style="color:#6c757d;font-weight:600;">Eslabón ' + (i + 1) + ' de 6 · </span>' + esc(CHAIN[i].name) + '</h4><p>' + esc(CHAIN[i].text) + '</p>';
    }
    chainBox.innerHTML = CHAIN.map(function (c, i) {
        return '<button type="button" role="tab" class="chain-link' + (c.base ? ' base' : '') + '" data-chain="' + i + '"><span class="cl-ico"><i class="fa-solid ' + c.icon + '"></i></span><span>' + esc(c.name) + '</span></button>';
    }).join('');
    chainBox.addEventListener('click', function (e) { var b = e.target.closest('[data-chain]'); if (b) renderChainDetail(+b.dataset.chain); });
    renderChainDetail(0);

    /* =====================================================================
       ACTIVIDAD: MAPEA LA JORNADA DEL COLABORADOR
       ===================================================================== */
    var STAGES = [
        { name: 'Atracción', icon: 'fa-bullhorn', iq: false, area: 'EVP y marca empleadora',
          desc: 'La empresa se da a conocer como empleadora y comunica su propuesta de valor.',
          q: '¿Qué tanto influye lo que la empresa promete como empleadora en el tipo de personas que llegan a servir al cliente?' },
        { name: 'Selección', icon: 'fa-user-check', iq: true, area: 'Selección adecuada',
          desc: 'Se elige a las personas con el perfil que el servicio requiere.',
          q: '¿Qué pasa con el cliente si se elige a personas sin el perfil de servicio?' },
        { name: 'Onboarding', icon: 'fa-toolbox', iq: true, area: 'Herramientas de apoyo efectivas',
          desc: 'El nuevo colaborador recibe herramientas, contexto y acompañamiento para empezar.',
          q: '¿Cómo afecta al cliente que un colaborador nuevo no tenga las herramientas para atenderlo bien?' },
        { name: 'Desarrollo', icon: 'fa-graduation-cap', iq: true, area: 'Capacitación de calidad',
          desc: 'El colaborador se capacita y crece profesionalmente.',
          q: '¿Qué diferencia percibe el cliente entre un equipo que se capacita y uno que no?' },
        { name: 'Reconocimiento', icon: 'fa-award', iq: true, area: 'Reconocimiento genuino',
          desc: 'La organización valora de forma genuina el aporte de cada persona.',
          q: '¿Cómo se refleja en el trato al cliente que el colaborador se sienta valorado?' },
        { name: 'Offboarding', icon: 'fa-door-open', iq: false, area: 'Experiencia del colaborador, último punto de contacto',
          desc: 'El colaborador se retira de la organización y cierra su ciclo.',
          q: '¿Qué efecto tiene en la marca empleadora y en quienes siguen en la empresa la forma en que se despide a una persona?' }
    ];
    var RATE_LABEL = { 1: 'Muy bajo', 2: 'Bajo', 3: 'Medio', 4: 'Alto', 5: 'Muy alto' };
    var MIN_J = 100, MAX_J = 250, MIN_R = 500, MAX_R = 1000;
    var MSG = {
        low: 'El modelo de Heskett ubica esta etapa en la calidad interna, el eslabón fundamental de la cadena. Revisa tu justificación: ¿qué efecto tendría en el cliente que esta etapa falle?',
        match: 'Tu mapa coincide con el modelo: la calidad interna es la base de la satisfacción del empleado, de su productividad y, finalmente, de la lealtad del cliente.',
        outHigh: 'Calificaste muy alto una etapa fuera de la calidad interna. Estas etapas importan por la marca empleadora y la experiencia, pero el modelo destaca como base la selección, las herramientas, la capacitación y el reconocimiento.',
        own: 'Tu mapa tiene una lectura propia. Contrástala en la reflexión con el modelo de Heskett.',
        allEqual: 'Calificaste todas las etapas igual. El ejercicio busca que priorices: cambia al menos una calificación para identificar tus momentos de la verdad.'
    };

    var rating, just, open, verified, finished, view;
    function resetState() {
        rating = STAGES.map(function () { return 0; });
        just = STAGES.map(function () { return ''; });
        open = 0; verified = false; finished = false; view = 'route';
    }
    resetState();

    /* ---------- guardado automático en este dispositivo ----------
       Si el estudiante recarga la página, cambia de pestaña en Moodle o el celular cierra el navegador,
       al volver encuentra su avance. Solo queda en este navegador: no se comparte ni lo ve el docente. */
    var SAVE_KEY = 'ova_ghth_u1_t3_ruta_v1', saveTimer = null;
    function save() {
        clearTimeout(saveTimer);
        try {
            var any = rating.some(function (v) { return v > 0; }) || just.some(function (t) { return t.trim(); }) || $('reflectInput').value.trim();
            if (!any) { localStorage.removeItem(SAVE_KEY); return; }
            localStorage.setItem(SAVE_KEY, JSON.stringify({ v: 1, rating: rating, just: just, open: open, verified: verified, finished: finished, view: view, reflect: $('reflectInput').value }));
        } catch (e) { /* almacenamiento no disponible: la actividad funciona igual, sin guardado */ }
    }
    function saveSoon() { clearTimeout(saveTimer); saveTimer = setTimeout(save, 400); }
    function clearSaved() { clearTimeout(saveTimer); try { localStorage.removeItem(SAVE_KEY); } catch (e) { } }
    function restore() {
        try {
            var d = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
            if (!d || d.v !== 1 || !Array.isArray(d.rating) || d.rating.length !== STAGES.length) return false;
            rating = d.rating.map(function (v) { v = +v; return v >= 1 && v <= 5 ? v : 0; });
            just = d.just.map(function (t) { return String(t || '').slice(0, MAX_J); });
            open = (typeof d.open === 'number' && d.open >= -1 && d.open < STAGES.length) ? d.open : -1;
            $('reflectInput').value = String(d.reflect || '').slice(0, MAX_R);
            verified = !!d.verified && allOk();
            finished = verified && !!d.finished && $('reflectInput').value.trim().length >= MIN_R;
            view = verified && d.view === 'reflect' ? 'reflect' : 'route';
            if (open >= 0 && !unlocked(open)) open = firstPending();
            return true;
        } catch (e) { return false; }
    }
    window.addEventListener('pagehide', save);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') save(); });

    // Frases de inicio para la justificación: se insertan con un toque y no cuentan para el mínimo de caracteres
    var STARTERS = ['Esta etapa impacta al cliente porque', 'Si esta etapa falla, el cliente', 'Cuando se hace bien, el cliente percibe'];
    function effLen(t) {
        var x = String(t);
        STARTERS.forEach(function (f) { x = x.split(f).join(''); });
        return x.replace(/\s+/g, ' ').trim().length;
    }
    function jLen(i) { return effLen(just[i]); }
    function stageOk(i) { return rating[i] > 0 && jLen(i) >= MIN_J && just[i].length <= MAX_J; }
    function doneCount() { return STAGES.filter(function (s, i) { return stageOk(i); }).length; }
    function allOk() { return doneCount() === STAGES.length; }
    // Las paradas se desbloquean en orden: una parada se abre cuando las anteriores están completas
    function unlocked(i) { for (var k = 0; k < i; k++) if (!stageOk(k)) return false; return true; }
    function firstPending() { for (var k = 0; k < STAGES.length; k++) if (!stageOk(k)) return k; return -1; }
    function stateLabel(i) {
        if (stageOk(i)) return 'Completa';
        if (!unlocked(i)) return 'Bloqueada';
        return rating[i] === 0 && jLen(i) === 0 ? 'Por recorrer' : (rating[i] === 0 ? 'Falta calificar' : 'Falta justificar');
    }
    function scoreClass(v) { return v <= 2 ? 'sc-low' : (v === 3 ? 'sc-mid' : 'sc-high'); }
    function scrollIntoViewIfNeeded(el, block) {
        var r = el.getBoundingClientRect();
        if (r.top < 0 || r.top > window.innerHeight * 0.45) el.scrollIntoView({ behavior: 'smooth', block: block || 'start' });
    }

    /* ---------- la ruta ---------- */
    var routeEl = $('route');
    function panelHTML(i) {
        var s = STAGES[i];
        var rates = [1, 2, 3, 4, 5].map(function (v) {
            return '<button type="button" class="rate-btn" data-rate="' + v + '" aria-pressed="false" aria-label="Calificar ' + esc(s.name) + ' con ' + v + ' (' + RATE_LABEL[v] + ')"><span class="rv">' + v + '</span><span class="rl">' + RATE_LABEL[v] + '</span></button>';
        }).join('');
        return '<div class="stop-panel" id="stopPanel">' +
            '<p class="dc-desc m-0">' + esc(s.desc) + '</p>' +
            '<div class="j-question mt-3"><i class="fa-solid fa-circle-question mr-1"></i><strong>Pregunta guía:</strong> ' + esc(s.q) + '</div>' +
            '<p class="dc-ask">Impacto potencial en la satisfacción del cliente externo</p>' +
            '<div class="rate-row" role="group" aria-label="Calificación de ' + esc(s.name) + '">' + rates + '</div>' +
            '<div class="field-panel" id="jPanel">' +
                '<label for="jText" class="text-xs font-bold uppercase tracking-wide" style="color:#6c757d;">Justificación</label>' +
                '<textarea id="jText" rows="3" maxlength="' + MAX_J + '" class="mt-2 w-full rounded-lg p-3 text-sm" style="border:1px solid var(--line);background:var(--surface);" placeholder="¿Por qué le das esta calificación? Responde a la pregunta guía."></textarea>' +
                '<div class="counter-bar"><span id="jBar"></span></div>' +
                '<div class="flex justify-between gap-2 mt-1"><span id="jHint" class="text-xs" style="color:#6c757d;">Mínimo 100 caracteres</span><span id="jCount" class="text-xs" style="color:#6c757d;">0/250</span></div>' +
                '<p class="starter-label">¿No sabes cómo empezar? Toca una frase:</p>' +
                '<div class="starters" role="group" aria-label="Frases de inicio">' + STARTERS.map(function (f, k) {
                    return '<button type="button" class="starter" data-starter="' + k + '"><i class="fa-solid fa-plus"></i> ' + esc(f) + '…</button>';
                }).join('') + '</div>' +
            '</div>' +
            '<div id="stopMsg" class="mt-3" role="status" aria-live="polite"></div>' +
            '<div class="stop-actions">' +
                (verified ? '' : '<button type="button" class="btn-main" id="saveStop"><i class="fa-solid fa-location-dot mr-1"></i> ' + (i < STAGES.length - 1 ? 'Guardar parada y continuar' : 'Guardar parada y llegar a la meta') + '</button>') +
            '</div>' +
        '</div>';
    }
    function renderRoute() {
        routeEl.innerHTML = STAGES.map(function (s, i) {
            return '<div class="stop" id="stop' + i + '">' +
                '<button type="button" class="stop-head" data-open="' + i + '" aria-controls="stopPanel">' +
                    '<span class="stop-node"><i class="fa-solid ' + s.icon + '"></i></span>' +
                    '<span class="stop-text"><span class="st-main"><span class="stop-num">Parada ' + (i + 1) + '</span><span class="stop-name">' + esc(s.name) + '</span></span>' +
                    '<span class="stop-state" id="stopState' + i + '"></span></span>' +
                '</button>' +
                (i === open ? panelHTML(i) : '') +
            '</div>';
        }).join('');
        if (open >= 0) $('jText').value = just[open];
        updateRoute();
    }
    // Actualiza estados sin volver a dibujar la parada abierta (no se pierde el foco del cuadro de texto)
    function updateRoute() {
        STAGES.forEach(function (s, i) {
            var st = $('stop' + i), ok = stageOk(i), un = unlocked(i);
            st.classList.toggle('complete', ok);
            st.classList.toggle('locked', !un);
            st.classList.toggle('open', i === open);
            st.classList.toggle('partial', !ok && un && (rating[i] > 0 || jLen(i) > 0));
            var head = st.querySelector('.stop-head');
            head.disabled = !un;
            head.setAttribute('aria-expanded', i === open);
            var lbl = stateLabel(i);
            $('stopState' + i).innerHTML = ok ? '<span class="ss-score">' + rating[i] + '/5</span><i class="fa-solid fa-circle-check"></i>'
                : (!un ? '<i class="fa-solid fa-lock"></i> ' + lbl : (rating[i] ? '<span class="ss-score">' + rating[i] + '/5</span> ' : '') + lbl);
        });
        if (open >= 0) updatePanel();
        var dc = doneCount();
        $('rpDone').textContent = dc;
        $('rpBar').style.width = (dc / 6 * 100) + '%';
        renderGoal();
    }
    function updatePanel() {
        var i = open, n = jLen(i), raw = just[i].length, p = $('stopPanel');
        p.querySelectorAll('.rate-btn').forEach(function (b) {
            var sel = +b.dataset.rate === rating[i];
            b.classList.toggle('selected', sel); b.setAttribute('aria-pressed', sel); b.disabled = verified;
        });
        p.querySelectorAll('.starter').forEach(function (b) { b.disabled = verified; });
        $('jText').readOnly = verified;
        $('jCount').textContent = raw + '/' + MAX_J;
        var bar = $('jBar');
        bar.style.width = Math.min(100, raw / MAX_J * 100) + '%';
        bar.style.background = n >= MIN_J ? '#16a34a' : '#d97706';
        var hint = $('jHint'), usedStarter = STARTERS.some(function (f) { return just[i].indexOf(f) >= 0; });
        hint.textContent = n >= MIN_J ? '✓ Extensión suficiente' : (n === 0 && !usedStarter ? 'Mínimo 100 caracteres' : 'Te faltan ' + (MIN_J - n) + ' caracteres (mínimo 100' + (usedStarter ? ', sin contar la frase de inicio' : '') + ')');
        hint.style.color = n >= MIN_J ? '#16a34a' : '#6c757d';
        if (verified) $('stopMsg').innerHTML = '<div class="notice info"><i class="fa-solid fa-lock mr-1"></i>Tu mapa ya fue verificado. Para cambiar una calificación, presiona <strong>Ajustar calificaciones</strong> en el resultado.</div>';
    }
    function openStop(i, scroll) {
        open = i;
        renderRoute(); save();
        if (scroll && i >= 0) scrollIntoViewIfNeeded($('stop' + i));
    }

    /* ---------- la meta ---------- */
    function renderGoal() {
        var dc = doneCount(), ok = allOk();
        $('routeGoal').classList.toggle('ready', ok);
        $('routeGoal').classList.toggle('reached', verified);
        $('goalSub').innerHTML = verified ? '¡Llegaste! Tu cadena y la comparación con el modelo están abajo.'
            : (ok ? 'Recorriste las 6 paradas. Presiona <strong>Verificar</strong> para construir tu cadena y compararla con el modelo de Heskett.'
                  : 'Completa las 6 paradas para verificar tu mapa (te faltan ' + (6 - dc) + ').');
        $('verifyMap').disabled = !ok;
        $('goalBar').classList.toggle('hidden', verified);
        if (!ok || verified) { $('verifyMsg').innerHTML = ''; delete $('verifyMsg').dataset.warn; }
        // La reflexión se muestra en su propia vista (botón Siguiente) para que la actividad no se vea tan larga
        var inReflect = verified && view === 'reflect';
        $('route').classList.toggle('hidden', inReflect);
        $('routeGoal').classList.toggle('hidden', inReflect);
        $('chainResult').classList.toggle('hidden', !verified || inReflect);
        $('reflectCard').classList.toggle('hidden', !inReflect);
        renderReflect();
    }

    /* ---------- resultado ---------- */
    function evaluate() {
        var iqIdx = [], msgs = [];
        STAGES.forEach(function (s, i) { if (s.iq) iqIdx.push(i); });
        // Regla 1: cada etapa de calidad interna calificada 1 o 2
        iqIdx.forEach(function (i) { if (rating[i] <= 2) msgs.push({ cls: 'bad', stage: i, text: MSG.low }); });
        // Regla 2: las 4 etapas de calidad interna calificadas 4 o 5
        if (iqIdx.every(function (i) { return rating[i] >= 4; })) msgs.push({ cls: 'ok', text: MSG.match });
        // Regla 3: atracción u offboarding con 5 y alguna de calidad interna con 3 o menos
        var outFive = STAGES.some(function (s, i) { return !s.iq && rating[i] === 5; });
        if (outFive && iqIdx.some(function (i) { return rating[i] <= 3; })) msgs.push({ cls: 'warn', text: MSG.outHigh });
        // Regla 4: ninguna de las anteriores
        if (!msgs.length) msgs.push({ cls: 'info', text: MSG.own });
        // Momentos de la verdad: hasta 3 etapas con la calificación más alta (empates en orden de la jornada)
        var order = STAGES.map(function (s, i) { return i; }).sort(function (a, b) { return rating[b] - rating[a] || a - b; });
        return { iqIdx: iqIdx, msgs: msgs, moments: order.slice(0, 3) };
    }
    // Gráfica de barras: una barra por etapa; las 4 etapas de calidad interna quedan agrupadas en una franja
    function renderBars() {
        var row = function (i) {
            var s = STAGES[i], v = rating[i], cls = s.iq ? (v <= 2 ? 'low' : 'iq') : 'out';
            return '<div class="bar-row"><div class="br-label"><i class="fa-solid ' + s.icon + '"></i><span><strong>' + esc(s.name) + '</strong><small>' + esc(s.area) + '</small></span></div>' +
                '<div class="br-track" role="img" aria-label="' + esc(s.name) + ': ' + v + ' de 5"><span class="br-fill ' + cls + '" style="width:' + (v / 5 * 100) + '%"></span></div>' +
                '<span class="br-val ' + scoreClass(v) + '">' + v + '/5</span></div>';
        };
        var iq = [], h = '';
        STAGES.forEach(function (s, i) { if (s.iq) iq.push(i); });
        STAGES.forEach(function (s, i) {
            if (s.iq && i === iq[0]) h += '<div class="bar-band"><p class="bb-title"><i class="fa-solid fa-gears"></i> Calidad interna · el eslabón base según Heskett</p>';
            h += row(i);
            if (s.iq && i === iq[iq.length - 1]) h += '</div>';
        });
        return h + '<p class="bar-legend"><span><i class="lg iq"></i>Calidad interna</span><span><i class="lg low"></i>Calidad interna con 1 o 2</span><span><i class="lg out"></i>Fuera de la calidad interna</span></p>';
    }
    function msgLabel(m) { return m.stage !== undefined ? '<strong>' + esc(STAGES[m.stage].name) + ' (' + rating[m.stage] + '/5).</strong> ' : ''; }
    function msgIcon(cls) { return { bad: 'fa-triangle-exclamation', ok: 'fa-circle-check', warn: 'fa-circle-exclamation', info: 'fa-compass' }[cls]; }
    function renderChainResult() {
        var ev = evaluate();
        $('chainResultLinks').innerHTML = CHAIN.map(function (c) {
            return '<div class="chain-link' + (c.base ? ' base' : '') + '"><span class="cl-ico"><i class="fa-solid ' + c.icon + '"></i></span><span>' + esc(c.name) + '</span></div>';
        }).join('');
        $('chainMini').innerHTML = CHAIN.map(function (c, k) {
            return '<span class="cm-link' + (c.base ? ' base' : '') + '">' + esc(c.name) + '</span>' + (k < CHAIN.length - 1 ? '<i class="fa-solid fa-arrow-right cm-arrow" aria-hidden="true"></i>' : '');
        }).join('');
        $('cmpBars').innerHTML = renderBars();
        $('moments').innerHTML = ev.moments.map(function (i, k) {
            return '<div class="moment"><div class="m-head"><span class="m-name"><i class="fa-solid ' + STAGES[i].icon + ' mr-1" style="color:#d97706;"></i>' + (k + 1) + '. ' + esc(STAGES[i].name) + '</span><span class="m-score">' + rating[i] + '/5 · ' + RATE_LABEL[rating[i]] + '</span></div>' +
                '<p><em>"' + esc(just[i].trim()) + '"</em></p></div>';
        }).join('');
        $('cmpMsgs').innerHTML = ev.msgs.map(function (m) {
            return '<div class="notice ' + m.cls + '"><i class="fa-solid ' + msgIcon(m.cls) + ' mr-1"></i>' + msgLabel(m) + esc(m.text) + '</div>';
        }).join('');
    }

    /* ---------- reflexión ---------- */
    var reflect = $('reflectInput');
    function renderReflect() {
        $('reflectWrap').classList.toggle('hidden', finished);
        $('actResults').classList.toggle('hidden', !finished);
        updateReflectCounter();
    }
    function updateReflectCounter() {
        var n = reflect.value.length, t = reflect.value.trim().length;
        $('reflectCounter').textContent = fmt(n) + '/1.000 caracteres';
        var bar = $('reflectBar');
        bar.style.width = Math.min(100, n / MAX_R * 100) + '%';
        bar.style.background = t >= MIN_R ? '#16a34a' : '#d97706';
        $('reflectHint').textContent = t >= MIN_R ? '✓ Extensión suficiente' : (t === 0 ? 'Mínimo 500 caracteres' : 'Te faltan ' + fmt(MIN_R - t) + ' caracteres (mínimo 500)');
        $('reflectHint').style.color = t >= MIN_R ? '#16a34a' : '#6c757d';
        $('finishMap').disabled = !verified || finished || t < MIN_R;
    }
    reflect.addEventListener('input', function () { $('reflectMsg').textContent = ''; updateReflectCounter(); saveSoon(); });

    /* ---------- interacción ---------- */
    // Al calificar, la vista baja hasta el cuadro de justificación de esa parada
    function goToJustification() {
        var ta = $('jText');
        $('jPanel').scrollIntoView({ behavior: 'smooth', block: 'center' });
        // En computador se deja el cursor listo para escribir; en el celular no se abre el teclado automáticamente
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            setTimeout(function () { try { ta.focus({ preventScroll: true }); } catch (err) { ta.focus(); } }, 350);
        }
    }
    routeEl.addEventListener('click', function (e) {
        var h = e.target.closest('[data-open]');
        if (h && !h.disabled) { var k = +h.dataset.open; openStop(k === open ? -1 : k, k !== open); return; }
        var r = e.target.closest('[data-rate]');
        if (r && !r.disabled && !verified) {
            rating[open] = +r.dataset.rate;
            $('stopMsg').innerHTML = '';
            updateRoute(); save();
            goToJustification();
            return;
        }
        var sb = e.target.closest('[data-starter]');
        if (sb && !sb.disabled && !verified) {
            var ta = $('jText'), f = STARTERS[+sb.dataset.starter] + ' ';
            var base = ta.value.replace(/\s+$/, '');
            var nv = (base ? base + ' ' : '') + f;
            if (nv.length > MAX_J) return;
            ta.value = nv; just[open] = nv;
            updateRoute(); save();
            try { ta.focus({ preventScroll: true }); } catch (err) { ta.focus(); }
            ta.setSelectionRange(nv.length, nv.length);
            return;
        }
        if (e.target.closest('#saveStop')) {
            var i = open;
            if (!stageOk(i)) {
                var miss = [];
                if (!rating[i]) miss.push('elige una calificación del 1 al 5');
                if (jLen(i) < MIN_J) miss.push('escribe una justificación de al menos 100 caracteres (te faltan ' + (MIN_J - jLen(i)) + ')');
                $('stopMsg').innerHTML = '<div class="notice warn"><i class="fa-solid fa-triangle-exclamation mr-1"></i>Para guardar esta parada, ' + miss.join(' y ') + '.</div>';
                return;
            }
            var next = firstPending();
            if (next >= 0) { openStop(next, true); }
            else { openStop(-1, false); $('routeGoal').scrollIntoView({ behavior: 'smooth', block: 'center' }); }
        }
    });
    routeEl.addEventListener('input', function (e) {
        if (e.target.id !== 'jText' || verified) return;
        just[open] = e.target.value;
        $('stopMsg').innerHTML = '';
        updateRoute(); saveSoon();
    });

    $('verifyMap').addEventListener('click', function () {
        if (!allOk()) return;
        var distinct = rating.filter(function (v, i, a) { return a.indexOf(v) === i; }).length;
        if (distinct < 2) {
            var m = $('verifyMsg');
            m.dataset.warn = '1';
            m.innerHTML = '<div class="notice warn"><i class="fa-solid fa-triangle-exclamation mr-1"></i>' + esc(MSG.allEqual) + '</div>';
            return;
        }
        verified = true; open = -1;
        renderChainResult();
        renderRoute(); save();
        $('chainResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    function showView(v) {
        view = v;
        renderGoal(); save();
        $(v === 'reflect' ? 'reflectCard' : 'chainResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    $('toReflect').addEventListener('click', function () { showView('reflect'); });
    $('backToChain').addEventListener('click', function () { closeMenu(); showView('route'); });
    $('editMap').addEventListener('click', function () {
        // Vuelve a editar: se ocultan el resultado y la reflexión (se conserva lo escrito)
        verified = false; finished = false; view = 'route'; closeMenu();
        openStop(0, false);
        $('route').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    function renderResults() {
        var ev = evaluate();
        var rows = STAGES.map(function (s, i) {
            return '<tr><td><strong>' + (i + 1) + '. ' + esc(s.name) + '</strong><br><span style="color:#6c757d;font-size:0.72rem;">' + (s.iq ? 'Calidad interna · ' : 'Fuera de la calidad interna · ') + esc(s.area) + '</span></td><td class="' + scoreClass(rating[i]) + '" style="font-weight:800;white-space:nowrap;">' + rating[i] + '/5</td><td>' + esc(just[i].trim()) + '</td></tr>';
        }).join('');
        var html = '<div class="review-block" style="overflow-x:auto;"><h5>Calificaciones y justificaciones</h5><table class="review-table"><tr><th>Etapa</th><th>Impacto</th><th>Justificación</th></tr>' + rows + '</table></div>';
        html += '<div class="review-block"><h5>Mis momentos de la verdad</h5><ol class="text-sm m-0 pl-5">' + ev.moments.map(function (i) { return '<li>' + esc(STAGES[i].name) + ' (' + rating[i] + '/5)</li>'; }).join('') + '</ol></div>';
        html += '<div class="review-block"><h5>Comparación con el modelo de Heskett</h5><div class="space-y-2">' + ev.msgs.map(function (m) { return '<div class="notice ' + m.cls + '">' + msgLabel(m) + esc(m.text) + '</div>'; }).join('') + '</div></div>';
        html += '<div class="review-block"><h5>Reflexión de comparación</h5><div class="text-sm" style="white-space: pre-wrap;">' + esc(reflect.value.trim()) + '</div></div>';
        $('actReview').innerHTML = html;
    }
    $('finishMap').addEventListener('click', function () {
        if (!verified) return;
        if (reflect.value.trim().length < MIN_R) { $('reflectMsg').textContent = 'Tu reflexión debe tener al menos 500 caracteres (máximo 1.000).'; return; }
        finished = true;
        renderResults();
        renderReflect(); save();
        $('reflectCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('editReflect').addEventListener('click', function () {
        finished = false; closeMenu();
        renderReflect(); save();
        reflect.focus();
    });

    /* ---------- copiar / exportar ---------- */
    var TITLE = 'Mi mapa de la jornada del colaborador';
    var SUB = 'Gerencia del Talento Humano · Unidad 1 · Tema 3';
    function msgPlain(m) { return (m.stage !== undefined ? STAGES[m.stage].name + ' (' + rating[m.stage] + '/5): ' : '') + m.text; }
    function plainSummary() {
        var ev = evaluate();
        var t = TITLE.toUpperCase() + '\n' + SUB + '\n\nCALIFICACIONES Y JUSTIFICACIONES (1 = impacto muy bajo · 5 = muy alto)\n';
        STAGES.forEach(function (s, i) {
            t += '\n' + (i + 1) + '. ' + s.name + ' — ' + rating[i] + '/5 (' + RATE_LABEL[rating[i]] + ')\n   ' + (s.iq ? 'Calidad interna: ' : 'Fuera de la calidad interna: ') + s.area + '\n   Justificación: ' + just[i].trim() + '\n';
        });
        t += '\nMIS MOMENTOS DE LA VERDAD\n' + ev.moments.map(function (i, k) { return (k + 1) + '. ' + STAGES[i].name + ' (' + rating[i] + '/5)'; }).join('\n') + '\n';
        t += '\nCOMPARACIÓN CON EL MODELO DE HESKETT\n' + ev.msgs.map(function (m) { return '- ' + msgPlain(m); }).join('\n') + '\n';
        return t + '\nREFLEXIÓN DE COMPARACIÓN\n' + reflect.value.trim() + '\n';
    }
    function summaryHTML() {
        var ev = evaluate(), f = 'font-family:Poppins,Arial,sans-serif;';
        var h = '<h1 style="color:#569151;' + f + '">' + TITLE + '</h1><p style="color:#6c757d;' + f + '">' + SUB + '</p>' +
            '<h2 style="color:#3d6a3a;' + f + 'font-size:14pt;">Calificaciones y justificaciones</h2>' +
            '<p style="color:#6c757d;' + f + 'font-size:9pt;">Impacto potencial en la satisfacción del cliente externo: 1 = muy bajo · 5 = muy alto.</p>' +
            '<table border="1" cellpadding="6" cellspacing="0" style="border-collapse:collapse;width:100%;' + f + 'font-size:10pt;"><tr style="background:#e8f0e9;"><th align="left">Etapa</th><th align="left">Ubicación en el modelo</th><th align="left">Impacto</th><th align="left">Justificación</th></tr>' +
            STAGES.map(function (s, i) { return '<tr><td>' + (i + 1) + '. ' + esc(s.name) + '</td><td>' + (s.iq ? 'Calidad interna · ' : 'Fuera de la calidad interna · ') + esc(s.area) + '</td><td>' + rating[i] + '/5</td><td>' + esc(just[i].trim()) + '</td></tr>'; }).join('') + '</table>';
        h += '<h2 style="color:#3d6a3a;' + f + 'font-size:14pt;">Mis momentos de la verdad</h2><ol style="' + f + '">' + ev.moments.map(function (i) { return '<li>' + esc(STAGES[i].name) + ' (' + rating[i] + '/5): ' + esc(just[i].trim()) + '</li>'; }).join('') + '</ol>';
        h += '<h2 style="color:#3d6a3a;' + f + 'font-size:14pt;">Comparación con el modelo de Heskett</h2><ul style="' + f + '">' + ev.msgs.map(function (m) { return '<li>' + esc(msgPlain(m)) + '</li>'; }).join('') + '</ul>';
        return h + '<h2 style="color:#3d6a3a;' + f + 'font-size:14pt;">Reflexión de comparación</h2><p style="' + f + 'word-wrap:break-word;overflow-wrap:anywhere">' + esc(reflect.value.trim()).replace(/\n/g, '<br>') + '</p>';
    }
    var copyMsg = $('actCopyMsg');
    function flash(msg) { copyMsg.textContent = msg; setTimeout(function () { copyMsg.textContent = ''; }, 3000); }
    $('actCopy').addEventListener('click', function () {
        var txt = plainSummary();
        var fallback = function () {
            var ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); flash('Resumen copiado al portapapeles.'); } catch (e) { flash('No se pudo copiar automáticamente.'); }
            document.body.removeChild(ta);
        };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(function () { flash('Resumen copiado al portapapeles.'); }, fallback);
        else fallback();
    });
    var dlBtn = $('actDownloadBtn'), dlMenu = $('actDownloadMenu');
    function closeMenu() { dlMenu.classList.add('hidden'); dlBtn.setAttribute('aria-expanded', 'false'); }
    dlBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = dlMenu.classList.toggle('hidden') === false;
        dlBtn.setAttribute('aria-expanded', open);
    });
    document.addEventListener('click', function (e) { if (!dlMenu.contains(e.target) && !dlBtn.contains(e.target)) closeMenu(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    function download(name, content, type) {
        var blob = content instanceof Blob ? content : new Blob([content], { type: type });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = name;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
    }
    $('actDownloadWord').addEventListener('click', function () {
        var doc = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>' + TITLE + '</title></head><body>' + summaryHTML() + '</body></html>';
        download('Mapa_Jornada_Colaborador.doc', '﻿' + doc, 'application/msword'); closeMenu(); flash('Archivo Word exportado.');
    });
    $('actDownloadPdf').addEventListener('click', function () {
        var ev = evaluate(), G = '#3d6a3a', T = '#374151', MUT = '#6c757d';
        var blocks = [
            { text: TITLE, size: 17, bold: true, color: '#569151', after: 2 },
            { text: SUB + ' · Actividad interactiva', size: 9, color: MUT, after: 10 },
            { line: true, after: 10 },
            { text: 'Calificaciones y justificaciones', size: 12, bold: true, color: G, after: 2 },
            { text: 'Impacto potencial en la satisfacción del cliente externo: 1 = muy bajo · 5 = muy alto.', size: 9, color: MUT, after: 6 }
        ];
        STAGES.forEach(function (s, i) {
            blocks.push({ text: (i + 1) + '. ' + s.name + ' — ' + rating[i] + '/5 (' + RATE_LABEL[rating[i]] + ')', size: 10.5, bold: true, color: T, after: 1 });
            blocks.push({ text: (s.iq ? 'Calidad interna · ' : 'Fuera de la calidad interna · ') + s.area, size: 9, color: MUT, indent: 12, after: 1 });
            blocks.push({ text: just[i].trim(), size: 10, color: T, indent: 12, after: 6 });
        });
        blocks.push({ text: 'Mis momentos de la verdad', size: 12, bold: true, color: G, before: 4, after: 4 });
        ev.moments.forEach(function (i, k) { blocks.push({ text: (k + 1) + '. ' + STAGES[i].name + ' (' + rating[i] + '/5)', size: 10.5, color: T, indent: 8, after: 2 }); });
        blocks.push({ text: 'Comparación con el modelo de Heskett', size: 12, bold: true, color: G, before: 8, after: 4 });
        ev.msgs.forEach(function (m) { blocks.push({ text: '• ' + msgPlain(m), size: 10, color: T, indent: 8, after: 4 }); });
        blocks.push({ text: 'Reflexión de comparación', size: 12, bold: true, color: G, before: 8, after: 4 });
        blocks.push({ text: reflect.value.trim(), size: 10.5, color: T, after: 4 });
        var blob = window.OvaPDF.build(blocks, { title: TITLE, footer: 'CINTIA — Universidad de Córdoba' });
        download('Mapa_Jornada_Colaborador.pdf', blob, 'application/pdf'); closeMenu(); flash('Archivo PDF exportado.');
    });

    /* ---------- reiniciar ---------- */
    function restartActivity() {
        clearSaved(); $('restoreNote').classList.add('hidden');
        resetState();
        reflect.value = '';
        $('reflectMsg').textContent = '';
        closeMenu(); $('actReview').innerHTML = '';
        renderRoute();
        $('routeProgress').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    root.querySelectorAll('.restart-btn').forEach(function (b) { b.addEventListener('click', restartActivity); });
    if (restore()) {
        if (verified) renderChainResult();
        if (finished) renderResults();
        $('restoreNote').classList.remove('hidden');
    }
    renderRoute();

    /* =====================================================================
       AUTOEVALUACIÓN (puntaje, respuesta correcta y retroalimentación solo al Verificar)
       ===================================================================== */
    var quiz = [
        { q: 'Según la Cadena de Valor del Servicio (Heskett), el eslabón fundamental que origina todo el círculo virtuoso es:', c: 1, o: [
            ['La publicidad externa', 'El modelo no parte de la publicidad, sino de lo que ocurre dentro de la organización.'],
            ['La calidad interna de la organización', 'La selección adecuada, la capacitación, las herramientas y el reconocimiento generan empleados satisfechos y productivos.'],
            ['El precio del producto', 'El precio no es el eslabón fundamental; la lealtad del cliente proviene del valor percibido del servicio.'],
            ['La competencia del sector', 'Es un factor externo; la cadena parte de la calidad interna.']] },
        { q: 'La EVP (Propuesta de Valor al Empleado) es efectiva cuando es:', c: 3, o: [
            ['Una fachada de marketing atractiva', 'La EVP no debe ser solo una fachada de marketing.'],
            ['Idéntica a la de la competencia', 'La EVP es un conjunto único de ofertas, beneficios y valores.'],
            ['Enfocada solo en el salario económico', 'Debe integrar también elementos de salario emocional, cultura y propósito.'],
            ['Transparente y auténtica, reflejo de la experiencia real', 'Una EVP auténtica evita la distancia entre lo prometido y lo que el colaborador vive.']] },
        { q: "El concepto de 'salario emocional' incluye principalmente:", c: 0, o: [
            ['Flexibilidad, bienestar mental, diversidad e inclusión y crecimiento', 'Complementa la compensación económica con calidad de vida, inclusión y oportunidades de crecimiento.'],
            ['Bonificaciones económicas anuales', 'Las bonificaciones son compensación económica, no salario emocional.'],
            ['Aumentos salariales automáticos', 'Es un componente económico, no emocional.'],
            ['Solo beneficios legales obligatorios', 'El salario emocional va más allá de lo que la ley exige.']] },
        { q: "Un enfoque 'EX-driven' (Employee Experience) implica:", c: 2, o: [
            ['Aplicar el mismo proceso de RR. HH. a todos los colaboradores sin distinción', 'El enfoque EX-driven busca justamente superar lo genérico y personalizar.'],
            ['Eliminar las encuestas de clima laboral', 'Se usan herramientas de escucha activa y encuestas de pulso.'],
            ['Mapear cada punto de contacto del empleado, desde el reclutamiento hasta el offboarding', 'Así se personalizan los servicios de RR. HH. según el ciclo de vida del colaborador.'],
            ['Centrarse exclusivamente en el proceso de selección', 'Abarca toda la jornada, no solo la selección.']] },
        { q: '¿Qué rol cumple la inteligencia artificial en la personalización de la experiencia del colaborador?', c: 1, o: [
            ['Ninguno, es un proceso exclusivamente humano', 'La tecnología, incluida la IA, hoy apoya la personalización.'],
            ["Permite ofrecer 'beneficios a la carta' y rutas de aprendizaje autodirigidas", 'Personaliza la experiencia respetando la autonomía del colaborador.'],
            ['Reemplaza completamente al área de bienestar', 'La IA complementa; no reemplaza al área de talento humano.'],
            ['Solo se usa para el proceso de nómina', 'Su aporte va más allá de la nómina.']] }
    ];
    var letters = ['a', 'b', 'c', 'd'];
    var qi = 0;
    var qSel = quiz.map(function () { return null; });
    function okIcon(ok) { return '<i class="fa-solid ' + (ok ? 'fa-circle-check' : 'fa-circle-xmark') + ' mr-1"></i>'; }
    function renderQuiz() {
        var item = quiz[qi], sel = qSel[qi], last = qi === quiz.length - 1;
        $('quiz-title').textContent = 'Pregunta ' + (qi + 1);
        $('quiz-progress').textContent = (qi + 1) + '/' + quiz.length;
        $('quiz-text').textContent = item.q;
        var box = $('quiz-options'); box.innerHTML = '';
        item.o.forEach(function (opt, i) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'quiz-option' + (i === sel ? ' selected' : '');
            b.setAttribute('aria-pressed', i === sel);
            b.innerHTML = letters[i] + ') ' + esc(opt[0]);
            b.addEventListener('click', function () { qSel[qi] = i; $('quiz-message').innerHTML = ''; renderQuiz(); });
            box.appendChild(b);
        });
        $('quiz-prev').disabled = qi === 0;
        $('quiz-next').innerHTML = last ? '<i class="fa-solid fa-check mr-1"></i> Verificar' : 'Siguiente <i class="fa-solid fa-arrow-right ml-1"></i>';
    }
    function showQuizResults() {
        var score = qSel.reduce(function (s, a, i) { return s + (a === quiz[i].c ? 1 : 0); }, 0);
        $('quiz-score').textContent = score;
        $('quiz-feedback').textContent = score === quiz.length ? '¡Excelente! Dominas la Cadena de Valor del Servicio, la EVP y la experiencia del colaborador.'
            : score >= 3 ? 'Buen trabajo. Repasa en el Contenido las partes donde tuviste dudas.'
            : 'Te recomendamos revisar nuevamente la ruta del tema y las tres partes del Contenido antes de continuar.';
        $('quiz-review').innerHTML = quiz.map(function (item, i) {
            var ok = qSel[i] === item.c, mine = item.o[qSel[i]];
            return '<div class="p-3 rounded-lg" style="background: var(--surface); border: 1px solid var(--line);">' +
                '<p class="text-sm font-bold m-0" style="color: var(--heading);"><span style="color:' + (ok ? '#16a34a' : '#dc2626') + ';">' + okIcon(ok) + '</span>' + (i + 1) + '. ' + esc(item.q) + '</p>' +
                (ok ? '' : '<p class="text-xs mt-2 mb-0" style="color:#991b1b;">Tu respuesta: <strong>' + letters[qSel[i]] + ') ' + esc(mine[0]) + '</strong>. Incorrecto. ' + esc(mine[1]) + '</p>') +
                '<p class="text-sm mt-2 mb-0" style="color:#166534;">' + (ok ? 'Correcto. ' : '') + 'Respuesta correcta: <strong>' + letters[item.c] + ') ' + esc(item.o[item.c][0]) + '</strong></p>' +
                '<p class="text-xs mt-1 mb-0" style="color: var(--text);">' + esc(item.o[item.c][1]) + '</p></div>';
        }).join('');
        $('quiz-box').classList.add('hidden');
        $('quiz-results').classList.remove('hidden');
        $('quiz-closing').classList.remove('hidden');
    }
    $('quiz-prev').addEventListener('click', function () { if (qi > 0) { qi--; $('quiz-message').innerHTML = ''; renderQuiz(); } });
    $('quiz-next').addEventListener('click', function () {
        if (qSel[qi] === null) { $('quiz-message').innerHTML = '<span style="color:#dc2626;">Selecciona una opción para continuar.</span>'; return; }
        if (qi < quiz.length - 1) { qi++; renderQuiz(); }
        else {
            var miss = qSel.map(function (a, i) { return a === null ? i + 1 : null; }).filter(function (x) { return x !== null; });
            if (miss.length) { $('quiz-message').innerHTML = '<span style="color:#dc2626;">Te falta responder: pregunta ' + miss.join(', ') + '.</span>'; return; }
            showQuizResults();
            goTop();
        }
    });
    $('quiz-restart').addEventListener('click', function () {
        qi = 0;
        qSel = quiz.map(function () { return null; });
        $('quiz-message').innerHTML = '';
        $('quiz-results').classList.add('hidden'); $('quiz-closing').classList.add('hidden'); $('quiz-box').classList.remove('hidden'); renderQuiz();
        goTop();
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
