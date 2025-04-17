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

        // Função para mostrar imagem específica
        function showNotionImage(index) {
            notionImages.forEach(img => img.classList.remove('active'));
            notionDots.forEach(dot => dot.classList.remove('active'));
            
            notionImages[index].classList.add('active');
            notionDots[index].classList.add('active');
        }

        // Event listeners para os botões do Notion
        notionPrevBtn.addEventListener('click', () => {
            currentNotionIndex = (currentNotionIndex - 1 + notionImages.length) % notionImages.length;
            showNotionImage(currentNotionIndex);
        });

        notionNextBtn.addEventListener('click', () => {
            currentNotionIndex = (currentNotionIndex + 1) % notionImages.length;
            showNotionImage(currentNotionIndex);
        });

        // Event listeners para os dots
        notionDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentNotionIndex = index;
                showNotionImage(currentNotionIndex);
            });
        });

        // Navegação com teclado
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                currentNotionIndex = (currentNotionIndex - 1 + notionImages.length) % notionImages.length;
                showNotionImage(currentNotionIndex);
            }
            if (e.key === 'ArrowRight') {
                currentNotionIndex = (currentNotionIndex + 1) % notionImages.length;
                showNotionImage(currentNotionIndex);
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