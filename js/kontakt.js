const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    document.querySelector('#contact-message').textContent = 'Formulari u plotësua (demo). Mesazhi nuk është dërguar.';
});
