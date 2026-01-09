document.addEventListener('DOMContentLoaded', () => {

    // --- Scroll Animations ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    const animatedElements = document.querySelectorAll(
        '.feature-text, .browser-frame, .bento-card, .hero h1, .hero p, .hero-buttons, .mini-feature'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease-out, transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        observer.observe(el);
    });

    // --- 3D Hero Tilt Effect ---
    const heroWrapper = document.querySelector('.hero-wrapper');
    const heroBrowser = document.querySelector('#heroBrowser');

    if (heroWrapper && heroBrowser) {
        document.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;

            // Calculate percentage from center (-1 to 1)
            const xPos = (clientX / innerWidth - 0.5) * 2;
            const yPos = (clientY / innerHeight - 0.5) * 2;

            // Rotate based on mouse position (Max rotation 5deg)
            // Note: We maintain the initial generic x-rotation and add to it
            heroBrowser.style.transform = `
                perspective(2000px)
                rotateX(${5 - yPos * 5}deg)
                rotateY(${xPos * 5}deg)
            `;
        });
    }
});
