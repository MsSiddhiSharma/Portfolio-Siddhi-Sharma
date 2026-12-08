document.addEventListener('DOMContentLoaded', () => {
    
    // Remove preload class to enable transitions
    document.body.classList.remove('preload');

    // Reveal animations on load
    setTimeout(() => {
        document.body.classList.add('loaded');
        
        // Trigger intersection observers for visible elements
        const animateItems = document.querySelectorAll('.animate-item');
        animateItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('visible');
            }, index * 100); // Stagger entry
        });
    }, 100);

    // Handle Safari/Mobile Browser Back-Forward Cache (BFCache)
    // When user swipes back, the page is restored from memory, so we must reset the transition overlay
    window.addEventListener('pageshow', (event) => {
        if (event.persisted) {
            // Page is loaded from cache
            document.body.classList.remove('page-leaving');
            document.body.classList.add('loaded');
        }
    });

    // Interactive 3D Tilt and Mouse glow effect selectively applied to pointer devices
    const interactiveCards = document.querySelectorAll('.nav-card, .cert-card');
    
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        interactiveCards.forEach(card => {
