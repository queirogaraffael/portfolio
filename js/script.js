// Alternar tema (modo claro/escuro)
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Scroll suave para seções
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });
    });
});

// Mostrar/ocultar categorias de stack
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
