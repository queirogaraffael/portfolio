document.addEventListener('DOMContentLoaded', function () {
    const notionCarousel = document.querySelector('.notion-carousel');
    if (notionCarousel) {
        const notionImages = notionCarousel.querySelectorAll('.notion-image');
        const notionDots = notionCarousel.querySelectorAll('.dot');
        const notionPrevBtn = notionCarousel.querySelector('.prev');
        const notionNextBtn = notionCarousel.querySelector('.next');
        let currentNotionIndex = 0;
        let isAnimating = false;

        function showNotionImage(index, direction = null) {
            if (isAnimating) return;
            isAnimating = true;

            notionImages.forEach(img => {
                img.classList.remove('active', 'next-slide', 'prev-slide');
            });
            notionDots.forEach(dot => dot.classList.remove('active'));

            if (direction === 'next') {
                notionImages[index].classList.add('next-slide');
            } else if (direction === 'prev') {
                notionImages[index].classList.add('prev-slide');
            }

            // Força um reflow para garantir que a animação aconteça
            notionImages[index].offsetHeight;

            // Ativa a nova imagem
            notionImages[index].classList.add('active');
            notionDots[index].classList.add('active');

            // Reseta o flag de animação após a transição
            setTimeout(() => {
                isAnimating = false;
            }, 500);
        }

        // Event listeners para os botões do Notion
        notionPrevBtn.addEventListener('click', () => {
            const newIndex = (currentNotionIndex - 1 + notionImages.length) % notionImages.length;
            showNotionImage(newIndex, 'prev');
            currentNotionIndex = newIndex;
        });

        notionNextBtn.addEventListener('click', () => {
            const newIndex = (currentNotionIndex + 1) % notionImages.length;
            showNotionImage(newIndex, 'next');
            currentNotionIndex = newIndex;
        });

        // Event listeners para os dots
        notionDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                if (index === currentNotionIndex) return;
                const direction = index > currentNotionIndex ? 'next' : 'prev';
                showNotionImage(index, direction);
                currentNotionIndex = index;
            });
        });

        // Navegação com teclado
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                const newIndex = (currentNotionIndex - 1 + notionImages.length) % notionImages.length;
                showNotionImage(newIndex, 'prev');
                currentNotionIndex = newIndex;
            }
            if (e.key === 'ArrowRight') {
                const newIndex = (currentNotionIndex + 1) % notionImages.length;
                showNotionImage(newIndex, 'next');
                currentNotionIndex = newIndex;
            }
        });

        // Inicialização
        showNotionImage(0);
    }
});