document.addEventListener('DOMContentLoaded', function () {
    let text = (window.i18n && window.i18n.t('home.typingText')) || "Building reliable backend systems with Java, Spring Boot, and AWS.";
    const typingText = document.getElementById('typing-text');
    let index = 0;
    let isDeleting = false;
    let typingDelay = 100;
    let deletingDelay = 50;
    let pauseDelay = 2000;
    let timerId = null;

    function type() {
        if (!typingText) {
            console.error("Elemento com ID 'typing-text' não encontrado.");
            return;
        }

        if (!isDeleting && index <= text.length) {
            typingText.textContent = text.substring(0, index);
            index++;
            timerId = setTimeout(type, typingDelay);
        } else if (!isDeleting && index > text.length) {
            timerId = setTimeout(() => {
                isDeleting = true;
                type();
            }, pauseDelay);
        } else if (isDeleting && index > 0) {
            typingText.textContent = text.substring(0, index);
            index--;
            timerId = setTimeout(type, deletingDelay);
        } else if (isDeleting && index === 0) {
            isDeleting = false;
            timerId = setTimeout(type, pauseDelay);
        }
    }

    window.addEventListener('languageChanged', (e) => {
        const newText = e.detail && e.detail.translations && e.detail.translations.home && e.detail.translations.home.typingText;
        if (newText && newText !== text) {
            text = newText;
            if (timerId) {
                clearTimeout(timerId);
            }
            index = 0;
            isDeleting = false;
            if (typingText) {
                typingText.textContent = '';
            }
            type();
        }
    });

    type();
});
