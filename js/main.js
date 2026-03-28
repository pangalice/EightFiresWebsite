// Accordion
document.querySelectorAll('.accordion-header').forEach(button => {
  button.addEventListener('click', () => {
    const expanded = button.getAttribute('aria-expanded') === 'true';
    const body = button.nextElementSibling;

    // Toggle this accordion
    button.setAttribute('aria-expanded', !expanded);
    body.classList.toggle('open');
  });
});

// Gallery Carousel (only on pages with the carousel)
const reel = document.querySelector('.gallery-reel');
if (reel) {
  const prevBtn = document.querySelector('.gallery-prev');
  const nextBtn = document.querySelector('.gallery-next');
  let currentIndex = 0;

  function getVisibleCount() {
    if (window.innerWidth <= 480) return 1;
    if (window.innerWidth <= 768) return 2;
    return 3;
  }

  function getTotalSlides() {
    return document.querySelectorAll('.gallery-reel-item').length;
  }

  function updateCarousel() {
    const visibleCount = getVisibleCount();
    const slideWidth = 100 / visibleCount;
    reel.style.transform = `translateX(-${currentIndex * slideWidth}%)`;
  }

  prevBtn.addEventListener('click', () => {
    const visibleCount = getVisibleCount();
    if (currentIndex > 0) {
      currentIndex = Math.max(0, currentIndex - visibleCount);
      updateCarousel();
    }
  });

  nextBtn.addEventListener('click', () => {
    const visibleCount = getVisibleCount();
    const total = getTotalSlides();
    const maxIndex = total - visibleCount;
    if (currentIndex < maxIndex) {
      currentIndex = Math.min(maxIndex, currentIndex + visibleCount);
      updateCarousel();
    }
  });

  window.addEventListener('resize', () => {
    const visibleCount = getVisibleCount();
    const total = getTotalSlides();
    const maxIndex = total - visibleCount;
    if (currentIndex > maxIndex) {
      currentIndex = Math.max(0, maxIndex);
    }
    updateCarousel();
  });
}

// Lightbox (gallery page)
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const galleryItems = document.querySelectorAll('.gallery-grid-item[data-caption]');
  let lightboxIndex = 0;
  const lightboxSources = [];

  galleryItems.forEach((item, i) => {
    const img = item.querySelector('img');
    if (img) {
      lightboxSources.push({ src: img.src, caption: item.dataset.caption });
      item.addEventListener('click', () => {
        lightboxIndex = i;
        openLightbox();
      });
    }
  });

  function openLightbox() {
    lightboxImg.src = lightboxSources[lightboxIndex].src;
    lightboxCaption.textContent = lightboxSources[lightboxIndex].caption;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function showPrev() {
    lightboxIndex = (lightboxIndex - 1 + lightboxSources.length) % lightboxSources.length;
    lightboxImg.src = lightboxSources[lightboxIndex].src;
    lightboxCaption.textContent = lightboxSources[lightboxIndex].caption;
  }

  function showNext() {
    lightboxIndex = (lightboxIndex + 1) % lightboxSources.length;
    lightboxImg.src = lightboxSources[lightboxIndex].src;
    lightboxCaption.textContent = lightboxSources[lightboxIndex].caption;
  }

  document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  document.querySelector('.lightbox-prev').addEventListener('click', showPrev);
  document.querySelector('.lightbox-next').addEventListener('click', showNext);

  // Close on backdrop click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  });
}

// Mobile menu toggle
const menuBtn = document.querySelector('.mobile-menu-btn');
const mobileNav = document.querySelector('.mobile-nav');

menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('active');
  mobileNav.classList.toggle('open');
});

// Close mobile nav when clicking a link
mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuBtn.classList.remove('active');
    mobileNav.classList.remove('open');
  });
});
