document.addEventListener('DOMContentLoaded', () => {
    // Add simple mobile menu toggle interaction
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');

    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', () => {
            // A basic toggle since we don't have a complex mobile menu set up yet
            const isDisplayed = window.getComputedStyle(mainNav).display !== 'none';
            if (isDisplayed) {
                mainNav.style.display = 'none';
            } else {
                mainNav.style.display = 'block';
                mainNav.style.position = 'absolute';
                mainNav.style.top = '100%';
                mainNav.style.left = '0';
                mainNav.style.width = '100%';
                mainNav.style.backgroundColor = 'var(--surface-color)';
                mainNav.style.padding = '1rem';
                mainNav.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
                
                const ul = mainNav.querySelector('ul');
                ul.style.flexDirection = 'column';
                ul.style.alignItems = 'center';
            }
        });
    }

    // Share buttons interaction
    const shareBtns = document.querySelectorAll('.share-btn');
    shareBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const platform = this.getAttribute('aria-label');
            
            // Simple visual feedback
            const originalText = this.innerText;
            this.innerText = '✓';
            this.style.backgroundColor = '#10b981'; // Success green
            this.style.color = '#fff';
            this.style.borderColor = '#10b981';
            
            if (platform === 'Copiar link') {
                navigator.clipboard.writeText(window.location.href).catch(err => {
                    console.error('Failed to copy: ', err);
                });
            }
            
            setTimeout(() => {
                this.innerText = originalText;
                this.style.backgroundColor = '';
                this.style.color = '';
                this.style.borderColor = '';
            }, 2000);
        });
    });

    // Add scroll reveal effect for images
    const images = document.querySelectorAll('.article-inline-image, .article-footer-image');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    images.forEach(img => {
        img.style.opacity = 0;
        img.style.transform = 'translateY(20px)';
        img.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(img);
    });
});
