document.addEventListener('DOMContentLoaded', () => {
    console.log('Grow Boost Digital Website Loaded');

    // Sticky Navbar Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
        } else {
            navbar.style.padding = '16px 0';
            navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
        }
    });

    // Mobile Menu Toggle (Basic)
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    // Will implement full mobile menu logic in next steps
    mobileToggle.addEventListener('click', () => {
        const navLinks = document.querySelector('.nav-links');
        navLinks.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            document.querySelector('.nav-links').classList.remove('active');
            mobileToggle.classList.remove('active');
        });
    });
});
