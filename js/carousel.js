document.addEventListener('DOMContentLoaded', function() {
    // Código do carrossel de projetos
    const projectsGrid = document.querySelector('.projects-grid');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const projectCards = document.querySelectorAll('.project-card');
    
    // Configurações do carrossel de projetos
    let currentPosition = 0;
    const cardWidth = 380;
    const visibleCards = Math.floor(projectsGrid.clientWidth / cardWidth);
    const maxPosition = (projectCards.length - visibleCards) * cardWidth;

    // Função para atualizar a posição do carrossel de projetos
    function updateCarouselPosition() {
        projectsGrid.style.transform = `translateX(-${currentPosition}px)`;
        prevBtn.style.opacity = currentPosition === 0 ? '0.5' : '1';
        nextBtn.style.opacity = currentPosition >= maxPosition ? '0.5' : '1';
    }

    // Event listeners para os botões do carrossel de projetos
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            currentPosition = Math.max(currentPosition - cardWidth, 0);
            updateCarouselPosition();
        });

        nextBtn.addEventListener('click', () => {
            currentPosition = Math.min(currentPosition + cardWidth, maxPosition);
            updateCarouselPosition();
        });
    }

    // Carrossel do Notion
    const notionCarousel = document.querySelector('.notion-carousel');
    if (notionCarousel) {
        const notionImages = notionCarousel.querySelectorAll('.notion-image');
        const notionDots = notionCarousel.querySelectorAll('.dot');
        const notionPrevBtn = notionCarousel.querySelector('.prev');
        const notionNextBtn = notionCarousel.querySelector('.next');
        let currentNotionIndex = 0;
        let isAnimating = false;

        // Função para mostrar imagem específica
        function showNotionImage(index, direction = null) {
            if (isAnimating) return;
            isAnimating = true;

            // Remove classes ativas e de animação de todas as imagens
            notionImages.forEach(img => {
                img.classList.remove('active', 'next-slide', 'prev-slide');
            });
            notionDots.forEach(dot => dot.classList.remove('active'));

            // Adiciona classe de animação baseada na direção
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

    // Filtros de projetos
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
            
            currentPosition = 0;
            updateCarouselPosition();
        });
    });

    // Atualização do carrossel de projetos no redimensionamento
    window.addEventListener('resize', () => {
        const newVisibleCards = Math.floor(projectsGrid.clientWidth / cardWidth);
        const newMaxPosition = (projectCards.length - newVisibleCards) * cardWidth;
        currentPosition = Math.min(currentPosition, newMaxPosition);
        updateCarouselPosition();
    });

    // Inicialização do carrossel de projetos
    if (projectsGrid) {
        updateCarouselPosition();
    }
}); 