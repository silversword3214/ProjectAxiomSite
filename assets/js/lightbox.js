// Lightbox toiminnallisuus
document.addEventListener('DOMContentLoaded', function() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.lightbox .close');

    // Avaa lightbox kun klikataan gallerian kuvaa
    document.querySelectorAll('.screenshot-gallery img').forEach(img => {
        img.addEventListener('click', function() {
            lightboxImg.src = this.src;
            lightbox.classList.add('show');
        });
    });

    // Sulje klikkaamalla rastia
    closeBtn.addEventListener('click', function() {
        lightbox.classList.remove('show');
    });

    // Sulje klikkaamalla lightboxin taustaa
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.classList.remove('show');
        }
    });

    // Sulje ESC-näppäimellä
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('show')) {
            lightbox.classList.remove('show');
        }
    });
});