document.addEventListener('DOMContentLoaded', function () {
  // Animate CTA button on click
  const cta = document.querySelector('.cta');
  if (cta) {
    cta.addEventListener('click', function () {
      cta.classList.add('clicked');
      setTimeout(() => cta.classList.remove('clicked'), 400);
    });
  }

  // Newsletter form submission
  const form = document.querySelector('.newsletter-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = form.querySelector('input[type="email"]').value;
      if (email) {
        alert('Thank you for subscribing, ' + email + '!');
        form.reset();
      }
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
});
