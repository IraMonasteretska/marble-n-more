(function () {
    var header = document.querySelector('.header');
    var burger = document.querySelector('.header__burger');
    var closeBtn = document.querySelector('.header__close');

    function setMenuOpen(isOpen) {
        header.classList.toggle('is-open', isOpen);
        burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        document.body.classList.toggle('hidden', isOpen);
    }

    if (header && burger) {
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
    }

    if (typeof ImageCompare !== 'undefined') {
        document.querySelectorAll('.image-compare').forEach(function (element) {
            new ImageCompare(element, {
                showLabels: true,
                labelOptions: {
                    before: 'Before',
                    after: 'After'
                }
            }).mount();
        });
    }

    document.querySelectorAll('.contact-form__upload').forEach(function (upload) {
        var textEl = upload.querySelector('.contact-form__upload-text');
        var input = upload.querySelector('input[type="file"]');

        if (!textEl || !input) {
            return;
        }

        var placeholder = textEl.getAttribute('data-placeholder') || textEl.textContent.trim();

        input.addEventListener('change', function () {
            if (!input.files || input.files.length === 0) {
                textEl.textContent = placeholder;
                return;
            }

            var names = Array.prototype.map.call(input.files, function (file) {
                return file.name;
            });

            textEl.textContent = names.join(', ');
        });
    });
})();