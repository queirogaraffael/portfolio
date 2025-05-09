document.addEventListener('DOMContentLoaded', function () {
    const projectsGrid = document.querySelector('.projects-grid');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const projectCards = document.querySelectorAll('.project-card');

    let currentPosition = 0;
    const cardWidth = 380;
    const visibleCards = Math.floor(projectsGrid.clientWidth / cardWidth);
    const maxPosition = (projectCards.length - visibleCards) * cardWidth;

    function updateCarouselPosition() {
        projectsGrid.style.transform = `translateX(-${currentPosition}px)`;
        prevBtn.style.opacity = currentPosition === 0 ? '0.5' : '1';
        nextBtn.style.opacity = currentPosition >= maxPosition ? '0.5' : '1';
    }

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

    // --- MODAL DE DETALHES DO PROJETO ---

    // Dados de exemplo para cada projeto (adicione mais conforme necessário)
    const projectDetails = {
        'REST API Service': {
            image: 'https://placehold.co/600x220?text=REST+API+Service',
            title: 'REST API Service',
            description: 'Um serviço REST escalável construído com Spring Boot para gerenciamento de usuários e autenticação.',
            tags: ['Java', 'Spring Boot', 'PostgreSQL'],
            features: [
                'API RESTful robusta e segura',
                'Autenticação JWT',
                'Documentação Swagger',
                'Testes automatizados com JUnit',
                'Deploy em AWS EC2'
            ],
            github: '#',
            visit: '#'
        },
        'GraphQL API': {
            image: 'https://placehold.co/600x220?text=GraphQL+API',
            title: 'GraphQL API',
            description: 'API moderna GraphQL para e-commerce com atualizações em tempo real e cache.',
            tags: ['Node.js', 'GraphQL', 'MongoDB'],
            features: [
                'Consultas e mutações flexíveis',
                'Atualizações em tempo real',
                'Cache otimizado',
                'Integração com MongoDB',
                'Testes com Mocha e Chai'
            ],
            github: '#',
            visit: '#'
        },
        'CI/CD Pipeline': {
            image: 'https://placehold.co/600x220?text=CI%2FCD+Pipeline',
            title: 'CI/CD Pipeline',
            description: 'Pipeline CI/CD automatizado usando GitHub Actions, Docker e AWS para deploy de microsserviços.',
            tags: ['GitHub Actions', 'Docker', 'AWS'],
            features: [
                'Deploy automatizado',
                'Integração contínua',
                'Testes automatizados',
                'Monitoramento com Grafana',
                'Infraestrutura como código'
            ],
            github: '#',
            visit: '#'
        },
        'Projeto de Teste': {
            image: 'https://placehold.co/600x220?text=Projeto+de+Teste',
            title: 'Projeto de Teste',
            description: 'Um projeto genérico para testar o layout e a funcionalidade do carrossel de projetos.',
            tags: ['Java', 'Spring', 'MySQL'],
            features: [
                'Layout responsivo',
                'Funcionalidade de carrossel',
                'Exemplo de integração',
                'Código limpo',
                'Fácil customização'
            ],
            github: '#',
            visit: '#'
        }
    };

    // Função para abrir o modal e preencher os dados
    function openProjectModal(projectName) {
        const data = projectDetails[projectName];
        if (!data) return;
        document.getElementById('modalProjectImage').src = data.image;
        document.getElementById('modalProjectTitle').textContent = data.title;
        document.getElementById('modalProjectDescription').textContent = data.description;
        // Tags
        const tagsDiv = document.getElementById('modalProjectTags');
        tagsDiv.innerHTML = '';
        data.tags.forEach(tag => {
            const span = document.createElement('span');
            span.textContent = tag;
            tagsDiv.appendChild(span);
        });
        // Features
        const featuresUl = document.getElementById('modalProjectFeatures');
        featuresUl.innerHTML = '';
        data.features.forEach(f => {
            const li = document.createElement('li');
            li.textContent = f;
            featuresUl.appendChild(li);
        });
        // Links
        document.getElementById('modalGithubBtn').href = data.github;
        document.getElementById('modalVisitBtn').href = data.visit;
        // Exibir modal
        document.getElementById('project-modal').classList.add('active');
    }

    // Fechar modal
    function closeProjectModal() {
        document.getElementById('project-modal').classList.remove('active');
    }

    // Adiciona evento aos botões Details
    document.querySelectorAll('.btn-details').forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            // Busca o nome do projeto pelo título do card
            const card = btn.closest('.project-card');
            const projectName = card.querySelector('h3').textContent.trim();
            openProjectModal(projectName);
        });
    });
    // Botão de fechar
    document.getElementById('closeModalBtn').addEventListener('click', closeProjectModal);
    // Fechar ao clicar fora do conteúdo
    document.getElementById('project-modal').addEventListener('click', function (e) {
        if (e.target === this) closeProjectModal();
    });
}); 