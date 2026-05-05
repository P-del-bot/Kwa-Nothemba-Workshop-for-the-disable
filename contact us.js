 function searchSite(event) {
    event.preventDefault();
    const input = document.getElementById("searchInput").value.toLowerCase();
    const content = document.getElementById("content");

    if (content.innerText.toLowerCase().includes(input)) {
        alert("Search term found on this page!");
    } else {
        alert("No results found.");
    }
}

// Scroll-triggered animations
  function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom >= 0;
  }

  const contactInfo = document.getElementById('contactInfo');
  const mapSection = document.getElementById('mapSection');

  window.addEventListener('scroll', () => {
    if (isInViewport(contactInfo)) contactInfo.classList.add('visible');
    if (isInViewport(mapSection)) mapSection.classList.add('visible');
  });

  //Form
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

form.addEventListener('submit', function (e) {
  let valid = true;

  [nameInput, emailInput, messageInput].forEach(input =>
    input.classList.remove('invalid')
  );

  // Name: letters only
  if (!/^[a-zA-Z\s]+$/.test(nameInput.value.trim())) {
    nameInput.classList.add('invalid');
    valid = false;
  }

  // Email
  if (!emailInput.checkValidity()) {
    emailInput.classList.add('invalid');
    valid = false;
  }

  // Message
  if (messageInput.value.trim() === "") {
    messageInput.classList.add('invalid');
    valid = false;
  }

  if (!valid) {
    e.preventDefault();
  }
});

  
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