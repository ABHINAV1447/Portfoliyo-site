document.addEventListener('DOMContentLoaded', () => {

    // 1. Typewriter Effect for Hero Section
    const typeWriterElement = document.getElementById('typewriter');
    const words = [
        "Android Application Development",
        "Power Apps & Automation",
        "Database Management",
        "ASP.NET Web Apps"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isTypingEnded = false;

    function typeWriter() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            typeWriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typeWriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; // Pause before deleting
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Pause before writing next word
        }

        setTimeout(typeWriter, typeSpeed);
    }

    // Start typewriter
    setTimeout(typeWriter, 1000);


    // 2. Animated Counter for Metrics
    const counters = document.querySelectorAll('.counter');
    const speed = 50; // lower is slower counting animation

    const animateCounters = (counter) => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        // Check if value has decimal
        const isFloat = counter.getAttribute('data-target').includes('.');

        const inc = target / speed;

        if (count < target) {
            if (isFloat) {
                counter.innerText = (count + inc).toFixed(1);
            } else {
                counter.innerText = Math.ceil(count + inc);
            }
            setTimeout(() => animateCounters(counter), 40);
        } else {
            counter.innerText = target;
        }
    };

    // Intersection Observer to trigger counter animation when in view
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const runCountersIfVisible = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const countersInView = entry.target.querySelectorAll('.counter');
                countersInView.forEach(animateCounters);
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    const metricsContainer = document.querySelector('.metrics-container');
    if (metricsContainer) {
        runCountersIfVisible.observe(metricsContainer);
    }


    // 3. Scrollspy Navbar (Highlight active section)
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.glass-nav a');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            // If scrolled past the section top (with offset)
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 4. Contact Form Default Prevent (Mock transmit)
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = "Transmitting Data...";

            setTimeout(() => {
                btn.innerText = "Transmission Complete ✓";
                btn.style.backgroundColor = "var(--accent-secondary)";
                btn.style.color = "#fff";
                form.reset();

                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.backgroundColor = "var(--accent-primary)";
                    btn.style.color = "#000";
                }, 3000);
            }, 1500);
        });
    }

});
