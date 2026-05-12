// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Scroll reveal observer
    const hiddenElements = document.querySelectorAll('.team-card, .property-card, .dha-cta, .hero-content');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // stop observing once visible
            }
        });
    }, { threshold: 0.15 });

    hiddenElements.forEach(el => {
        el.classList.add('hidden-init');
        observer.observe(el);
    });

    // trigger visibility for elements already in view on load
    setTimeout(() => {
        hiddenElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if(rect.top < window.innerHeight - 100) {
                el.classList.add('visible');
            }
        });
    }, 100);

    // fallback logo if image fails to load
    const logoImg = document.querySelector('.logo-img');
    if(logoImg) {
        logoImg.addEventListener('error', function() {
            this.style.display = 'none';
            const fallback = document.getElementById('fallbackLogo');
            if(fallback) fallback.style.display = 'flex';
        });
        // also check if image already failed
        if(logoImg.complete && logoImg.naturalWidth === 0) {
            logoImg.style.display = 'none';
            const fallback = document.getElementById('fallbackLogo');
            if(fallback) fallback.style.display = 'flex';
        }
    }

    // smooth scroll for navigation links
    const navLinks = document.querySelectorAll('.nav-links a, .btn-primary, .btn-outline');
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const hash = this.getAttribute('href');
            if(hash && hash.startsWith('#')) {
                e.preventDefault();
                const targetId = hash.substring(1);
                const targetElement = document.getElementById(targetId);
                if(targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
});

html += `
    <div class="property-card">
        <div class="property-img">
            <img src="${p.imageurl || 'https://placehold.co/600x400?text=Property+Image'}" 
                 alt="${p.title}" 
                 loading="lazy"
                 onerror="this.src='https://placehold.co/600x400?text=No+Image'; this.onerror=null;">
        </div>
        ...
    </div>
`;