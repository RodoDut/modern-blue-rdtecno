(function () {
    'use strict';

    var cfg = window.mbtHeader || {};

    // -------------------------------------------------------- Cart link href

    var cartLink = document.getElementById('mbt-cart-link');
    if (cartLink && cfg.cart_url) {
        cartLink.href = cfg.cart_url;
    }

    // -------------------------------------------------------- Cart badge

    function updateCartBadge() {
        fetch('/wp-json/wc/store/v1/cart', {
            credentials: 'same-origin',
            headers: cfg.cart_nonce ? { 'Nonce': cfg.cart_nonce } : {},
        })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (data) {
            if (!data) return;
            var count = data.items_count || 0;
            var badge = document.getElementById('mbt-cart-count');
            if (!badge) return;
            badge.textContent = count;
            if (count > 0) {
                badge.removeAttribute('hidden');
            } else {
                badge.setAttribute('hidden', '');
            }
        })
        .catch(function () {});
    }

    // -------------------------------------------------------- Búsqueda

    function ejecutarBusqueda() {
        var panel     = document.getElementById('mbt-search-mobile');
        var isMobile  = panel && panel.classList.contains('mbt-search-open');
        var input     = isMobile
            ? document.getElementById('mbt-search-input-mobile')
            : document.getElementById('mbt-search-input');
        if (!input) return;
        var termino = input.value.trim();
        if (!termino) return;
        window.location.href = (cfg.catalog_url || '/catalogo/') + '?buscar=' + encodeURIComponent(termino);
    }

    // Desktop: botón y Enter
    var searchBtn = document.getElementById('mbt-search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', ejecutarBusqueda);
    }

    var searchInput = document.getElementById('mbt-search-input');
    if (searchInput) {
        searchInput.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') ejecutarBusqueda();
        });

        var buscar = new URLSearchParams(window.location.search).get('buscar');
        if (buscar) searchInput.value = buscar;
    }

    // -------------------------------------------------------- Toggle búsqueda mobile

    var searchToggle      = document.getElementById('mbt-search-toggle');
    var searchMobile      = document.getElementById('mbt-search-mobile');
    var searchInputMobile = document.getElementById('mbt-search-input-mobile');
    var searchBtnMobile   = document.getElementById('mbt-search-btn-mobile');

    if (searchToggle && searchMobile) {
        searchToggle.addEventListener('click', function () {
            var isOpen = searchMobile.classList.toggle('mbt-search-open');
            searchMobile.setAttribute('aria-hidden', String(!isOpen));
            searchToggle.setAttribute('aria-expanded', String(isOpen));
            searchToggle.classList.toggle('active', isOpen);
            if (isOpen && searchInputMobile) {
                searchInputMobile.focus();
            }
        });
    }

    if (searchBtnMobile) {
        searchBtnMobile.addEventListener('click', ejecutarBusqueda);
    }

    if (searchInputMobile) {
        searchInputMobile.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') ejecutarBusqueda();
        });

        var buscarMobile = new URLSearchParams(window.location.search).get('buscar');
        if (buscarMobile) searchInputMobile.value = buscarMobile;
    }

    // -------------------------------------------------------- Init

    updateCartBadge();
})();
