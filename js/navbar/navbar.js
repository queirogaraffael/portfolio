document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.querySelector('.navbar');

    if (!navbar) {
        console.error("Elemento com a classe '.navbar' não encontrado.");
        return;
    }

    function updateNavbar() {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
            navbar.style.backdropFilter = 'blur(5px)';
        } else {
            navbar.style.backgroundColor = 'transparent';
            navbar.style.backdropFilter = 'none';
        }
    }

    updateNavbar();
    window.addEventListener('scroll', updateNavbar);
});