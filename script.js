
// Select HTML Elements
const header = document.getElementById('siteHeader');
const navLinks = document.getElementById('navLinks');
const menuToggle = document.getElementById('menuToggle');

const links = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');


// 1. Change Navbar Style When Scrolling

function updateHeader() {
    if (window.scrollY > 40) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', updateHeader);

// Run once when page loads
updateHeader();


// 2. Mobile Navigation Menu

menuToggle.addEventListener('click', () => {

    const isOpen = navLinks.classList.toggle('open');

    menuToggle.classList.toggle('open', isOpen);

    menuToggle.setAttribute(
        'aria-expanded',
        String(isOpen)
    );

});


// 3. Close Mobile Menu After Clicking a Link

links.forEach((link) => {

    link.addEventListener('click', () => {

        navLinks.classList.remove('open');

        menuToggle.classList.remove('open');

        menuToggle.setAttribute(
            'aria-expanded',
            'false'
        );

    });

});


// 4. Highlight Active Navigation Link While Scrolling

const sectionObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                links.forEach((link) => {

                    link.classList.toggle(
                        'active',
                        link.getAttribute('href') ===
                        `#${entry.target.id}`
                    );

                });

            }

        });

    },
    {
        rootMargin: '-35% 0px -55% 0px'
    }
);


// Observe All Website Sections

sections.forEach((section) => {
    sectionObserver.observe(section);
});


// 5. Automatically Update Footer Year

document.getElementById('year').textContent =
    new Date().getFullYear();

