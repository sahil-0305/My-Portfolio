const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');

function setMenu(open) {
    navbar.classList.toggle('active', open);
    menuIcon.classList.toggle('fa-xmark', open);
    menuIcon.classList.toggle('fa-bars', !open);
}
menuIcon.onclick = () => setMenu(!navbar.classList.contains('active'));
menuIcon.onkeydown = e => { if (e.key === 'Enter') menuIcon.click(); };
navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));

window.addEventListener('scroll', () => {
    const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 5;
    let current = 'home';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 150) current = sec.id;
    });
    if (atBottom) current = 'contact';
    navLinks.forEach(link =>
        link.classList.toggle('active', link.getAttribute('href') === '#' + current));
});
