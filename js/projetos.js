document.addEventListener('DOMContentLoaded', async () => {
  const projectGrid = document.getElementById('project-grid');

  const projectModal = document.getElementById('project-modal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalProjectTitle = document.getElementById('modalProjectTitle');
  const modalProjectDescription = document.getElementById('modalProjectDescription');
  const modalProjectImage = document.getElementById('modalProjectImage');
  const modalProjectFeatures = document.getElementById('modalProjectFeatures');
  const modalGithubBtn = document.getElementById('modalGithubBtn');
  const modalVisitBtn = document.getElementById('modalVisitBtn');
  let scrollPosition = 0;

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
      shortDescription: (localized && localized.shortDescription) || project.shortDescription || project.description,
      description: localized ? localized.description : project.description,
      features: localized ? localized.features : project.features,
      tags: project.tags || []
    };
  }

  function getUiText(key, fallback) {
    if (window.i18n && typeof window.i18n.t === 'function') {
      return window.i18n.t(key) || fallback;
    }
    return fallback;
  }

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
    if (!projectGrid) return;
    projectGrid.innerHTML = '';
    const viewGithubText = getUiText('projects.viewGithub', 'View on GitHub');
    const detailsText = getUiText('projects.details', 'Details');

    projectsData.forEach(rawProject => {
      const project = getLocalizedProject(rawProject);
      const projectCard = document.createElement('div');
      projectCard.classList.add('project-card');
      projectCard.dataset.projectId = project.id;

      const tagsHtml = project.tags
        .map(tag => `<span class="project-tag">${tag}</span>`)
        .join('');

      projectCard.innerHTML = `
        <img src="${project.image}" alt="${project.title}" />
        <h3>${project.title}</h3>
        <p>${project.shortDescription}</p>
        <div class="project-tags">${tagsHtml}</div>
        <div class="project-links">
          <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-project"><i class="fab fa-github"></i> <span class="btn-github-label">${viewGithubText}</span></a>
          <button type="button" class="btn-project btn-details">${detailsText}</button>
        </div>
      `;
      projectGrid.appendChild(projectCard);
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
      if (descEl) descEl.textContent = project.shortDescription;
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
      if (projectGrid) {
        projectGrid.innerHTML = `<p>${errMsg}</p>`;
      }
    }
  }

  window.addEventListener('languageChanged', () => {
    updateProjectsLanguage();
  });

  loadProjects();
});
