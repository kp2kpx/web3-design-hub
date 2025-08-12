// Intersection observer to reveal elements on scroll
document.addEventListener('DOMContentLoaded', () => {
  const revealElements = document.querySelectorAll('.reveal');
  const options = { threshold: 0.2 };
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, options);
  revealElements.forEach(el => observer.observe(el));

  // Immediately reveal any elements already in view on page load.
  // This ensures hero content fades in without requiring a scroll event.
  const revealVisible = () => {
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.8) {
        el.classList.add('animate');
      }
    });
  };
  // Give the browser a moment to calculate layout before checking visibility
  setTimeout(revealVisible, 100);

  // Parallax effect for hero content
  const heroContent = document.querySelector('.hero-content');
  window.addEventListener('scroll', () => {
    const scrollPos = window.pageYOffset;
    // Move hero content at a slower pace for a subtle parallax effect
    heroContent.style.transform = `translateY(${scrollPos * 0.3}px)`;
  });

  // Navbar background transition on scroll
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Typewriter effect for hero heading
  const typedPhrases = [
    "Design the Future of the Web",
    "Join the Web3 Revolution",
    "Create Decentralized Interfaces"
  ];
  let typedIndex = 0;
  let charIndex = 0;
  const typedText = document.getElementById('typed-text');

  function type() {
    const currentPhrase = typedPhrases[typedIndex];
    if (charIndex < currentPhrase.length) {
      typedText.textContent += currentPhrase.charAt(charIndex);
      charIndex++;
      setTimeout(type, 100);
    } else {
      // pause before erasing
      setTimeout(erase, 2000);
    }
  }

  function erase() {
    if (charIndex > 0) {
      typedText.textContent = typedPhrases[typedIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, 50);
    } else {
      // move to next phrase
      typedIndex = (typedIndex + 1) % typedPhrases.length;
      setTimeout(type, 500);
    }
  }

  // start typing after a short delay to allow reveal animation to begin
  setTimeout(type, 1500);
});