(function () {
    'use strict';

    // Limited to blog posts; images that are already links keep their link.
    var images = Array.prototype.filter.call(
        document.querySelectorAll('[itemtype$="/BlogPosting"] .post-content img'),
        function (image) {
            return !image.closest('a');
        }
    );

    if (!images.length || !window.HTMLDialogElement) {
        return;
    }

    var dialog = document.createElement('dialog');
    var expanded = document.createElement('img');
    var close = document.createElement('button');

    dialog.className = 'image-expand-dialog';
    dialog.setAttribute('aria-label', 'Expanded image');
    close.className = 'image-expand-close';
    close.type = 'button';
    close.textContent = '\u00d7';
    close.setAttribute('aria-label', 'Close expanded image');

    dialog.appendChild(expanded);
    dialog.appendChild(close);
    document.body.appendChild(dialog);

    // A click anywhere, including the close button, dismisses the image.
    dialog.addEventListener('click', function () {
        dialog.close();
    });

    dialog.addEventListener('close', function () {
        document.documentElement.classList.remove('image-expand-open');
    });

    images.forEach(function (image) {
        function expand() {
            expanded.src = image.currentSrc || image.src;
            expanded.alt = image.alt;
            document.documentElement.classList.add('image-expand-open');
            dialog.showModal();
        }

        image.classList.add('image-expandable');
        image.tabIndex = 0;
        image.setAttribute('role', 'button');
        image.setAttribute('aria-haspopup', 'dialog');
        image.setAttribute('aria-label', 'Expand image' + (image.alt ? ': ' + image.alt : ''));

        image.addEventListener('click', expand);
        image.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                expand();
            }
        });
    });
})();
