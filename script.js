const hamburgerMenu = document.getElementById('hamburgerMenu');
const navLinks = document.getElementById('navLinks');

hamburgerMenu.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburgerMenu.classList.toggle('is-open', isOpen);
    hamburgerMenu.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburgerMenu.classList.remove('is-open');
        hamburgerMenu.setAttribute('aria-expanded', 'false');
    });
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        hamburgerMenu.classList.remove('is-open');
        hamburgerMenu.setAttribute('aria-expanded', 'false');
        hamburgerMenu.focus();
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navLinks.classList.remove('open');
        hamburgerMenu.classList.remove('is-open');
        hamburgerMenu.setAttribute('aria-expanded', 'false');
    }
});