let lastActiveElement;

// CTA Function
function ctaClick() {
  alert('Welcome to CreatorFlow AI! Redirecting to setup...');
}

// Contact Form Logic
document.addEventListener('DOMContentLoaded', () => {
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

  const closeBtn = document.getElementById('closeModal');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }
});

// Escape key listener
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modal = document.getElementById('legalModal');
    if (modal && modal.style.display === 'block') {
      closeModal();
    }
  }
});

// Legal Modal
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

function openModal(type) {
  lastActiveElement = document.activeElement;
  const modal = document.getElementById('legalModal');
  document.getElementById('modalTitle').innerText = legalContent[type].title;
  document.getElementById('modalBody').innerText = legalContent[type].body;
  modal.style.display = 'block';

  setTimeout(() => {
    const closeBtn = document.getElementById('closeModal');
    if (closeBtn) closeBtn.focus();
  }, 10);
}

function closeModal() {
  document.getElementById('legalModal').style.display = 'none';
  if (lastActiveElement) {
    lastActiveElement.focus();
  }
}

window.onclick = function (event) {
  const modal = document.getElementById('legalModal');
  if (event.target === modal) {
    closeModal();
  }
};