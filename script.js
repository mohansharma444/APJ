document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinksList = document.querySelectorAll('.nav-links a');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('nav-active');
            mobileToggle.classList.toggle('toggle');
        });

        // Close menu when a link is clicked
        navLinksList.forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('nav-active')) {
                    navMenu.classList.remove('nav-active');
                    mobileToggle.classList.remove('toggle');
                }
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (event) => {
            const isClickInsideMenu = navMenu.contains(event.target);
            const isClickOnToggle = mobileToggle.contains(event.target);
            if (!isClickInsideMenu && !isClickOnToggle && navMenu.classList.contains('nav-active')) {
                navMenu.classList.remove('nav-active');
                mobileToggle.classList.remove('toggle');
            }
        });
    }

    // 2. Sticky Header scroll effect
    const header = document.getElementById('header');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once in case page loads scrolled down

    // 3. Active Nav Link on Scroll
    const sections = document.querySelectorAll('section');
    const scrollSpy = () => {
        let currentSectionId = 'home';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // adjust offset for sticky header
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinksList.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', scrollSpy);
    scrollSpy(); // Run once at start

    // 4. Scroll Animations using IntersectionObserver
    const animatedElements = document.querySelectorAll('.anim-el');

    if ('IntersectionObserver' in window) {
        const animationObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('anim-active');
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        animatedElements.forEach(el => {
            animationObserver.observe(el);
        });
    } else {
        // Fallback for older browsers
        animatedElements.forEach(el => {
            el.classList.add('anim-active');
        });
    }

    // 5. Contact Form Validation and Submission Simulation
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Fetch inputs
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value.trim();

            // Simple validation check
            if (!name || !email || !phone || !message) {
                formStatus.className = 'form-status error';
                formStatus.textContent = 'Please fill out all required fields.';
                return;
            }

            // Phone format check (optional basic validation)
            const phoneRegex = /^[0-9+\s-]{8,15}$/;
            if (!phoneRegex.test(phone)) {
                formStatus.className = 'form-status error';
                formStatus.textContent = 'Please enter a valid phone number.';
                return;
            }

            // Simulate form submission
      const whatsappMessage =
`*New APJ Career Inquiry*

Name: ${name}
Email: ${email}
Phone: ${phone}
Service: ${service}

Message:
${message}`;

const whatsappUrl =
`https://wa.me/918239399199?text=${encodeURIComponent(whatsappMessage)}`;

window.open(whatsappUrl, '_blank');

contactForm.reset();

formStatus.className = 'form-status success';
formStatus.textContent = 'Opening WhatsApp...';
formStatus.style.display = 'block';

        });
    }
});