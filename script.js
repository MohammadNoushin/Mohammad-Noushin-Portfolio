/* ===========================
   Script.js for Portfolio
=========================== */

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a, .cta-button').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if(targetSection){
            window.scrollTo({
                top: targetSection.offsetTop - 70, // Adjust for navbar height
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect (change background on scroll)
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if(window.scrollY > 50){
        navbar.style.background = '#111';
        navbar.style.boxShadow = '0 4px 10px rgba(0,0,0,0.3)';
    } else {
        navbar.style.background = '#222';
        navbar.style.boxShadow = 'none';
    }
});

// Highlight active section in navbar
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links li a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 80;
        const sectionHeight = section.clientHeight;
        if(window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight){
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if(link.getAttribute('href').includes(current)){
            link.classList.add('active');
        }
    });
});

// Optional: Fade-in animation for sections on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('fade-in');
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('section, .project-card, .skill-card, .cert-card').forEach(el => {
    observer.observe(el);
});
