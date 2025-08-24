document.addEventListener('DOMContentLoaded', function () {
    const text = "Focusing on scalable architectures, CI/CD, and cloud technologies.";
    const typingText = document.getElementById('typing-text');
    let index = 0;
    let isDeleting = false;
    let typingDelay = 100;
    let deletingDelay = 50;
    let pauseDelay = 2000;

    function type() {
        if (!typingText) {
            console.error("Elemento com ID 'typing-text' não encontrado.");
            return;
        }

        if (!isDeleting && index <= text.length) {
            typingText.textContent = text.substring(0, index);
            index++;
            setTimeout(type, typingDelay);
        } else if (!isDeleting && index > text.length) {
            setTimeout(() => {
                isDeleting = true;
                type();
            }, pauseDelay);
        } else if (isDeleting && index > 0) {
            typingText.textContent = text.substring(0, index);
            index--;
            setTimeout(type, deletingDelay);
        } else if (isDeleting && index === 0) {
            isDeleting = false;
            setTimeout(type, pauseDelay);
        }
    }

    // A função de inicialização é chamada aqui, dentro do evento
    type();
});