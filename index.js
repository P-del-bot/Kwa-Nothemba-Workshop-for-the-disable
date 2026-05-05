 // GENERAL OBSERVER
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(
  '.welcome-left,.welcome-right,.welcome-paragraph,.cta-block,.sponsor-block,.story-block,.program,.cta-block-2'
).forEach(el => observer.observe(el));

// WHY SECTION STAGGER
const whyObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    document.querySelectorAll('.title-layer').forEach((el, i) =>
      setTimeout(() => el.classList.add('visible'), i * 300)
    );
    document.querySelectorAll('.why-card').forEach((el, i) =>
      setTimeout(() => el.classList.add('visible'), i * 400)
    );
    whyObserver.disconnect();
  }
}, { threshold: 0.2 });

whyObserver.observe(document.querySelector('.why-section'));