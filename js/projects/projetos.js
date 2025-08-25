import { projects } from '../data/projects-data.js';

document.addEventListener('DOMContentLoaded', function() {
  const projectsGrid = document.getElementById('projects-grid-container');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectModal = document.getElementById('project-modal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  // --- Funções de Renderização e Filtro ---
  
  function renderProjects(projectsToRender) {
    projectsGrid.innerHTML = '';
    projectsToRender.forEach(project => {
      const projectCard = document.createElement('div');
      projectCard.classList.add('project-card');
      projectCard.dataset.category = project.category;
      projectCard.dataset.projectId = project.id;
      
      projectCard.innerHTML = `
        <div class="project-image">
          <img src="${project.image}" alt="${project.title}" />
          <span class="project-category">${project.category}</span>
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
              <a href="${project.githubUrl}" class="btn-github" title="GitHub" target="_blank">
                <i class="fab fa-github"></i>
              </a>
            </div>
          </div>
        </div>
      `;
      projectsGrid.appendChild(projectCard);
    });
  }
  
  // Renderiza todos os projetos ao carregar
  renderProjects(projects);
  
  // Funcionalidade de filtro
  filterButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const filter = button.dataset.filter;
      
      const filteredProjects = projects.filter(project => {
        return filter === 'all' || project.category === filter;
      });
      renderProjects(filteredProjects);
    });
  });

  // --- Funcionalidade do Modal de Detalhes ---

  projectsGrid.addEventListener('click', (e) => {
    const detailsButton = e.target.closest('.btn-details');
    if (!detailsButton) return;
    
    const projectCard = e.target.closest('.project-card');
    const projectId = projectCard.dataset.projectId;
    const project = projects.find(p => p.id == projectId);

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
      visitBtn.href = project.visitUrl;
      if (project.visitUrl && project.visitUrl !== '#') {
        visitBtn.style.display = 'inline-block';
      } else {
        visitBtn.style.display = 'none';
      }

      projectModal.style.display = 'flex';
      document.body.classList.add('no-scroll');
    }
  });

  closeModalBtn.addEventListener('click', () => {
    projectModal.style.display = 'none';
    document.body.classList.remove('no-scroll');
  });

  window.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      projectModal.style.display = 'none';
      document.body.classList.remove('no-scroll');
    }
  });
});
