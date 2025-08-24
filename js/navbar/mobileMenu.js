document.addEventListener('DOMContentLoaded', function () {
    const nav = document.querySelector('nav');
    const menuToggle = document.querySelector('.menu-toggle');
    const overlay = document.querySelector('.navbar-overlay');
    const navLinks = document.querySelectorAll('nav ul li a');

    if (!menuToggle || !nav || !overlay) {
        console.error("Um ou mais elementos do menu não foram encontrados.");
        return;
    }

    menuToggle.addEventListener('click', function () {
        nav.classList.toggle('active');
        overlay.classList.toggle('active', nav.classList.contains('active'));
    });

    overlay.addEventListener('click', function () {
        nav.classList.remove('active');
        overlay.classList.remove('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            nav.classList.remove('active');
            overlay.classList.remove('active');
        });
    });
});