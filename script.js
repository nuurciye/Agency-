document.addEventListener('DOMContentLoaded', () => {
  // CTA Logic
  const ctaButtons = document.querySelectorAll('.cta-primary');
  ctaButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      alert('Welcome to CreatorFlow AI! Redirecting to setup...');
    });
  });

  // Contact Form Logic
  const contactForm = document.querySelector('#contact-form form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = this.querySelector('input[type="text"]').value.trim();
      const email = this.querySelector('input[type="email"]').value.trim();
      const message = this.querySelector('textarea').value.trim();

      if (!name || !email || !message) {
        alert('Please fill out all fields before sending.');
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      const submitBtn = this.querySelector('button');
      const originalText = submitBtn.innerText;
      submitBtn.innerText = 'Sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        contactForm.innerHTML = `
          <div style="text-align: center; padding: 20px;">
            <h3 style="color: #f59e0b;">Message Received!</h3>
            <p>Thanks for reaching out, ${name}. Our team will contact you at ${email} shortly.</p>
          </div>
        `;
      }, 1500);
    });
  }

  // Legal Modal Logic
  const legalContent = {
    terms: {
      title: 'Terms & Conditions',
      body: 'By using CreatorFlow AI, you agree to our automated workflow processing... [Insert your terms here]'
    },
    privacy: {
      title: 'Privacy Policy',
      body: 'Your data is encrypted and used only to optimize your creative flow... [Insert your policy here]'
    }
  };

  let lastActiveElement;
  const modal = document.getElementById('legalModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const closeBtn = modal?.querySelector('.close');

  const openModal = (type) => {
    if (!modal || !legalContent[type]) return;
    lastActiveElement = document.activeElement;
    modalTitle.innerText = legalContent[type].title;
    modalBody.innerText = legalContent[type].body;
    modal.style.display = 'block';

    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.style.display = 'none';
    if (lastActiveElement) {
      lastActiveElement.focus();
    }
  };

  // Attach modal triggers
  document.querySelectorAll('[data-modal]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(trigger.dataset.modal);
    });
  });

  // Close button listener
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.style.display === 'block') {
      closeModal();
    }
  });

  // Close on outside click
  window.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
});
