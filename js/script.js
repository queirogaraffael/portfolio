// Alternar tema (modo claro/escuro)
const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', () => {
    // Adiciona ou remove a classe 'dark-mode' no body
    document.body.classList.toggle('dark-mode');
});

// Smooth scroll para navegação nas âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        // Rola a página até a seção indicada pela âncora
        document.querySelector(this.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });
    });
});
