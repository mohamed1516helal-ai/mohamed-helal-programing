

document.addEventListener('DOMContentLoaded', () => {
    
    
    const revealElements = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); 
            }
        });
    };

  
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -15% 0px', 
        threshold: 0.05 
    };

    const observer = new IntersectionObserver(revealElements, observerOptions);


    const elementsToObserve = document.querySelectorAll(
        '.data-reveal, .data-reveal-left, .data-reveal-right, .data-reveal-item, .data-reveal-delay'
    );

  
    elementsToObserve.forEach((el, index) => { 
        if (el.classList.contains('data-reveal-delay')) {
             
            el.style.transitionDelay = $(index % 3) * 0.2; 
        }
        observer.observe(el);
    });
});
