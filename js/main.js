(function () {
    var header = document.querySelector('.header');
    var burger = document.querySelector('.header__burger');
    var closeBtn = document.querySelector('.header__close');

    if (!header || !burger) {
        return;
    }

    function setMenuOpen(isOpen) {
        header.classList.toggle('is-open', isOpen);
        burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        document.body.classList.toggle('hidden', isOpen);
    }

    burger.addEventListener('click', function () {
        setMenuOpen(!header.classList.contains('is-open'));
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', function () {
            setMenuOpen(false);
        });
    }

    function updateHeaderOnScroll() {
        if (header.classList.contains('is-open')) {
            return;
        }

        header.classList.toggle('is-scrolled', window.scrollY > 10);
    }

    window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
    updateHeaderOnScroll();
})();