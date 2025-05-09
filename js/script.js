const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });
    });
});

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

window.addEventListener('load', function() {
    if(window.particlesJS) {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 50,
                    "density": {
                        "enable": true,
                        "value_area": 1500
                    }
                },
                "color": {
                    "value": "#00ffcc"
                },
                "shape": {
                    "type": "circle"
                },
                "opacity": {
                    "value": 0.3,
                    "random": true,
                    "anim": {
                        "enable": true,
                        "speed": 0.5,
                        "opacity_min": 0.1,
                        "sync": false
                    }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": {
                        "enable": true,
                        "speed": 1,
                        "size_min": 1,
                        "sync": false
                    }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#00ffcc",
                    "opacity": 0.2,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 0.5,
                    "direction": "none",
                    "random": true,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": {
                        "enable": true,
                        "rotateX": 600,
                        "rotateY": 1200
                    }
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "grab"
                    },
                    "onclick": {
                        "enable": false
                    },
                    "resize": true
                },
                "modes": {
                    "grab": {
                        "distance": 140,
                        "line_linked": {
                            "opacity": 0.3
                        }
                    }
                }
            },
            "retina_detect": true
        });
    }
});
