
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const opened = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(opened));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  document.querySelectorAll('[data-contact-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const product = String(data.get('product') || 'Професійна кавомашина').trim();
      const message = String(data.get('message') || '').trim();
      const subject = encodeURIComponent('Запит з сайту Italian Coffee Pro');
      const body = encodeURIComponent(
        `Ім'я: ${name}\nТелефон: ${phone}\nТовар: ${product}\nПовідомлення: ${message}\n\nНадіслано із навчального демонстраційного сайту.`
      );
      window.location.href = `mailto:Yout@gmail.com?subject=${subject}&body=${body}`;
    });
  });
});
