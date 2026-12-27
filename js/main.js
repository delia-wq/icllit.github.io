document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.faq-q').forEach(q =>
    q.addEventListener('click', () => q.parentElement.classList.toggle('open'))
  );

  const form = document.querySelector('#contactForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const btn = form.querySelector('button[type="submit"]');
      const old = btn.innerHTML;
      btn.innerHTML = 'ОТПРАВКА...';
      btn.disabled = true;

      try {
        const data = new FormData(form);
        const res = await fetch(form.action, {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        });

        if (res.ok) {
          btn.innerHTML = 'СООБЩЕНИЕ ОТПРАВЛЕНО ✓';
          form.reset();
        } else {
          btn.innerHTML = 'ОШИБКА. ПОПРОБУЙТЕ ЕЩЁ';
        }
      } catch (err) {
        btn.innerHTML = 'ОШИБКА СЕТИ';
      }

      setTimeout(() => {
        btn.innerHTML = old;
        btn.disabled = false;
      }, 2800);
    });
  }

  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
});