// Initialisation des variables

const navbar = document.querySelector('#navbar');
const toogle = document.querySelector('#toogle');
const links = document.querySelectorAll('#navbar a')

// Event listeners

toogle.addEventListener('click', () => {
    navbar.classList.toggle('hidden')
});

links.forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.add('hidden')
    });
});

document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && !toogle.contains(e.target)) {
        navbar.classList.add('hidden');
    }
});

