  /* SCROLL REVEAL */
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Animate buttons on load
    window.onload = function() {
      document.getElementById("buttonContainer").classList.add("show");
    };

    function showContent(id, btn) {
      // Hide all content
      let contents = document.querySelectorAll('.content');
      contents.forEach(c => {
        c.classList.remove('show');
      });

      // Remove active from all buttons
      let buttons = document.querySelectorAll('button');
      buttons.forEach(b => b.classList.remove('active'));

      // Show selected content
      document.getElementById(id).classList.add('show');

      // Highlight active button
      btn.classList.add('active');
    }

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

const contentData = {
    history: "We started as a small idea in 2020 and have grown into a trusted brand serving many happy customers.",
    offer: "We offer high-quality services, customer support, and innovative solutions tailored to your needs."
  };

  function showContent(section, event) {
    const text = document.getElementById("text");

    // fade out
    text.classList.add("fade");

    setTimeout(() => {
      text.textContent = contentData[section];
      text.classList.remove("fade");
    }, 200);

    // button active state
    document.querySelectorAll("button").forEach(btn => {
      btn.classList.remove("active");
    });

    event.target.classList.add("active");
  }
