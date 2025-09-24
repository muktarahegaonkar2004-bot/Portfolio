 // =======================
// Dark Mode Toggle
// =======================
const themeToggle = document.getElementById('theme-toggle');

themeToggle.addEventListener('click', () => {
  // Toggle dark class on body
  document.body.classList.toggle('dark');

  // Optionally change the icon on the button
  if (document.body.classList.contains('dark')) {
    themeToggle.textContent = '☀️'; // sun icon
  } else {
    themeToggle.textContent = '🌙'; // moon icon
  }
});
// =======================
// Profile photo upload
// =======================
const uploadInput = document.getElementById('upload-photo');
const profileImg = document.getElementById('profile-img');

uploadInput.addEventListener('change', function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      profileImg.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }
});

// Shrink header on scroll
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('shrink');
  } else {
    header.classList.remove('shrink');
  }
});
// Smooth scroll for nav links
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
    nav.classList.remove('active'); // close menu on mobile
  });
});


// =======================
// Mobile Menu Toggle
// =======================
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// Close menu automatically when a link is clicked (on mobile)
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
  });
});

// =======================
// Scroll Reveal Animation
// =======================
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  const revealPoint = 50; // pixels before the element enters viewport

  reveals.forEach(reveal => {
    const revealTop = reveal.getBoundingClientRect().top;

    if (revealTop < windowHeight - revealPoint) {
      reveal.classList.add('active');
    } else {
      reveal.classList.remove('active'); // remove if you want repeated animation
    }
  });
}

window.addEventListener('scroll', revealOnScroll);

// Run once on load
revealOnScroll();
