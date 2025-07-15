document.addEventListener('DOMContentLoaded', function () {
  // Animate CTA button on click
  const cta = document.querySelector('.cta');
  if (cta) {
    cta.addEventListener('click', function () {
      cta.classList.add('clicked');
      setTimeout(() => cta.classList.remove('clicked'), 400);
    });
  }

  // Contact modal logic
  const contactLinks = document.querySelectorAll('.contact-link');
  const modal = document.getElementById('contact-modal');
  const closeModal = document.querySelector('.close-modal');
  const continueBtn = document.getElementById('continue-email');

  contactLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      modal.style.display = 'block';
    });
  });

  if (closeModal) {
    closeModal.addEventListener('click', function() {
      modal.style.display = 'none';
    });
  }

  window.addEventListener('click', function(event) {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  });

  if (continueBtn) {
    continueBtn.addEventListener('click', function() {
      window.location.href = 'mailto:info@tenafli.com';
    });
  }

  // Carousel logic (support both .main-carousel and .carousel)
  document.querySelectorAll('#hero-carousel').forEach(carousel => {
    const images = carousel.querySelectorAll('.carousel-image');
    const prevBtn = carousel.querySelector('.carousel-btn.prev');
    const nextBtn = carousel.querySelector('.carousel-btn.next');
    let current = 0;
    let intervalId;

    function showImage(idx) {
      images.forEach((img, i) => {
        img.classList.toggle('active', i === idx);
      });
      current = idx;
    }

    function nextImage() {
      showImage((current + 1) % images.length);
    }

    function prevImage() {
      showImage((current - 1 + images.length) % images.length);
    }

    nextBtn.addEventListener('click', () => {
      nextImage();
      resetInterval();
    });
    prevBtn.addEventListener('click', () => {
      prevImage();
      resetInterval();
    });

    function startInterval() {
      intervalId = setInterval(nextImage, 4000);
    }
    function resetInterval() {
      clearInterval(intervalId);
      startInterval();
    }
    startInterval();

    // Keyboard accessibility
    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        prevImage();
        resetInterval();
      } else if (e.key === 'ArrowRight') {
        nextImage();
        resetInterval();
      }
    });
  });

  // Card slider logic for #hero-card-slider
  const cardSlider = document.getElementById('hero-card-slider');
  if (cardSlider) {
    const cards = cardSlider.querySelectorAll('.slider-card');
    const prevBtn = cardSlider.querySelector('.carousel-btn.prev');
    const nextBtn = cardSlider.querySelector('.carousel-btn.next');
    let current = 0;
    let intervalId;

    function showCard(idx) {
      cards.forEach((card, i) => {
        card.classList.toggle('active', i === idx);
      });
      current = idx;
    }

    function nextCard() {
      showCard((current + 1) % cards.length);
    }

    function prevCard() {
      showCard((current - 1 + cards.length) % cards.length);
    }

    nextBtn.addEventListener('click', () => {
      nextCard();
      resetInterval();
    });
    prevBtn.addEventListener('click', () => {
      prevCard();
      resetInterval();
    });

    function startInterval() {
      intervalId = setInterval(nextCard, 4000);
    }
    function resetInterval() {
      clearInterval(intervalId);
      startInterval();
    }
    startInterval();

    // Keyboard accessibility
    cardSlider.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        prevCard();
        resetInterval();
      } else if (e.key === 'ArrowRight') {
        nextCard();
        resetInterval();
      }
    });
  }

  // Photo carousel logic for #photo-carousel
  const photoCarousel = document.getElementById('photo-carousel');
  if (photoCarousel) {
    const images = Array.from(photoCarousel.querySelectorAll('.carousel-photo'));
    const prevBtn = photoCarousel.querySelector('.carousel-btn.prev');
    const nextBtn = photoCarousel.querySelector('.carousel-btn.next');
    let centerIdx = 3; // Start with the 4th image centered
    let intervalId;

    function updateCarousel() {
      images.forEach((img, i) => {
        img.classList.remove('far2-left', 'far-left', 'left', 'center', 'right', 'far-right', 'far2-right');
        img.style.visibility = 'hidden';
      });
      const n = images.length;
      const idx = [
        (centerIdx - 3 + n) % n, // far2-left
        (centerIdx - 2 + n) % n, // far-left
        (centerIdx - 1 + n) % n, // left
        centerIdx % n,           // center
        (centerIdx + 1) % n,    // right
        (centerIdx + 2) % n,    // far-right
        (centerIdx + 3) % n     // far2-right
      ];
      images[idx[0]].classList.add('far2-left');
      images[idx[1]].classList.add('far-left');
      images[idx[2]].classList.add('left');
      images[idx[3]].classList.add('center');
      images[idx[4]].classList.add('right');
      images[idx[5]].classList.add('far-right');
      images[idx[6]].classList.add('far2-right');
      // Only show these 7
      idx.forEach(i => images[i].style.visibility = 'visible');
    }

    function next() {
      centerIdx = (centerIdx + 1) % images.length;
      updateCarousel();
    }
    function prev() {
      centerIdx = (centerIdx - 1 + images.length) % images.length;
      updateCarousel();
    }

    function startInterval() {
      intervalId = setInterval(next, 3000);
    }
    function resetInterval() {
      clearInterval(intervalId);
      startInterval();
    }

    nextBtn.addEventListener('click', () => {
      next();
      resetInterval();
    });
    prevBtn.addEventListener('click', () => {
      prev();
      resetInterval();
    });

    updateCarousel();
    startInterval();
  }
});
