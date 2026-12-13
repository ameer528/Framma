// Opens or closes the mobile menu
function toggleMenu() {
  document.getElementById('menu').classList.toggle('open');
}

// Closes the mobile menu (used after tapping a link)
function closeMenu() {
  document.getElementById('menu').classList.remove('open');
}

// Dark blurred top bar after scrolling + green progress line at the very top
function handleScroll() {
  var nav = document.getElementById('nav');
  nav.classList.toggle('scrolled', window.scrollY > 30);
  var total = document.documentElement.scrollHeight - window.innerHeight;
  var percent = total > 0 ? (window.scrollY / total) * 100 : 0;
  document.getElementById('progress').style.width = percent + '%';
}

// Fades sections in as they come into view
function setupReveal() {
  var items = document.querySelectorAll('.reveal');
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(function (el) { observer.observe(el); });
}

// Makes the 3D orb lean toward your finger or mouse
function moveOrb(x, y) {
  var orb = document.getElementById('orb');
  var rotY = ((x / window.innerWidth) - 0.5) * 30;
  var rotX = ((y / window.innerHeight) - 0.5) * -30;
  orb.style.transform = 'rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg)';
}

// Tilts cards in 3D and moves a green spotlight inside them
function setupTilt() {
  document.querySelectorAll('.tilt').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var box = card.getBoundingClientRect();
      var px = (e.clientX - box.left) / box.width;
      var py = (e.clientY - box.top) / box.height;
      card.style.setProperty('--mx', (px * 100) + '%');
      card.style.setProperty('--my', (py * 100) + '%');
      card.style.transform = 'perspective(800px) rotateX(' + ((0.5 - py) * 10) + 'deg) rotateY(' + ((px - 0.5) * 10) + 'deg) translateY(-4px)';
    });
    card.addEventListener('pointerleave', function () {
      card.style.transform = '';
    });
  });
}

// Doubles the ticker text so it scrolls forever without a gap
function buildMarquee() {
  var track = document.getElementById('track');
  track.innerHTML = track.innerHTML + track.innerHTML;
}

// Sends the contact form to WhatsApp
// IMPORTANT: change the number below to your real number (country code, no + or spaces)
function sendInquiry(event) {
  event.preventDefault();
  var phone = '234XXXXXXXXXX';
  var name = document.getElementById('name').value.trim();
  var email = document.getElementById('email').value.trim();
  var message = document.getElementById('message').value.trim();
  var text = 'Hello Framma, I am ' + name + ' (' + email + '). ' + message;
  window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(text), '_blank');
  document.getElementById('formNote').textContent = 'Thanks! Opening WhatsApp...';
  document.getElementById('inquiryForm').reset();
}

// Puts the current year in the footer
function setYear() {
  document.getElementById('year').textContent = new Date().getFullYear();
}

// Starts everything when the page loads
function init() {
  setYear();
  buildMarquee();
  setupReveal();
  setupTilt();
  handleScroll();
  document.getElementById('menuBtn').addEventListener('click', toggleMenu);
  document.querySelectorAll('#menu a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });
  window.addEventListener('scroll', handleScroll);
  window.addEventListener('pointermove', function (e) { moveOrb(e.clientX, e.clientY); });
  document.getElementById('inquiryForm').addEventListener('submit', sendInquiry);
}

document.addEventListener('DOMContentLoaded', init);
