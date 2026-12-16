document.addEventListener('DOMContentLoaded', () => {
    const openLink = document.getElementById('open-lightbox-link');
    if (!openLink) return;
    const imageSrc = openLink.querySelector('img').src;

    const lightboxOverlay = document.createElement('div');
    lightboxOverlay.className = 'lightbox-overlay';

    const lightboxContent = document.createElement('div');
    lightboxContent.className = 'lightbox-content';

    const lightboxImage = document.createElement('img');
    lightboxImage.src = imageSrc;
    lightboxImage.alt = 'Imagem Ampliada';

    const closeButton = document.createElement('span');
    closeButton.className = 'lightbox-close';
    closeButton.innerHTML = '&times;'; // O símbolo 'x'

    lightboxContent.appendChild(lightboxImage);
    lightboxOverlay.appendChild(lightboxContent);
    lightboxOverlay.appendChild(closeButton);
    document.body.appendChild(lightboxOverlay);

    openLink.addEventListener('click', (e) => {
        e.preventDefault();
        lightboxOverlay.classList.add('active');
    });

    closeButton.addEventListener('click', () => {
        lightboxOverlay.classList.remove('active');
    });

    lightboxOverlay.addEventListener('click', (e) => {
        if (e.target === lightboxOverlay) {
            lightboxOverlay.classList.remove('active');
        }
    });
});