function scaleContent() {
    const wrapper = document.querySelector('.scale-wrapper');
    
    if (!wrapper) {
        console.warn('Scale wrapper not found');
        return;
    }
    
    const baseWidth = 2600;
    const currentWidth = window.innerWidth;
    
    if (currentWidth > 767 && currentWidth < baseWidth) {
        const scale = (currentWidth + 30) / (baseWidth + 60) * 1.35;
        const scaledWidth = baseWidth * scale;
        const leftOffset = (currentWidth - scaledWidth) / 2;
        
        console.log(`Scale: ${scale}, Current: ${currentWidth}, Scaled: ${scaledWidth}, Offset: ${leftOffset}`);
        
        wrapper.style.transform = `scale(${scale})`;
        wrapper.style.transformOrigin = 'top left';
        wrapper.style.width = `${baseWidth}px`;
        wrapper.style.position = 'relative';
        wrapper.style.left = `${leftOffset}px`;
        wrapper.style.marginLeft = '0';
        
        const scaledHeight = wrapper.offsetHeight * scale;
        document.body.style.height = `${scaledHeight}px`;
        
        document.body.style.overflowX = 'hidden';
    } else if (currentWidth <= 767) {
        wrapper.style.transform = 'none';
        wrapper.style.width = '100%';
        wrapper.style.position = 'relative';
        wrapper.style.left = '0';
        wrapper.style.marginLeft = '0';
        document.body.style.height = 'auto';
        document.body.style.overflowX = 'hidden';
    } else {
        wrapper.style.transform = 'none';
        wrapper.style.width = `${baseWidth}px`;
        wrapper.style.position = 'relative';
        wrapper.style.left = '0';
        wrapper.style.marginLeft = '0';
        document.body.style.height = 'auto';
        document.body.style.overflowX = 'hidden';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    document.body.classList.add('js-enabled');
    scaleContent();
});

window.addEventListener('resize', scaleContent);

let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(scaleContent, 100);
});

window.addEventListener('orientationchange', function() {
    setTimeout(scaleContent, 200);
});

window.addEventListener('focus', scaleContent);

let checkCounter = 0;
const intervalCheck = setInterval(function() {
    scaleContent();
    checkCounter++;
    if (checkCounter >= 10) {
        clearInterval(intervalCheck);
    }
}, 500);

document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.catalog-track');
    const cards = document.querySelectorAll('.catalog-card');
    const prevBtn = document.querySelector('.catalog-arrow-prev-bottom');
    const nextBtn = document.querySelector('.catalog-arrow-next-bottom');
    const dots = document.querySelectorAll('.catalog-dot');
    const slider = document.querySelector('.catalog-slider');
    
    if (!track || !cards.length || !prevBtn || !nextBtn || !slider) return;
    
    let currentIndex = 0;
    let cardsPerView = 4;
    const totalCards = cards.length;
    const cardWidth = 325;
    const gap = 68;
    
    function calculateCardsPerView() {
        const containerWidth = slider.offsetWidth;
        if (containerWidth >= 1340) {
            cardsPerView = 4;
        } else if (containerWidth >= 1000) {
            cardsPerView = 3;
        } else if (containerWidth >= 670) {
            cardsPerView = 2;
        } else {
            cardsPerView = 2;
        }
        updateSlider();
    }
    
    function updateSlider() {
        const offset = currentIndex * (cardWidth + gap);
        track.style.transform = `translateX(-${offset}px)`;
        
        const totalPages = Math.ceil(totalCards / cardsPerView);
        const currentPage = Math.floor(currentIndex / cardsPerView);
        
        dots.forEach((dot, index) => {
            if (index < totalPages) {
                dot.style.display = 'block';
                dot.classList.toggle('active', index === currentPage);
            } else {
                dot.style.display = 'none';
            }
        });
        
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex + cardsPerView >= totalCards;
    }
    
    prevBtn.addEventListener('click', function() {
        if (currentIndex > 0) {
            currentIndex = Math.max(0, currentIndex - cardsPerView);
            updateSlider();
        }
    });
    
    nextBtn.addEventListener('click', function() {
        if (currentIndex + cardsPerView < totalCards) {
            currentIndex = Math.min(totalCards - cardsPerView, currentIndex + cardsPerView);
            updateSlider();
        }
    });
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            currentIndex = index * cardsPerView;
            if (currentIndex + cardsPerView > totalCards) {
                currentIndex = totalCards - cardsPerView;
            }
            updateSlider();
        });
    });
    
    calculateCardsPerView();
    window.addEventListener('resize', calculateCardsPerView);
    
    let isDragging = false;
    let startX;
    let scrollLeft;
    
    slider.addEventListener('mousedown', function(e) {
        isDragging = true;
        slider.style.cursor = 'grabbing';
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });
    
    slider.addEventListener('mouseleave', function() {
        isDragging = false;
        slider.style.cursor = 'grab';
    });
    
    slider.addEventListener('mouseup', function() {
        isDragging = false;
        slider.style.cursor = 'grab';
    });
    
    slider.addEventListener('mousemove', function(e) {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2;
        slider.scrollLeft = scrollLeft - walk;
    });
    
    slider.style.cursor = 'grab';
});

document.addEventListener('DOMContentLoaded', function() {
    const modalOverlay = document.getElementById('modalOverlay');
    const closeModalBtn = document.getElementById('closeModal');
    const catalogCards = document.querySelectorAll('.catalog-card');
    
    catalogCards.forEach(function(card) {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.catalog-card-button')) {
                modalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    closeModalBtn.addEventListener('click', function(e) {
        e.preventDefault();
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const showMoreBtn = document.getElementById('reviewsShowMore');
    const reviewsGlobal1 = document.querySelector('.reviews-global1');
    const secondReview = document.querySelector('.reviews-card-title-card:last-child');
    
    if (showMoreBtn) {
        showMoreBtn.addEventListener('click', function() {
            if (secondReview) {
                secondReview.classList.add('show-review');
            }
            
            if (reviewsGlobal1) {
                reviewsGlobal1.classList.add('show-more');
            }
            
            showMoreBtn.style.display = 'none';
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const mapContainer = document.getElementById('mapContainer');
    const mapImage = document.getElementById('mapImage');
    
    if (!mapContainer || !mapImage) return;
    
    let isDragging = false;
    let startX, startY;
    let currentX = 0;
    let currentY = 0;
    
    mapImage.style.left = '0px';
    mapImage.style.top = '0px';
    
    // Mouse events
    mapContainer.addEventListener('mousedown', function(e) {
        isDragging = true;
        startX = e.clientX - currentX;
        startY = e.clientY - currentY;
        mapContainer.style.cursor = 'grabbing';
    });
    
    document.addEventListener('mousemove', function(e) {
        if (!isDragging) return;
        e.preventDefault();
        
        const x = e.clientX - startX;
        const y = e.clientY - startY;
        
        const maxLeft = 0;
        const minLeft = mapContainer.offsetWidth - mapImage.offsetWidth;
        const maxTop = 0;
        const minTop = mapContainer.offsetHeight - mapImage.offsetHeight;
        
        currentX = Math.min(maxLeft, Math.max(minLeft, x));
        currentY = Math.min(maxTop, Math.max(minTop, y));
        
        mapImage.style.left = currentX + 'px';
        mapImage.style.top = currentY + 'px';
    });
    
    document.addEventListener('mouseup', function() {
        isDragging = false;
        mapContainer.style.cursor = 'grab';
    });
    
    // Touch events
    mapContainer.addEventListener('touchstart', function(e) {
        isDragging = true;
        const touch = e.touches[0];
        startX = touch.clientX - currentX;
        startY = touch.clientY - currentY;
        e.preventDefault();
    }, { passive: false });
    
    mapContainer.addEventListener('touchmove', function(e) {
        if (!isDragging) return;
        e.preventDefault();
        
        const touch = e.touches[0];
        const x = touch.clientX - startX;
        const y = touch.clientY - startY;
        
        const maxLeft = 0;
        const minLeft = mapContainer.offsetWidth - mapImage.offsetWidth;
        const maxTop = 0;
        const minTop = mapContainer.offsetHeight - mapImage.offsetHeight;
        
        currentX = Math.min(maxLeft, Math.max(minLeft, x));
        currentY = Math.min(maxTop, Math.max(minTop, y));
        
        mapImage.style.left = currentX + 'px';
        mapImage.style.top = currentY + 'px';
    }, { passive: false });
    
    mapContainer.addEventListener('touchend', function() {
        isDragging = false;
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const logoImages = document.querySelectorAll('.logo img');
    logoImages.forEach(function(img) {
        const originalSrc = img.src;
        const activeSrc = originalSrc.replace('logo.png', 'logo2.png');
        
        img.addEventListener('mousedown', function() {
            img.src = activeSrc;
        });
        
        img.addEventListener('mouseup', function() {
            img.src = originalSrc;
        });
        
        img.addEventListener('mouseleave', function() {
            img.src = originalSrc;
        });
    });
    
    const cartImages = document.querySelectorAll('.cart img');
    cartImages.forEach(function(img) {
        const originalSrc = img.src;
        const activeSrc = originalSrc.replace('cart.png', 'cart2.png');
        
        img.addEventListener('mousedown', function() {
            img.src = activeSrc;
        });
        
        img.addEventListener('mouseup', function() {
            img.src = originalSrc;
        });
        
        img.addEventListener('mouseleave', function() {
            img.src = originalSrc;
        });
    });
    
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach(function(img) {
        const originalSrc = img.src;
        let activeSrc = originalSrc;
        
        if (originalSrc.includes('tg.svg')) {
            activeSrc = originalSrc.replace('tg.svg', 'tg2.png');
        } else if (originalSrc.includes('inst.svg')) {
            activeSrc = originalSrc.replace('inst.svg', 'inst2.png');
        } else if (originalSrc.includes('vk.svg')) {
            activeSrc = originalSrc.replace('vk.svg', 'vk2.png');
        }
        
        img.addEventListener('mousedown', function() {
            img.src = activeSrc;
        });
        
        img.addEventListener('mouseup', function() {
            img.src = originalSrc;
        });
        
        img.addEventListener('mouseleave', function() {
            img.src = originalSrc;
        });
    });
    
    const footerLogo = document.querySelector('.footer-logo-img');
    if (footerLogo) {
        const originalSrc = footerLogo.src;
        const activeSrc = originalSrc.replace('logo.png', 'logo2.png');
        
        footerLogo.addEventListener('mousedown', function() {
            footerLogo.src = activeSrc;
        });
        
        footerLogo.addEventListener('mouseup', function() {
            footerLogo.src = originalSrc;
        });
        
        footerLogo.addEventListener('mouseleave', function() {
            footerLogo.src = originalSrc;
        });
    }
});
