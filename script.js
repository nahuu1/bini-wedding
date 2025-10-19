document.addEventListener('DOMContentLoaded', () => {

    // --- Marquee Setup ---
    const marqueeContent = document.querySelector('.marquee-content');
    if (marqueeContent) {
        const marqueeImages = Array.from(marqueeContent.children);
        marqueeImages.forEach(img => {
            const clone = img.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            marqueeContent.appendChild(clone);
        });
    }
    
    // --- Lightbox Functionality ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const galleryImages = document.querySelectorAll('.gallery-img');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');

    let currentIndex = 0;
    const imageSources = Array.from(galleryImages).map(img => img.src);
    // Use a Set to get unique sources for navigation, avoiding duplicates in the lightbox flow.
    const uniqueImageSources = [...new Set(imageSources)];

    const openLightbox = (index) => {
        const currentSrc = imageSources[index];
        // Find the index in the unique array to navigate correctly
        currentIndex = uniqueImageSources.indexOf(currentSrc);
        lightboxImg.src = uniqueImageSources[currentIndex];
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    };
    
    const showNextImage = () => {
        currentIndex = (currentIndex + 1) % uniqueImageSources.length;
        lightboxImg.src = uniqueImageSources[currentIndex];
    };

    const showPrevImage = () => {
        currentIndex = (currentIndex - 1 + uniqueImageSources.length) % uniqueImageSources.length;
        lightboxImg.src = uniqueImageSources[currentIndex];
    };

    galleryImages.forEach((img, index) => {
        img.addEventListener('click', () => openLightbox(index));
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', showPrevImage);
    if (nextBtn) nextBtn.addEventListener('click', showNextImage);
    
    // Close lightbox on click outside the image
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (lightbox.style.display === 'flex') {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') showNextImage();
            if (e.key === 'ArrowLeft') showPrevImage();
        }
    });

    // --- Falling Petals Effect ---
    const petalContainer = document.getElementById('petal-container');
    if (petalContainer) {
        const createPetal = () => {
            const petal = document.createElement('div');
            petal.classList.add('petal');
            
            petal.style.left = `${Math.random() * 100}vw`;
            petal.style.animationDuration = `${Math.random() * 5 + 8}s`; // 8-13 seconds
            petal.style.animationDelay = `${Math.random() * 5}s`;
            
            const size = Math.random() * 15 + 15; // 15-30px
            petal.style.width = `${size}px`;
            petal.style.height = `${size}px`;
            
            petalContainer.appendChild(petal);
            
            setTimeout(() => {
                petal.remove();
            }, 13000); // Remove after animation finishes
        };

        const numberOfPetals = 20;
        for (let i = 0; i < numberOfPetals; i++) {
            createPetal();
        }
        // Create new petals periodically
        setInterval(createPetal, 1000);
    }
});

