document.addEventListener('DOMContentLoaded', function() {
    const text = "Currently focusing on scalable architectures, CI/CD pipelines, and cloud technologies.";
    const typingText = document.getElementById('typing-text');
    let index = 0;
    let isDeleting = false;
    let typingDelay = 100;
    let deletingDelay = 50;
    let pauseDelay = 2000;

    function type() {
        if (!isDeleting && index <= text.length) {
            typingText.textContent = text.substring(0, index);
            index++;
            setTimeout(type, typingDelay);
        } else if (!isDeleting && index > text.length) {
            // Pausa antes de começar a apagar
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
            // Pausa antes de começar a digitar novamente
            setTimeout(type, pauseDelay);
        }
    }

    // Inicia o efeito de digitação
    type();
}); 