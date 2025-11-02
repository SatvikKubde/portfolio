document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Active Link Highlighting on Scroll ---
    const navLinks = document.querySelectorAll('nav ul li a');
    const allSections = document.querySelectorAll('section'); // Get all sections
    const scrollToTopBtn = document.querySelector('.scroll-to-top');

    function updateActiveLink() {
        let currentSectionId = 'hero'; // Default to hero
        
        allSections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 150) { // 150px offset
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });

        // --- 2. Scroll-to-Top Button Visibility ---
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink(); // Run on load

    // --- 3. Typing Animation ---
    const typingSpan = document.getElementById('typing-span');
    const words = ["Computer Science Student.", "Java Developer.", "Tech Enthusiast."];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];
        const typeSpeed = isDeleting ? 75 : 150;

        // Set text
        typingSpan.textContent = currentWord.substring(0, charIndex);

        // Logic
        if (!isDeleting && charIndex < currentWord.length) {
            charIndex++;
        } else if (isDeleting && charIndex > 0) {
            charIndex--;
        } else {
            isDeleting = !isDeleting;
            if (!isDeleting) {
                wordIndex = (wordIndex + 1) % words.length;
            }
        }

        const delay = isDeleting ? typeSpeed : (charIndex === currentWord.length ? 2000 : typeSpeed);
        setTimeout(type, delay);
    }
    type(); // Start typing

    // --- 4. Fade-in on Scroll Animation ---
    const fadeSections = document.querySelectorAll('.content-section');

    const observerOptions = {
        root: null, // observes intersections relative to the viewport
        rootMargin: '0px',
        threshold: 0.15 // 15% of the item must be visible
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: unobserve after it's visible so it doesn't re-animate
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    fadeSections.forEach(section => {
        sectionObserver.observe(section);
    });

});