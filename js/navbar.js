document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    const overlay = document.querySelector('.navbar-overlay');
    const navLinks = document.querySelectorAll('nav ul li a');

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

    menuToggle.addEventListener('click', function () {
        nav.classList.toggle('active');
        if (nav.classList.contains('active')) {
            overlay.classList.add('active');
        } else {
            overlay.classList.remove('active');
        }
    });

    overlay.addEventListener('click', function () {
        nav.classList.remove('active');
        overlay.classList.remove('active');
    });

    // Fechar menu ao clicar em qualquer link do menu
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            nav.classList.remove('active');
            overlay.classList.remove('active');
        });
    });
}); 