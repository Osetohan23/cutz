 
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const navList = document.getElementById("nav-list");

  menuToggle.addEventListener("click", () => {
    navList.classList.toggle("open");
  });

  document.querySelectorAll('a[data-scroll], button[data-scroll-to], a[data-scroll-to]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const target = el.dataset.scrollTo || el.getAttribute('href');
      if (!target) return;
      const node = document.querySelector(target);
      if (!node) return;
      const y = node.getBoundingClientRect().top + window.pageYOffset - 64;
      window.scrollTo({top: y, behavior: 'smooth'});
    });
  });

  const form = document.getElementById('appointment-form');
  const feedback = document.getElementById('form-feedback');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#name')?.value || '';
    if (name.trim().length < 2) {
      feedback.textContent = 'Please enter your full name';
      feedback.style.color = '#E04E4E';
      return;
    }
    feedback.textContent = 'Thanks! Your appointment request has been received,we will contact you shortly.';
    feedback.style.color = '#00796B';
    form.reset();
  });
});