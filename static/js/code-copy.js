(function () {
    'use strict';

    function fallbackCopy(text) {
        var textarea = document.createElement('textarea');

        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();

        try {
            if (!document.execCommand('copy')) {
                throw new Error('Copy command was not accepted');
            }
        } finally {
            document.body.removeChild(textarea);
        }
    }

    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text);
        }

        return new Promise(function (resolve, reject) {
            try {
                fallbackCopy(text);
                resolve();
            } catch (error) {
                reject(error);
            }
        });
    }

    document.querySelectorAll('.post-content pre > code').forEach(function (code) {
        var pre = code.parentElement;
        var container = document.createElement('div');
        var button = document.createElement('button');
        var resetTimer;

        container.className = 'code-copy-container';
        button.className = 'code-copy-button';
        button.type = 'button';
        button.textContent = 'Copy';
        button.setAttribute('aria-label', 'Copy code to clipboard');
        button.setAttribute('aria-live', 'polite');

        button.addEventListener('click', function () {
            clearTimeout(resetTimer);

            copyText(code.textContent).then(function () {
                button.textContent = 'Copied!';
            }).catch(function () {
                button.textContent = 'Copy failed';
            }).then(function () {
                resetTimer = setTimeout(function () {
                    button.textContent = 'Copy';
                }, 2000);
            });
        });

        pre.parentElement.insertBefore(container, pre);
        container.appendChild(pre);
        container.appendChild(button);
    });
})();
