document.addEventListener('DOMContentLoaded', function() {
    const projectsGrid = document.querySelector('.projects-grid');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const projectCards = document.querySelectorAll('.project-card');
    
    let currentIndex = 0;
    const cardsToShow = 3;
    const totalProjects = projectCards.length;

    function updateCarousel() {
        const translateX = -currentIndex * (100 / cardsToShow);
        projectsGrid.style.transform = `translateX(${translateX}%)`;
        
        prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
        nextBtn.style.opacity = currentIndex >= totalProjects - cardsToShow ? '0.5' : '1';
    }

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentIndex < totalProjects - cardsToShow) {
            currentIndex++;
            updateCarousel();
        }
    });

    updateCarousel();
}); 