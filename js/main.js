document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
    }

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                if (nav.classList.contains('active')) {
                    nav.classList.remove('active');
                }
            }
        });
    });

    // Form Submission (Lead Magnet)
    const auditForm = document.getElementById('auditForm');
    if (auditForm) {
        auditForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Capture form data
            const negocio = document.getElementById('negocio').value;
            const canal = document.getElementById('canal').value;
            const dolor = document.getElementById('dolor').value;
            // We don't necessarily need to send the whatsapp number back to us via whatsapp, 
            // as we will see their number when they message us.
            
            // Build WhatsApp Message
            const phoneNumber = "51999999999"; // Replace with agency number
            const text = `Hola, quiero mi diagnóstico GRATIS.%0A%0A🏢 Negocio: ${negocio}%0A🛒 Vendo en: ${canal}%0A😫 Problema: ${dolor}`;
            
            // Redirect to WhatsApp
            const url = `https://wa.me/${phoneNumber}?text=${text}`;
            window.open(url, '_blank');
            
            auditForm.reset();
        });
    }

    // Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.problem-card, .service-card, .testimonial-card, .faq-item').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});