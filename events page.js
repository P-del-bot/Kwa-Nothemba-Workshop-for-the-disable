    //SCROLL ANIMATION SCRIPT
    const animatedElements = document.querySelectorAll(
      '.animate-up, .animate-right, .animate-left'
    );

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    }, { threshold: 0.2 });

    animatedElements.forEach(el => observer.observe(el));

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
