(() => {
  const createMessage = (text, type = 'success') => {
    const existing = document.querySelector('.site-message');
    if (existing) existing.remove();

    const message = document.createElement('div');
    message.className = 'site-message';
    message.textContent = text;
    message.style.position = 'fixed';
    message.style.bottom = '20px';
    message.style.right = '20px';
    message.style.zIndex = '2000';
    message.style.padding = '0.9rem 1.2rem';
    message.style.borderRadius = '999px';
    message.style.color = '#fff';
    message.style.background = type === 'error' ? '#c0392b' : '#2c5f2d';
    message.style.boxShadow = '0 10px 24px rgba(0, 0, 0, 0.16)';
    message.style.fontSize = '0.95rem';
    document.body.appendChild(message);

    setTimeout(() => message.remove(), 2500);
  };

  const revealItems = () => {
    const targets = document.querySelectorAll('.hero, .featured-products, .about-preview, .gallery-section, .why-choose-us, .newsletter');
    targets.forEach((element, index) => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(20px)';
      element.style.transition = `opacity 0.6s ease ${index * 80}ms, transform 0.6s ease ${index * 80}ms`;
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    targets.forEach((element) => observer.observe(element));
  };

  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = newsletterForm.querySelector('input[type="email"]');
      const email = input ? input.value.trim() : '';

      if (!email) {
        createMessage('Please enter a valid email address.', 'error');
        return;
      }

      createMessage(`Thank you, ${email}! You are now subscribed to updates.`);
      newsletterForm.reset();
    });
  }

  document.querySelectorAll('.product-card, .feature, .gallery-card').forEach((card) => {
    card.addEventListener('click', () => {
      const title = card.querySelector('h3')?.textContent || 'Our service';
      createMessage(`${title} is one of our trusted farm offerings.`);
    });
  });

  revealItems();
})();
