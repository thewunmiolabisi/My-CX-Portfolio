// Nav highlight: mark the link whose section is currently in view.
(function () {
  const links = Array.from(document.querySelectorAll('.nav__link'));
  const targets = links
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  if (!('IntersectionObserver' in window) || !targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) =>
          link.classList.toggle('is-active', link.dataset.section === entry.target.id)
        );
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  targets.forEach((section) => observer.observe(section));
})();

// Contact form: validate, then open the visitor's mail app addressed to Olawunmi.
// Swap this for a fetch() to a form backend (Formspree, Netlify Forms, etc.) if you want in-page submission.
(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const RECIPIENT = 'thewunmiolabisi@gmail.com';

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.elements.name;
    const email = form.elements.email;

    const nameOk = name.value.trim().length > 0;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

    name.setAttribute('aria-invalid', String(!nameOk));
    email.setAttribute('aria-invalid', String(!emailOk));
    if (!nameOk) return name.focus();
    if (!emailOk) return email.focus();

    const subject = encodeURIComponent('Opportunity for Olawunmi');
    const body = encodeURIComponent(
      `Hi Olawunmi,\n\nMy name is ${name.value.trim()} and you can reach me at ${email.value.trim()}.\n`
    );
    window.location.href = `mailto:${RECIPIENT}?subject=${subject}&body=${body}`;
  });
})();