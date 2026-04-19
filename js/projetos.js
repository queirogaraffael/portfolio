document.addEventListener('DOMContentLoaded', async () => {
  const carouselContainer = document.querySelector('#projetos .carousel-container');
  const carouselTrack = document.getElementById('project-track');
  const prevButton = document.querySelector('#projetos .carousel-button.prev');
  const nextButton = document.querySelector('#projetos .carousel-button.next');
  const indicatorsContainer = document.querySelector('#projetos .carousel-indicators');

  const projectModal = document.getElementById('project-modal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalProjectTitle = document.getElementById('modalProjectTitle');
  const modalProjectDescription = document.getElementById('modalProjectDescription');
  const modalProjectImage = document.getElementById('modalProjectImage');
  const modalProjectFeatures = document.getElementById('modalProjectFeatures');
  const modalGithubBtn = document.getElementById('modalGithubBtn');
  const modalVisitBtn = document.getElementById('modalVisitBtn');
  let scrollPosition = 0;

  let currentIndex = 0;
  let visibleCards = 0;
  let cardMargin = 0;
  let projectCards = [];
  let projectsData = [];

  function createIndicators() {
    indicatorsContainer.innerHTML = '';
    const totalSlides = Math.ceil(projectCards.length / visibleCards);
    for (let i = 0; i < totalSlides; i++) {
      const indicator = document.createElement('div');
      indicator.classList.add('indicator');
      if (i === 0) indicator.classList.add('active');
      indicator.addEventListener('click', () => {
        currentIndex = i * visibleCards;
        updateCarousel();
      });
      indicatorsContainer.appendChild(indicator);
    }
  }

  function updateCarousel() {
    const maxIndex = projectCards.length - visibleCards;
    if (currentIndex < 0) {
      currentIndex = maxIndex;
    }
    if (currentIndex > maxIndex) {
      currentIndex = 0;
    }

    const cardWidth = projectCards[0].offsetWidth + (cardMargin * 2);
    carouselTrack.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    updateIndicators();
  }

  function updateIndicators() {
    const indicators = document.querySelectorAll('#projetos .indicator');
    indicators.forEach((indicator, index) => {
      indicator.classList.remove('active');
      if (index === Math.floor(currentIndex / visibleCards)) {
        indicator.classList.add('active');
      }
    });
  }

  function calculateVisibleCards() {
    const containerWidth = carouselContainer.offsetWidth;
    if (projectCards.length > 0) {
      cardMargin = parseFloat(getComputedStyle(projectCards[0]).marginRight);
      const cardWidthWithMargin = projectCards[0].offsetWidth + (cardMargin * 2);
      visibleCards = Math.floor(containerWidth / cardWidthWithMargin);
      if (visibleCards === 0) visibleCards = 1;
    } else {
      visibleCards = 1;
    }
  }

  prevButton.addEventListener('click', () => {
    currentIndex += visibleCards;
    updateCarousel();
  });

  nextButton.addEventListener('click', () => {
    currentIndex -= visibleCards;
    updateCarousel();
  });


  function openModal(project) {
    modalProjectImage.src = project.image;
    modalProjectImage.alt = project.title;
    modalProjectTitle.textContent = project.title;
    modalProjectDescription.textContent = project.description;

    modalProjectFeatures.innerHTML = '';
    project.features.forEach(feature => {
      const li = document.createElement('li');
      li.innerHTML = `<i class="fas fa-check-circle"></i> ${feature}`;
      modalProjectFeatures.appendChild(li);
    });

    modalGithubBtn.href = project.githubUrl;
    modalVisitBtn.href = project.visitUrl;

    modalGithubBtn.style.display = project.githubUrl && project.githubUrl !== '#' ? 'flex' : 'none';
    modalVisitBtn.style.display = project.visitUrl && project.visitUrl !== '#' ? 'flex' : 'none';

    scrollPosition = window.scrollY;
    document.body.style.top = `-${scrollPosition}px`;
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    projectModal.style.display = 'flex';
  }

  function closeModal() {
    projectModal.style.display = 'none';
    
    // Desativa a rolagem suave temporariamente
    document.documentElement.style.scrollBehavior = 'auto';
    
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    
    window.scrollTo(0, scrollPosition);
    
    // Restaura a rolagem suave global no próximo frame
    requestAnimationFrame(() => {
      document.documentElement.style.scrollBehavior = '';
    });
  }

  closeModalBtn.addEventListener('click', closeModal);
  projectModal.addEventListener('click', (event) => {
    if (event.target === projectModal) {
      closeModal();
    }
  });

  function renderProjects() {
    projectsData.forEach(project => {
      const projectCard = document.createElement('div');
      projectCard.classList.add('project-card');
      projectCard.dataset.projectId = project.id;

      projectCard.innerHTML = `
        <img src="${project.image}" alt="${project.title}" />
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-links">
          <a href="${project.githubUrl}" target="_blank" class="btn-project"><i class="fab fa-github"></i> Ver no GitHub</a>
          <button class="btn-project btn-details">Detalhes</button>
        </div>
      `;
      carouselTrack.appendChild(projectCard);
    });

    projectCards = document.querySelectorAll('#projetos .project-card');

    document.querySelectorAll('.btn-details').forEach(button => {
      button.addEventListener('click', (event) => {
        const card = event.target.closest('.project-card');
        const projectId = parseInt(card.dataset.projectId, 10);
        const project = projectsData.find(p => p.id === projectId);

        if (project) {
          openModal(project);
        }
      });
    });

    initCarousel();
  }

  async function loadProjects() {
    try {
      const response = await fetch('assets/data/projects.json');
      projectsData = await response.json();
      renderProjects();
    } catch (error) {
      console.error('Erro ao carregar os projetos:', error);
      carouselTrack.innerHTML = '<p>Não foi possível carregar os projetos. Tente novamente mais tarde.</p>';
    }
  }

  function initCarousel() {
    calculateVisibleCards();
    createIndicators();
    updateCarousel();
  }

  window.addEventListener('resize', () => {
    initCarousel();
  });

  loadProjects();
});