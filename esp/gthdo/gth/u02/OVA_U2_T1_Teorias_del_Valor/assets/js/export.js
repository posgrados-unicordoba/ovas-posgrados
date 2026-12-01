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
