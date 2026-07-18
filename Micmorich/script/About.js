(() => {
  const createMessage = (text) => {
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
    message.style.background = '#2c5f2d';
    message.style.color = '#fff';
    message.style.boxShadow = '0 10px 24px rgba(0, 0, 0, 0.16)';
    document.body.appendChild(message);

    setTimeout(() => message.remove(), 2200);
  };

  const revealItems = () => {
    const targets = document.querySelectorAll('.story-content, .story-image, .value-card, .crop-card, .team-member, .practice');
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

  document.querySelectorAll('.value-card, .crop-card, .team-member').forEach((card) => {
    card.addEventListener('click', () => {
      const title = card.querySelector('h3')?.textContent || 'Our focus';
      createMessage(`${title} is one of the farm’s key strengths.`);
    });
  });

  revealItems();
})();
