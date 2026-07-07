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
      const nameField = document.getElementById('contact-name');
      const emailField = document.getElementById('contact-email');
      const messageField = document.getElementById('contact-message');
      const statusField = document.getElementById('form-status');

      const name = nameField.value.trim();
      const email = emailField.value.trim();
      const message = messageField.value.trim();

      if (!name || !email || !message) {
        statusField.innerText = 'Please fill out all fields before sending.';
        alert('Please fill out all fields before sending.');
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        statusField.innerText = 'Please enter a valid email address.';
        alert('Please enter a valid email address.');
        return;
      }

      const submitBtn = this.querySelector('button');
      submitBtn.innerText = 'Sending...';
      submitBtn.disabled = true;
      statusField.innerText = 'Sending your message...';

      setTimeout(() => {
        statusField.innerText = 'Message sent successfully!';
        contactForm.innerHTML = `
          <div style="text-align: center; padding: 20px;" role="status">
            <h3 style="color: #f59e0b;">Message Received!</h3>
            <p>Thanks for reaching out, ${name}. Our team will contact you at ${email} shortly.</p>
          </div>
        `;
      }, 1500);
    });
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
  const modal = document.getElementById('legalModal');
  document.getElementById('modalTitle').innerText = legalContent[type].title;
  document.getElementById('modalBody').innerText = legalContent[type].body;
  modal.style.display = 'block';
}

function closeModal() {
  document.getElementById('legalModal').style.display = 'none';
}

window.onclick = function (event) {
  const modal = document.getElementById('legalModal');
  if (event.target === modal) {
    closeModal();
  }
};