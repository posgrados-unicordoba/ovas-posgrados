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
