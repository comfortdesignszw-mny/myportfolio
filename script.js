//smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Prevent default anchor click behavior
        const targetElement = document.querySelector(this.getAttribute('href'));
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth' // Smoothly animates the scroll
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.querySelector(".nav-bar");
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.98)';
  } else {
    navbar.style.backgroundColor = "rgba(10, 10, 10, 0.1)";
  }
});