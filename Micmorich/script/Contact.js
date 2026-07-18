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
    message.style.background = type === 'error' ? '#c0392b' : '#2c5f2d';
    message.style.color = '#fff';
    message.style.boxShadow = '0 10px 24px rgba(0, 0, 0, 0.16)';
    document.body.appendChild(message);

    setTimeout(() => message.remove(), 2200);
  };

  document.querySelectorAll('.faq-item').forEach((item) => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (!question || !answer) return;

    answer.style.maxHeight = '0';
    answer.style.overflow = 'hidden';
    answer.style.transition = 'max-height 0.3s ease';

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach((otherItem) => {
        otherItem.classList.remove('active');
        const otherAnswer = otherItem.querySelector('.faq-answer');
        if (otherAnswer) otherAnswer.style.maxHeight = '0';
      });

      if (!isOpen) {
        item.classList.add('active');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });

  document.querySelectorAll('.info-card').forEach((card) => {
    card.addEventListener('click', async () => {
      const text = card.textContent.replace(/\s+/g, ' ').trim();
      if (!text) return;

      try {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(text);
          createMessage('Contact details copied to clipboard.');
        } else {
          createMessage('Clipboard is not available in this browser.', 'error');
        }
      } catch (error) {
        createMessage('Unable to copy contact details right now.', 'error');
      }
    });
  });
})();
