/* ==========================================
   JOMA SAENZ PORTFOLIO - SCRIPTS
   ========================================== */

document.addEventListener('DOMContentLoaded', function() {
  
  // ==========================================
  // Headshot Flipper (Home page)
  // ==========================================
  const headshot = document.querySelector('.headshot-flipper');
  if (headshot) {
    const indicators = document.querySelectorAll('.headshot-flipper__indicator');
    
    headshot.addEventListener('click', function() {
      this.classList.toggle('headshot-flipper--flipped');
      
      // Update indicators
      if (this.classList.contains('headshot-flipper--flipped')) {
        indicators[0].classList.remove('headshot-flipper__indicator--active');
        indicators[1].classList.add('headshot-flipper__indicator--active');
      } else {
        indicators[0].classList.add('headshot-flipper__indicator--active');
        indicators[1].classList.remove('headshot-flipper__indicator--active');
      }
    });
  }

  // ==========================================
  // Contact Form Handling
  // ==========================================
  const contactForm = document.querySelector('.contact__form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
      };
      
      console.log('Form submitted:', formData);
      
      // You can add your form submission logic here
      // For example, sending to a backend or email service
      
      alert('Thank you for your message! I\'ll get back to you soon.');
      contactForm.reset();
    });
  }

  // ==========================================
  // Smooth scroll for anchor links
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // ==========================================
  // Video Player Click Handler
  // ==========================================
  const videoPlayers = document.querySelectorAll('.video-player__btn');
  videoPlayers.forEach(btn => {
    btn.addEventListener('click', function() {
      // You can add video embed logic here
      // For example, replacing the placeholder with a YouTube/Vimeo embed
      console.log('Video play clicked');
    });
  });

});
