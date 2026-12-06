// Modern Smooth Scrolling (Vanilla JS)
document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll for all js-scroll links
  document.querySelectorAll('a.js-scroll').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;
      
      // Calculate position
      const headerOffset = 80; // Adjust if you have a fixed header
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      // Smooth scroll
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      // Update URL without jumping
      history.pushState(null, null, targetId);
    });
  });

  // Typed.js initialization (if you're using it)
  if (typeof Typed !== 'undefined') {
    new Typed("#typed", {
      strings: ["Web Developer", "Tech Enthusiast", "Problem Solver"],
      typeSpeed: 100,
      backSpeed: 60,
      loop: true,
      cursorChar: "|",
      backDelay: 1500
    });
  }

  // Intersection Observer for animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate__animated', 'animate__fadeIn');
        // Stop observing after animation is applied
        observer.unobserve(entry.target); 
      }
    });
  }, {
    threshold: 0.1 // Trigger when 10% of the item is visible
  });

  // Observe elements with specific classes for animation
  document.querySelectorAll('.animate__fadeInLeft, .animate__fadeInUp, .service-box, .experience-item, .education-item, .certificate-box').forEach((element) => {
    element.classList.add('animate__animated'); // Add the base class for animation libraries
    // Do not add specific animation classes here, let them be in HTML for initial state
    observer.observe(element);
  });

  // Theme Toggle Logic
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;
  const icon = themeToggle ? themeToggle.querySelector('i') : null;
  const textSpan = themeToggle ? themeToggle.querySelector('span') : null;

  // 1. Check for saved theme preference on load
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    body.classList.add(savedTheme + '-mode');
    updateThemeToggleButton(savedTheme);
  } else {
    // Default to light mode if no preference is saved
    updateThemeToggleButton('light');
  }

  function updateThemeToggleButton(currentTheme) {
    if (icon) {
      if (currentTheme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        if (textSpan) textSpan.textContent = '';
      } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        if (textSpan) textSpan.textContent = '';
      }
    }
  }

  // 2. Add event listener to the toggle button
  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      body.classList.toggle('dark-mode'); // Toggles the class

      // Save the new preference
      if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        updateThemeToggleButton('dark');
      } else {
        localStorage.setItem('theme', 'light');
        updateThemeToggleButton('light');
      }
    });
  }

});