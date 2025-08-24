
// Categorias dos projetos
function toggleCategory(categoryId) {
    const categories = document.querySelectorAll('.stack-category');
    categories.forEach(cat => cat.classList.remove('active'));

    const selected = document.getElementById(categoryId);
    if (selected) {
        selected.classList.add('active');
    }
}

function filterCategory(category) {
    const categories = document.querySelectorAll('.stack-category');
    categories.forEach(cat => {
        if (cat.id === category) {
            cat.style.display = 'block';
        } else {
            cat.style.display = 'none';
        }
    });
}

function showAllCategories() {
    const categories = document.querySelectorAll('.stack-category');
    categories.forEach(cat => {
        cat.style.display = 'block';
    });
}

// Navegação e Filtros de Projetos

document.addEventListener('DOMContentLoaded', function() {
    const projectsGrid = document.querySelector('.projects-grid');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    nextBtn.addEventListener('click', () => {
        projectsGrid.scrollBy({
            left: 380,
            behavior: 'smooth'
        });
    });

    prevBtn.addEventListener('click', () => {
        projectsGrid.scrollBy({
            left: -380,
            behavior: 'smooth'
        });
    });

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectsGrid.scrollTo({
                left: 0,
                behavior: 'smooth'
            });

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                card.style.opacity = '0';
                
                setTimeout(() => {
                    if (filterValue === 'all' || filterValue === cardCategory) {
                        card.style.display = 'block';
                        card.style.opacity = '1';
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });

            setTimeout(checkScrollButtons, 400);
        });
    });

    const checkScrollButtons = () => {
        const visibleCards = document.querySelectorAll('.project-card[style*="display: block"]');
        const isAtStart = projectsGrid.scrollLeft === 0;
        const hasMultipleVisibleCards = visibleCards.length > 2;
        const isAtEnd = projectsGrid.scrollLeft + projectsGrid.clientWidth >= projectsGrid.scrollWidth;

        prevBtn.style.display = hasMultipleVisibleCards ? 'flex' : 'none';
        nextBtn.style.display = hasMultipleVisibleCards ? 'flex' : 'none';
        
        if (hasMultipleVisibleCards) {
            prevBtn.style.opacity = isAtStart ? '0.5' : '1';
            prevBtn.style.cursor = isAtStart ? 'default' : 'pointer';
            nextBtn.style.opacity = isAtEnd ? '0.5' : '1';
            nextBtn.style.cursor = isAtEnd ? 'default' : 'pointer';
        }
    };

    projectsGrid.addEventListener('scroll', checkScrollButtons);
    window.addEventListener('resize', checkScrollButtons);
    checkScrollButtons();
});