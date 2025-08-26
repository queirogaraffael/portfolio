document.addEventListener('DOMContentLoaded', async function() {
  const projectsGrid = document.getElementById('projects-grid-container');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectModal = document.getElementById('project-modal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  let projects = [];
  let scrollPosition = 0; // Guarda a posição do scroll ao abrir modal

  // --- Util: normaliza category para sempre ser array ---
  const normalizeProject = (p) => ({
    ...p,
    category: Array.isArray(p.category) ? p.category : [p.category].filter(Boolean)
  });

  // --- Carregar JSON ---
  try {
    const response = await fetch('/assets/data/projects.json');
    const data = await response.json();
    projects = data.map(normalizeProject);
  } catch (error) {
    console.error("Erro ao carregar os projetos:", error);
  }

  // --- Renderizar Projetos ---
  function renderProjects(projectsToRender) {
    projectsGrid.innerHTML = '';

    projectsToRender.forEach(project => {
      const projectCard = document.createElement('div');
      projectCard.classList.add('project-card');
      projectCard.dataset.category = project.category.join(',');
      projectCard.dataset.projectId = project.id;

      const categoriesLabel = project.category.join(', ');
      const visitUrl = project.visitUrl ?? '#';

      projectCard.innerHTML = `
        <div class="project-image">
          <img src="${project.image}" alt="${project.title}" />
          <span class="project-category">${categoriesLabel}</span>
        </div>
        <div class="project-content">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="project-tags">
            ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
          </div>
          <div class="project-links">
            <button class="btn-details">
              <i class="fas fa-eye"></i> Details
            </button>
            <div class="project-actions">
              <a href="${project.githubUrl}" class="btn-github" title="GitHub" target="_blank" rel="noopener">
                <i class="fab fa-github"></i>
              </a>
              ${visitUrl && visitUrl !== '#' ? `
                <a href="${visitUrl}" class="btn-visit" title="Visitar" target="_blank" rel="noopener">
                  <i class="fas fa-external-link-alt"></i>
                </a>` : ''}
            </div>
          </div>
        </div>
      `;
      projectsGrid.appendChild(projectCard);
    });
  }

  // Renderiza todos os projetos ao carregar
  renderProjects(projects);

  // --- Filtro de Projetos ---
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const filter = button.dataset.filter;

      const filteredProjects = projects.filter(project => {
        return filter === 'all' || project.category.includes(filter);
      });

      renderProjects(filteredProjects);
    });
  });

  // --- Abrir Modal ---
  projectsGrid.addEventListener('click', (e) => {
    const detailsButton = e.target.closest('.btn-details');
    if (!detailsButton) return;

    const projectCard = e.target.closest('.project-card');
    const projectId = projectCard.dataset.projectId;
    const project = projects.find(p => String(p.id) === String(projectId));

    if (project) {
      document.getElementById('modalProjectImage').src = project.image;
      document.getElementById('modalProjectImage').alt = project.title;
      document.getElementById('modalProjectTitle').textContent = project.title;
      document.getElementById('modalProjectDescription').textContent = project.description;

      const tagsContainer = document.getElementById('modalProjectTags');
      tagsContainer.innerHTML = project.tags.map(tag => `<span>${tag}</span>`).join('');

      const featuresList = document.getElementById('modalProjectFeatures');
      featuresList.innerHTML = project.features.map(feature => `<li><i class="fas fa-check-circle"></i> ${feature}</li>`).join('');

      document.getElementById('modalGithubBtn').href = project.githubUrl;

      const visitBtn = document.getElementById('modalVisitBtn');
      const hasVisit = project.visitUrl && project.visitUrl !== '#';
      visitBtn.href = hasVisit ? project.visitUrl : '#';
      visitBtn.style.display = hasVisit ? 'inline-block' : 'none';

      scrollPosition = window.scrollY; // guarda scroll
      document.body.style.top = `-${scrollPosition}px`;
      projectModal.style.display = 'flex';
      document.body.classList.add('no-scroll');
    }
  });

  // --- Fechar Modal ---
  function closeModal() {
    projectModal.style.display = 'none';
    document.body.classList.remove('no-scroll');
    document.body.style.top = '';
    window.scrollTo(0, scrollPosition); // restaura scroll
  }

  closeModalBtn.addEventListener('click', (e) => {
    e.preventDefault();
    closeModal();
  });

  window.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      e.preventDefault();
      closeModal();
    }
  });
});
