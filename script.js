// script.js

// Smooth scroll for buttons/links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Highlight nav link on scroll (if you add a nav bar later)
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const scrollPos = window.scrollY + 200; // Adjust offset
    sections.forEach(section => {
        if(scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
            section.classList.add('active');
        } else {
            section.classList.remove('active');
        }
    });
});

// Optional: simple alert on project click
document.querySelectorAll('.project-card a').forEach(link => {
    link.addEventListener('click', () => {
        console.log("Opening project link...");
    });
});
// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
