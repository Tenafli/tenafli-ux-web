// Product data
const products = [
  {
    name: 'Henrie.ai',
    header: 'AI Financial Coach',
    tagline: 'Democratizing access to financial coach',
    image: 'images/henrie.png',
    alt: 'Henrie.ai',
    color: '#27ae60', // Green color
    button: {
      type: 'download',
      text: 'Download on the App Store',
      url: 'https://apps.apple.com/app/henrie-ai/id1234567890',
      svg: 'images/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg'
    }
  },
  {
    name: 'Henrie Studio',
    header: 'Pushing Creativity Forward',
    tagline: 'Where art, tech, and AI meet to shape the future.',
    image: 'images/studio.png',
    alt: 'Henrie Studio',
    color: '#d32f2f', // Red color (keeping original)
    button: {
      type: 'watch',
      text: 'Watch Reel',
      url: 'https://www.youtube.com/@henriestudio'
    }
  },
  {
    name: 'VisionAirOne',
    header: 'For the Ones Who Matter Most',
    tagline: 'A small, intelligent indoor drone that watches over your loved ones, and calls for help when they can\'t.',
    image: 'images/Visionaireone.png',
    alt: 'VisionAirOne',
    color: '#6eeaff' // Blue color
  }
];
let current = 0;
let showcaseInterval;
let isTransitioning = false;

function showProduct(idx) {
  if (isTransitioning) return;
  isTransitioning = true;

  const leftCol = document.querySelector('.showcase-left');
  const rightCol = document.querySelector('.showcase-right');

  // Slide out current content
  leftCol.classList.add('slide-out-left');
  rightCol.classList.add('slide-out-right');

  setTimeout(() => {
    // Update content
    document.getElementById('productName').textContent = products[idx].name;
    document.getElementById('productHeader').textContent = products[idx].header;
    document.getElementById('productTagline').textContent = products[idx].tagline;
    document.getElementById('productImage').src = products[idx].image;
    document.getElementById('productImage').alt = products[idx].alt;
    
    // Apply product-specific colors
    const productName = document.getElementById('productName');
    const productHeader = document.getElementById('productHeader');
    const productTagline = document.getElementById('productTagline');
    
    productName.style.color = products[idx].color;
    productHeader.style.color = '#232a3b';
    productTagline.style.color = '';

    // Update button
    const buttonContainer = document.getElementById('productButton');
    if (products[idx].button) {
      if (products[idx].button.type === 'download' && products[idx].button.svg) {
        buttonContainer.innerHTML = `<a href="${products[idx].button.url}" target="_blank" class="download-btn"><img src="${products[idx].button.svg}" alt="${products[idx].button.text}" style="height: 70px; width: auto;"></a>`;
      } else {
        const buttonClass = products[idx].button.type === 'download' ? 'download-btn' : 'watch-btn';
        buttonContainer.innerHTML = `<a href="${products[idx].button.url}" target="_blank" class="${buttonClass}">${products[idx].button.text}</a>`;
      }
    } else {
      buttonContainer.innerHTML = '';
    }

    // Slide in new content
    leftCol.classList.remove('slide-out-left');
    rightCol.classList.remove('slide-out-right');
    leftCol.classList.add('slide-in-left');
    rightCol.classList.add('slide-in-right');

    setTimeout(() => {
      leftCol.classList.remove('slide-in-left');
      rightCol.classList.remove('slide-in-right');
      isTransitioning = false;
    }, 1000);
  }, 1000);
}

function startShowcase() {
  const initial = document.getElementById('heroInitial');
  const showcase = document.getElementById('heroShowcase');
  const ctaButton = document.querySelector('.hero-cta');

  // First fade out the button
  ctaButton.classList.add('fade-out');

  // Then shrink and fade out the initial hero
  setTimeout(() => {
    initial.classList.add('shrink-out');
    setTimeout(() => {
      initial.style.display = 'none';
      showcase.style.display = 'flex';
      showcase.classList.add('slide-in');
      showProduct(0);
      showcaseInterval = setInterval(() => {
        current = (current + 1) % products.length;
        showProduct(current);
      }, 10000);
      setTimeout(() => {
        showcase.classList.remove('slide-in');
      },700);
    }, 3500); // match the shrink-out transition (3.5s)
  }, 0);
}

document.addEventListener('DOMContentLoaded', function () {
  setTimeout(startShowcase, 2000);

  // --- GA4 Button Click Tracking ---
  // Track all <a> and <button> clicks
  function trackButtonClick(e) {
    let label = e.target.innerText || e.target.alt || e.target.className || e.target.id || 'unknown';
    let section = e.target.getAttribute('data-ga-section');
    // If the click is on an <img> inside a button or link, get parent
    if ((e.target.tagName === 'IMG' || e.target.tagName === 'SVG') && e.target.parentElement) {
      label = e.target.parentElement.innerText || e.target.parentElement.className || e.target.parentElement.id || 'img-button';
      section = e.target.parentElement.getAttribute('data-ga-section');
    }
    gtag('event', 'button_click', {
      event_category: 'engagement',
      event_label: label,
      element_tag: e.target.tagName,
      event_section: section || 'unknown'
    });
  }
  // Attach to all <a> and <button> elements
  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('click', trackButtonClick);
  });

  // --- GA4 Scroll Depth Tracking ---
  let scrollTracked = {25: false, 50: false, 75: false, 100: false};
  function trackScrollDepth() {
    const scrollTop = window.scrollY || window.pageYOffset;
    const docHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    );
    const winHeight = window.innerHeight;
    const scrollPercent = Math.round(((scrollTop + winHeight) / docHeight) * 100);
    [25, 50, 75, 100].forEach(depth => {
      if (!scrollTracked[depth] && scrollPercent >= depth) {
        gtag('event', 'scroll_depth', {
          event_category: 'engagement',
          event_label: depth + '%',
          value: depth
        });
        scrollTracked[depth] = true;
      }
    });
  }
  window.addEventListener('scroll', trackScrollDepth);
});
