// Product data
const products = [
  {
    name: 'AgeFully',
    header: 'Age with Purpose, Connect with Joy.',
    tagline: 'Creating Joyful Moments Every Day',
    image: 'images/tenafli-elderly-1.png',
    imageSmall: 'images/tenafli-elderly-1-small.png', // For smaller screens
    imageMobile: 'images/tenafli-elderly-1.png', // For mobile devices
    alt: 'AgeFully',
    color: '#8B4513', // Warm brown color from AgeFully website (used only for non-gradient cases)
    button: {
      type: 'download',
      text: 'Download on the App Store',
      url: 'https://apps.apple.com/us/app/agefully-wellness-for-seniors/id6749032101',
      svg: 'images/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg'
    }
  },
  {
    name: 'Henrie Studio',
    header: 'Pushing Creativity Forward',
    tagline: 'Where art, tech, and AI meet to shape the future.',
    image: 'images/studio_2.png',
    alt: 'Henrie Studio',
    color: '#d32f2f', // Red color (keeping original)
    button: {
      type: 'watch',
      text: 'Watch Short Films',
      url: 'https://www.youtube.com/@henriestudio'
    }
  },
  {
    name: 'VisionAirOne',
    header: 'For the Ones Who Matter Most',
    tagline: 'Blending safety and intelligence to protect the people you love.',
    image: 'images/Visionaireone.png',
    alt: 'VisionAirOne',
    color: '#6eeaff', // Blue color
    button: {
      type: 'watch',
      text: 'Join Early Access',
      url: 'https://visionairone.com/'
    }
  }
  /*
  {
    name: 'Henrie.ai',
    header: 'AI Financial Coach',
    tagline: 'Democratizing access to financial coach',
    image: 'images/henrie_2.png',
    imageSmall: 'images/henrie.png', // For smaller screens
    alt: 'Henrie.ai',
    color: '#27ae60', // Green color
    button: {
      type: 'download',
      text: 'Download on the App Store',
      url: 'https://apps.apple.com/app/henrie-ai/id1234567890',
      svg: 'images/Download_on_the_App_Store_Badge_US-UK_RGB_blk_092917.svg'
    }
  }
  */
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
    
    // Choose image based on screen size
    const isMobile = window.innerWidth <= 768; // Mobile devices
    const isSmallScreen = window.innerWidth <= 1440; // 13" screens and smaller
    
    let imageSrc;
    if (isMobile && products[idx].imageMobile) {
      imageSrc = products[idx].imageMobile;
    } else if (isSmallScreen && products[idx].imageSmall) {
      imageSrc = products[idx].imageSmall;
    } else {
      imageSrc = products[idx].image;
    }
    document.getElementById('productImage').src = imageSrc;
    document.getElementById('productImage').alt = products[idx].alt;

    // Tilt logic for last product
    const productImage = document.getElementById('productImage');
    if (idx === products.length - 1 && window.innerWidth >= 600 && window.innerWidth <= 1440) {
      productImage.classList.add('tilted');
    } else {
      productImage.classList.remove('tilted');
    }

    // Push right logic for first product
    if (idx === 0 && window.innerWidth >= 600 && window.innerWidth <= 1440) {
      productImage.classList.add('pushed-right');
    } else {
      productImage.classList.remove('pushed-right');
    }


    
    // Apply product-specific colors
    const productName = document.getElementById('productName');
    const productHeader = document.getElementById('productHeader');
    const productTagline = document.getElementById('productTagline');

    // Reset any previous AgeFully gradient classes / inline colors
    [productName, productHeader, productTagline].forEach(el => {
      el.classList.remove('agefully-gradient-text');
      el.style.color = '';
    });

    if (products[idx].name === 'AgeFully') {
      // Only the AgeFully product name should use the solid AgeFully purple
      productName.classList.add('agefully-gradient-text');
      productHeader.style.color = '#232a3b';
      productTagline.style.color = '';
    } else {
      productName.style.color = products[idx].color;
      productHeader.style.color = '#232a3b';
      productTagline.style.color = '';
    }

    // Update button
    const buttonContainer = document.getElementById('productButton');
    if (products[idx].button) {
      if (products[idx].button.type === 'download' && products[idx].button.svg) {
        buttonContainer.innerHTML = `<a href="${products[idx].button.url}" target="_blank" class="download-btn"><img src="${products[idx].button.svg}" alt="${products[idx].button.text}" style="height: 70px; width: auto;"></a>`;
      } else if (products[idx].button.type === 'agefully') {
        // Special styling for AgeFully button
        buttonContainer.innerHTML = `<a href="${products[idx].button.url}" target="_blank" class="agefully-btn">${products[idx].button.text}</a>`;
      } else {
        const buttonClass = products[idx].button.type === 'download' ? 'download-btn' : 'watch-btn';
        const customStyle = idx === 3 ? `style="background-color: #151e29; border-color: #151e29;"` : '';
        buttonContainer.innerHTML = `<a href="${products[idx].button.url}" target="_blank" class="${buttonClass}" ${customStyle}>${products[idx].button.text}</a>`;
      }
    } else {
      buttonContainer.innerHTML = '';
    }

    // Remove slide-out classes and slide in new content
    leftCol.classList.remove('slide-out-left');
    rightCol.classList.remove('slide-out-right');
    leftCol.classList.remove('slide-in-left');
    rightCol.classList.remove('slide-in-right');
    leftCol.classList.add('slide-in-left');
    rightCol.classList.add('slide-in-right');

    // Show fields after updating content
    document.getElementById('productName').style.opacity = '1';
    document.getElementById('productHeader').style.opacity = '1';
    document.getElementById('productTagline').style.opacity = '1';
    document.getElementById('productImage').style.opacity = '1';
    document.getElementById('productButton').style.opacity = '1';

    setTimeout(() => {
      leftCol.classList.remove('slide-in-left');
      rightCol.classList.remove('slide-in-right');
      isTransitioning = false;
    }, 1000);
  }, 1000);
}

function showHeroInitial() {
  const initial = document.getElementById('heroInitial');
  const showcase = document.getElementById('heroShowcase');
  const ctaButton = document.querySelector('.hero-cta');

  // Clear the current interval
  if (showcaseInterval) {
    clearInterval(showcaseInterval);
  }

  // Hide showcase content immediately to prevent showing last product
  const productName = document.getElementById('productName');
  const productHeader = document.getElementById('productHeader');
  const productTagline = document.getElementById('productTagline');
  const productImage = document.getElementById('productImage');
  const productButton = document.getElementById('productButton');
  
  productName.style.opacity = '0';
  productHeader.style.opacity = '0';
  productTagline.style.opacity = '0';
  productImage.style.opacity = '0';
  productButton.style.opacity = '0';

  // Slide out showcase
  showcase.classList.add('slide-out-right');
  
  setTimeout(() => {
    showcase.style.display = 'none';
    // Clear content after hiding
    productName.textContent = '';
    productHeader.textContent = '';
    productTagline.textContent = '';
    productImage.src = '';
    productButton.innerHTML = '';
    
    initial.style.display = 'block';
    initial.classList.remove('shrink-out');
    initial.classList.add('slide-in-left');
    
    // Reset CTA button
    ctaButton.classList.remove('fade-out');
    
    setTimeout(() => {
      initial.classList.remove('slide-in-left');
      
      // After showing hero initial, start the showcase cycle again
      setTimeout(() => {
        startShowcaseCycle();
      }, 5000); // Show hero initial for 5 seconds
    }, 1000);
  }, 1000);
}

function startShowcaseCycle() {
  const initial = document.getElementById('heroInitial');
  const showcase = document.getElementById('heroShowcase');
  const ctaButton = document.querySelector('.hero-cta');

  // Clear any existing interval
  if (showcaseInterval) {
    clearInterval(showcaseInterval);
  }

  // First fade out the button
  ctaButton.classList.add('fade-out');

  // Then shrink and fade out the initial hero
  setTimeout(() => {
    initial.classList.add('shrink-out');
    setTimeout(() => {
      initial.style.display = 'none';
      // Clear product fields and hide them before showing showcase
      document.getElementById('productName').textContent = '';
      document.getElementById('productHeader').textContent = '';
      document.getElementById('productTagline').textContent = '';
      document.getElementById('productImage').src = '';
      document.getElementById('productButton').innerHTML = '';
      document.getElementById('productName').style.opacity = '0';
      document.getElementById('productHeader').style.opacity = '0';
      document.getElementById('productTagline').style.opacity = '0';
      document.getElementById('productImage').style.opacity = '0';
      document.getElementById('productButton').style.opacity = '0';
      showcase.style.display = 'flex';
      showcase.classList.remove('slide-out-right'); // Remove any previous slide-out class
      showcase.classList.add('slide-in');
      current = 0; // Reset to first product
      showProduct(0);
      showcaseInterval = setInterval(() => {
        current = (current + 1) % (products.length + 1); // +1 for hero initial
        if (current === products.length) {
          // Show hero initial
          showHeroInitial();
        } else {
          showProduct(current);
        }
      }, 5000);
      setTimeout(() => {
        showcase.classList.remove('slide-in');
      }, 700);
    }, 3500); // match the shrink-out transition (3.5s)
  }, 0);
}

function startShowcase() {
  // Initial delay before starting the showcase cycle
  setTimeout(() => {
    startShowcaseCycle();
  }, 2000);
}

// Video Carousel functionality
let currentVideoIndex = 0;
const videoItems = document.querySelectorAll('.video-item');
const videoTrack = document.getElementById('videoCarouselTrack');
let carouselInterval;
let isAutoRotating = true;
const originalVideoCount = 5; // Number of original videos (before duplication)

function moveCarousel(direction) {
  if (!videoTrack) return;
  
  const totalVideos = videoItems.length;
  const itemWidth = 300 + 32; // video width + gap
  
  if (direction === 1) {
    currentVideoIndex++;
    
    // If we've reached the end of the original set, reset to beginning seamlessly
    if (currentVideoIndex >= originalVideoCount) {
      // Wait for transition to complete, then reset without animation
      setTimeout(() => {
        videoTrack.style.transition = 'none';
        currentVideoIndex = 0;
        videoTrack.style.transform = `translateX(0px)`;
        // Re-enable transition after reset
        setTimeout(() => {
          videoTrack.style.transition = 'transform 0.5s ease-in-out';
        }, 10);
      }, 500);
    }
  } else {
    currentVideoIndex--;
    
    // If we've gone before the first video, jump to the end of original set
    if (currentVideoIndex < 0) {
      setTimeout(() => {
        videoTrack.style.transition = 'none';
        currentVideoIndex = originalVideoCount - 1;
        videoTrack.style.transform = `translateX(${-currentVideoIndex * itemWidth}px)`;
        setTimeout(() => {
          videoTrack.style.transition = 'transform 0.5s ease-in-out';
        }, 10);
      }, 500);
    }
  }
  
  const translateX = -currentVideoIndex * itemWidth;
  videoTrack.style.transform = `translateX(${translateX}px)`;
  
  // Update arrow states
  const prevArrow = document.querySelector('.carousel-prev');
  const nextArrow = document.querySelector('.carousel-next');
  
  if (prevArrow) {
    prevArrow.style.opacity = '1'; // Always enabled since we loop
    prevArrow.style.pointerEvents = 'auto';
  }
  
  if (nextArrow) {
    nextArrow.style.opacity = '1'; // Always enabled since we loop
    nextArrow.style.pointerEvents = 'auto';
  }
}

function startCarouselAutoRotation() {
  if (carouselInterval) {
    clearInterval(carouselInterval);
  }
  
  carouselInterval = setInterval(() => {
    if (isAutoRotating) {
      moveCarousel(1); // Move to next video
    }
  }, 4000); // Change video every 4 seconds
}

function stopCarouselAutoRotation() {
  if (carouselInterval) {
    clearInterval(carouselInterval);
    carouselInterval = null;
  }
}

function toggleCarouselAutoRotation() {
  isAutoRotating = !isAutoRotating;
  if (isAutoRotating) {
    startCarouselAutoRotation();
  } else {
    stopCarouselAutoRotation();
  }
}

// Test API connectivity
async function testAPI() {
  try {
    console.log('Testing API connectivity...');
    const response = await fetch('https://prometheus.tenafli.com/articles/get-all', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        // Match Agefully web, which uses x-tenafli-platform: 'agefully'
        'x-tenafli-platform': 'agefully'
      }
    });
    
    console.log('API Response status:', response.status);
    console.log('API Response headers:', response.headers);
    
    if (response.ok) {
      const data = await response.json();
      console.log('API Test successful:', data);
      return true;
    } else {
      console.error('API Test failed with status:', response.status);
      return false;
    }
  } catch (error) {
    console.error('API Test error:', error);
    return false;
  }
}

// Articles functionality
async function loadArticles() {
  try {
    console.log('Loading articles for Tenafli...');
    console.log('Making request to: https://prometheus.tenafli.com/articles/get-all');
    console.log('Headers:', {
      'Content-Type': 'application/json',
      'x-tenafli-platform': 'agefully'
    });
    
    const response = await fetch('https://prometheus.tenafli.com/articles/get-all', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        // Match Agefully web client header so API returns articles
        'x-tenafli-platform': 'agefully'
      }
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error Response:', errorText);
      throw new Error(`HTTP error! status: ${response.status}, response: ${errorText}`);
    }

    const data = await response.json();
    console.log('Articles data received:', data);
    console.log('Number of articles:', data.articles ? data.articles.length : 0);
    
    const articlesContainer = document.getElementById('articles-container');
    console.log('Articles container found:', !!articlesContainer);
    
    if (articlesContainer && data.articles && data.articles.length > 0) {
      // Clear existing content
      articlesContainer.innerHTML = '';
      
      // Display all articles from API
      data.articles.forEach((article, index) => {
        console.log(`Processing article ${index}:`, article);
        
        const articleCard = document.createElement('div');
        articleCard.className = 'article-card';
        
        // Extract content from the article – match Agefully mapping so text & image align
        const content = article.content || {};
        const seo = article.seo || {};
        const title = content.title || seo.title || article.slug || 'Untitled Article';
        const description = content.description || content.excerpt || seo.description || '';
        const imageUrl = content.image || content.image_url || '';
        const tags = article.tags || '';
        const slug = article.slug || '';

        // Process tags – same logic as Agefully (up to 3 tags)
        let tagsHTML = '';
        if (tags) {
          const tagArray = tags.split(',')
            .map(tag => tag.trim())
            .filter(tag => tag)
            .slice(0, 3);
          tagsHTML = tagArray.map(tag =>
            `<span class="tag-item">${tag}</span>`
          ).join('');
        }

        articleCard.innerHTML = `
          ${imageUrl ? `<img src="${imageUrl}" alt="${title}" class="article-image" onerror="this.style.display='none'">` : ''}
          <div class="article-info">
            ${tagsHTML ? `<div class="article-tags">${tagsHTML}</div>` : ''}
            <h3 class="article-title">${title}</h3>
            <p class="article-excerpt">${description}</p>
            <span class="article-card-link">Read More →</span>
          </div>
        `;

        // When clicking a card, open the Agefully article details page
        articleCard.style.cursor = 'pointer';
        articleCard.addEventListener('click', () => {
          if (!slug) return;
          const articleUrl = `https://agefully.ai/article.html?slug=${encodeURIComponent(slug)}`;
          window.open(articleUrl, '_blank', 'noopener');
        });
        
        articlesContainer.appendChild(articleCard);
      });
      
      console.log(`Successfully loaded ${data.articles.length} articles`);
    } else {
      // Show message if no articles available
      const articlesContainer = document.getElementById('articles-container');
      if (articlesContainer) {
        articlesContainer.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1 / -1; padding: 2rem;">No articles available at the moment.</p>';
      }
      console.log('No articles found in API response');
    }
  } catch (error) {
    console.error('Error loading articles:', error);
    // Show error message
    const articlesContainer = document.getElementById('articles-container');
    if (articlesContainer) {
      articlesContainer.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1 / -1; padding: 2rem;">Unable to load articles at the moment. Please try again later.</p>';
    }
  }
}

// Burger Menu functionality
function toggleBurgerMenu() {
  const burgerMenu = document.getElementById('burgerMenu');
  const nav = document.querySelector('.nav');
  
  burgerMenu.classList.toggle('active');
  nav.classList.toggle('active');
}

// Close menu when clicking on a link
function closeMenu() {
  const burgerMenu = document.getElementById('burgerMenu');
  const nav = document.querySelector('.nav');
  
  burgerMenu.classList.remove('active');
  nav.classList.remove('active');
}

// Initialize carousel on page load
document.addEventListener('DOMContentLoaded', function() {
  // Initialize video carousel
  if (videoTrack) {
    moveCarousel(0); // Set initial state
    startCarouselAutoRotation(); // Start auto-rotation
  }
  
  // Add burger menu event listeners
  const burgerMenu = document.getElementById('burgerMenu');
  if (burgerMenu) {
    burgerMenu.addEventListener('click', toggleBurgerMenu);
  }
  
  // Close menu when clicking on navigation links
  const navLinks = document.querySelectorAll('.nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
  
  // Existing showcase initialization
  setTimeout(startShowcase, 2000);

  // Load articles from API
  testAPI().then(success => {
    if (success) {
      loadArticles();
    } else {
      console.log('API test failed, showing error message');
      const articlesContainer = document.getElementById('articles-container');
      if (articlesContainer) {
        articlesContainer.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1 / -1; padding: 2rem;">API connection failed. Please check if the API at https://prometheus.tenafli.com is reachable.</p>';
      }
    }
  });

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
