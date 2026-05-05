
  const animatedElements = document.querySelectorAll('.scroll-animate');
  const observer1 = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.3 });
  animatedElements.forEach(el => observer1.observe(el));

const tree = document.getElementById("orgTree");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            tree.classList.add("animate");
        }
    });
}, { threshold: 0.4 });

observer.observe(tree);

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
