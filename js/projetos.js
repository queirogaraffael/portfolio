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

  let mobileIndex = 0;
  let desktopIndex = 0;
  let visibleCards = 0;
  let cardMargin = 0;
  let projectCards = [];
  let projectsData = [];
  let activeModalProjectId = null;

  function getCurrentLang() {
    return (window.i18n && window.i18n.getCurrentLang()) || window.currentLang || 'en';
  }

  function getLocalizedProject(project) {
    const lang = getCurrentLang();
    const localized = project.i18n && project.i18n[lang];
    return {
      ...project,
      title: localized ? localized.title : project.title,
      description: localized ? localized.description : project.description,
      features: localized ? localized.features : project.features
    };
  }

  function getUiText(key, fallback) {
    if (window.i18n && typeof window.i18n.t === 'function') {
      return window.i18n.t(key) || fallback;
    }
    return fallback;
  }

  function createIndicators() {
    indicatorsContainer.innerHTML = '';
    if (projectCards.length === 0) return;

    const isMobile = window.innerWidth <= 768;
    const numIndicators = isMobile ? projectCards.length : Math.ceil(projectCards.length / 3);

    for (let i = 0; i < numIndicators; i++) {
      const indicator = document.createElement('div');
      indicator.classList.add('indicator');
      if (isMobile && i === mobileIndex) indicator.classList.add('active');
      if (!isMobile && i === desktopIndex) indicator.classList.add('active');
      
      indicator.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.innerWidth <= 768) {
          mobileIndex = i;
        } else {
          desktopIndex = i;
        }
        updateCarousel();
      });

      indicatorsContainer.appendChild(indicator);
    }
  }

  function updateCarousel() {
    const isMobile = window.innerWidth <= 768;
    let targetIndex = 0;
    const maxIndex = projectCards.length - visibleCards;

    if (isMobile) {
      if (mobileIndex < 0) mobileIndex = 0;
      if (mobileIndex > maxIndex) mobileIndex = maxIndex;
      targetIndex = mobileIndex;
    } else {
      const totalDesktopPages = Math.ceil(projectCards.length / 3);
      if (totalDesktopPages > 0) {
        if (desktopIndex < 0) {
          desktopIndex = totalDesktopPages - 1;
        } else if (desktopIndex >= totalDesktopPages) {
          desktopIndex = 0;
        }
      } else {
        desktopIndex = 0;
      }
      
      targetIndex = desktopIndex * 3;
      if (targetIndex > maxIndex) targetIndex = maxIndex;
    }

    if (targetIndex < 0) targetIndex = 0;

    const cardWidth = projectCards.length > 0 ? projectCards[0].offsetWidth + (cardMargin * 2) : 0;
    carouselTrack.style.transform = `translateX(-${targetIndex * cardWidth}px)`;
    updateIndicators();
  }

  function updateIndicators() {
    const isMobile = window.innerWidth <= 768;
    const indicators = document.querySelectorAll('#projetos .indicator');
    
    const expectedDots = isMobile ? projectCards.length : Math.ceil(projectCards.length / 3);
    if (indicators.length !== expectedDots && projectCards.length > 0) {
      createIndicators();
      return;
    }

    indicators.forEach((indicator, index) => {
      indicator.classList.remove('active');
      if (isMobile && index === mobileIndex) {
        indicator.classList.add('active');
      } else if (!isMobile && index === desktopIndex) {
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

  prevButton.addEventListener('click', (e) => {
    e.stopPropagation();
    if (window.innerWidth <= 768) {
      mobileIndex--;
    } else {
      desktopIndex--;
    }
    updateCarousel();
  });

  nextButton.addEventListener('click', (e) => {
    e.stopPropagation();
    if (window.innerWidth <= 768) {
      mobileIndex++;
    } else {
      desktopIndex++;
    }
    updateCarousel();
  });

  function populateModalContent(rawProject) {
    const project = getLocalizedProject(rawProject);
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
  }

  function openModal(rawProject) {
    activeModalProjectId = rawProject.id;
    populateModalContent(rawProject);

    scrollPosition = window.scrollY;
    document.body.style.top = `-${scrollPosition}px`;
    document.body.style.position = 'fixed';
    document.body.style.width = '100%';
    projectModal.style.display = 'block';
  }

  function closeModal() {
    projectModal.style.display = 'none';
    activeModalProjectId = null;

    document.documentElement.style.scrollBehavior = 'auto';

    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';

    window.scrollTo(0, scrollPosition);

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
    carouselTrack.innerHTML = '';
    const viewGithubText = getUiText('projects.viewGithub', 'View on GitHub');
    const detailsText = getUiText('projects.details', 'Details');

    projectsData.forEach(rawProject => {
      const project = getLocalizedProject(rawProject);
      const projectCard = document.createElement('div');
      projectCard.classList.add('project-card');
      projectCard.dataset.projectId = project.id;

      projectCard.innerHTML = `
        <img src="${project.image}" alt="${project.title}" />
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-links">
          <a href="${project.githubUrl}" target="_blank" class="btn-project"><i class="fab fa-github"></i> <span class="btn-github-label">${viewGithubText}</span></a>
          <button class="btn-project btn-details">${detailsText}</button>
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

  function updateProjectsLanguage() {
    if (!projectsData.length) return;
    const viewGithubText = getUiText('projects.viewGithub', 'View on GitHub');
    const detailsText = getUiText('projects.details', 'Details');

    projectCards.forEach(card => {
      const projectId = parseInt(card.dataset.projectId, 10);
      const rawProject = projectsData.find(p => p.id === projectId);
      if (!rawProject) return;

      const project = getLocalizedProject(rawProject);
      const img = card.querySelector('img');
      const titleEl = card.querySelector('h3');
      const descEl = card.querySelector('p');
      const githubLabel = card.querySelector('.btn-github-label');
      const detailsBtn = card.querySelector('.btn-details');

      if (img) img.alt = project.title;
      if (titleEl) titleEl.textContent = project.title;
      if (descEl) descEl.textContent = project.description;
      if (githubLabel) githubLabel.textContent = viewGithubText;
      if (detailsBtn) detailsBtn.textContent = detailsText;
    });

    if (activeModalProjectId !== null) {
      const activeRawProject = projectsData.find(p => p.id === activeModalProjectId);
      if (activeRawProject) {
        populateModalContent(activeRawProject);
      }
    }
  }

  async function loadProjects() {
    try {
      const response = await fetch('assets/data/projects.json');
      projectsData = await response.json();
      renderProjects();
    } catch (error) {
      console.error('Erro ao carregar os projetos:', error);
      const errMsg = getUiText('projects.loadError', 'Could not load projects. Please try again later.');
      carouselTrack.innerHTML = `<p>${errMsg}</p>`;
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

  window.addEventListener('languageChanged', () => {
    updateProjectsLanguage();
  });

  loadProjects();
});
