/* Design 3: Royal Opulence - Script */

function initApp() {
  // ===== NAVBAR SCROLL =====
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  // ===== ACTIVE NAV LINK =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function handleScroll() {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    if (scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
    updateActiveNav();
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== MOBILE MENU =====
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link, .btn-book-mobile');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ===== SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  function updateActiveNav() {
    const scrollY = window.scrollY + 150;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // ===== REVEAL ON SCROLL =====
  // Reveal on scroll - use both IntersectionObserver and scroll fallback
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  function checkReveal() {
    revealElements.forEach(el => {
      if (el.classList.contains('revealed')) return;
      // Skip hero elements - handled by CSS animation
      if (el.closest('.hero')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 30) {
        el.classList.add('revealed');
      }
    });
  }

  // Use IntersectionObserver as primary
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });

    revealElements.forEach(el => {
      if (!el.closest('.hero')) {
        revealObserver.observe(el);
      }
    });
  }

  // Scroll fallback for reliability  
  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        checkReveal();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });
  
  // Check on load and after short delays
  checkReveal();
  setTimeout(checkReveal, 100);
  setTimeout(checkReveal, 500);
  setTimeout(checkReveal, 1000);
  window.addEventListener('load', checkReveal);

  // ===== COUNTER ANIMATION =====
  const statNumbers = document.querySelectorAll('.stat-number');
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;
    statNumbers.forEach(el => {
      const target = parseFloat(el.getAttribute('data-count'));
      const isDecimal = el.hasAttribute('data-decimal');
      const duration = 2000;
      const startTime = performance.now();
      function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = isDecimal ? target.toFixed(1) : target;
        }
      }
      requestAnimationFrame(update);
    });
  }

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counterObserver.observe(heroStats);
  }

  // ===== TESTIMONIAL FADE SLIDER =====
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.getElementById('testimonialDots');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  let currentSlide = 0;
  let testimonialInterval;

  if (slides.length > 0 && dotsContainer) {
    slides.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll('.dot');

    function goToSlide(index) {
      slides[currentSlide].classList.remove('active');
      dots[currentSlide].classList.remove('active');
      currentSlide = index;
      slides[currentSlide].classList.add('active');
      dots[currentSlide].classList.add('active');
    }

    function nextSlideFn() { goToSlide((currentSlide + 1) % slides.length); }
    function prevSlideFn() { goToSlide((currentSlide - 1 + slides.length) % slides.length); }

    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlideFn(); resetInterval(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlideFn(); resetInterval(); });

    function resetInterval() {
      clearInterval(testimonialInterval);
      testimonialInterval = setInterval(nextSlideFn, 5000);
    }
    testimonialInterval = setInterval(nextSlideFn, 5000);
  }

  // ===== HORIZONTAL GALLERY SCROLL WITH DRAG =====
  const galleryScroll = document.getElementById('galleryScroll');
  const galleryPrev = document.getElementById('galleryPrev');
  const galleryNext = document.getElementById('galleryNext');

  if (galleryScroll) {
    let isDragging = false;
    let startX;
    let scrollLeft;

    galleryScroll.addEventListener('mousedown', (e) => {
      isDragging = true;
      galleryScroll.classList.add('dragging');
      startX = e.pageX - galleryScroll.offsetLeft;
      scrollLeft = galleryScroll.scrollLeft;
    });
    galleryScroll.addEventListener('mouseleave', () => {
      isDragging = false;
      galleryScroll.classList.remove('dragging');
    });
    galleryScroll.addEventListener('mouseup', () => {
      isDragging = false;
      galleryScroll.classList.remove('dragging');
    });
    galleryScroll.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - galleryScroll.offsetLeft;
      const walk = (x - startX) * 1.5;
      galleryScroll.scrollLeft = scrollLeft - walk;
    });

    // Touch support
    galleryScroll.addEventListener('touchstart', (e) => {
      startX = e.touches[0].pageX - galleryScroll.offsetLeft;
      scrollLeft = galleryScroll.scrollLeft;
    }, { passive: true });
    galleryScroll.addEventListener('touchmove', (e) => {
      const x = e.touches[0].pageX - galleryScroll.offsetLeft;
      const walk = (x - startX) * 1.5;
      galleryScroll.scrollLeft = scrollLeft - walk;
    }, { passive: true });

    if (galleryPrev) {
      galleryPrev.addEventListener('click', () => {
        galleryScroll.scrollBy({ left: -400, behavior: 'smooth' });
      });
    }
    if (galleryNext) {
      galleryNext.addEventListener('click', () => {
        galleryScroll.scrollBy({ left: 400, behavior: 'smooth' });
      });
    }
  }

  // ===== FORM HANDLING =====
  const reservationForm = document.getElementById('reservationForm');
  const contactForm = document.getElementById('contactForm');

  function handleFormSubmit(form, type) {
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      let message = '';
      if (type === 'reservation') {
        message = '*New Reservation Request*%0A'
          + 'Name: ' + (data.name || 'N/A') + '%0A'
          + 'Phone: ' + (data.phone || 'N/A') + '%0A'
          + 'Check-in: ' + data.checkin + '%0A'
          + 'Check-out: ' + data.checkout + '%0A'
          + 'Guests: ' + data.guests + '%0A'
          + 'Room: ' + data.room + '%0A'
          + 'Requests: ' + (data.requests || 'None');
      } else {
        message = '*New Contact Message*%0A'
          + 'Name: ' + data.name + '%0A'
          + 'Email: ' + (data.email || 'N/A') + '%0A'
          + 'Phone: ' + data.phone + '%0A'
          + 'Address: ' + (data.address || 'N/A') + '%0A'
          + 'Message: ' + (data.message || 'N/A');
      }
      const whatsappUrl = 'https://wa.me/919554286666?text=' + message;
      window.open(whatsappUrl, '_blank');
      form.reset();
    });
  }

  handleFormSubmit(reservationForm, 'reservation');
  handleFormSubmit(contactForm, 'contact');

  // ===== PARALLAX SUBTLE EFFECT ON HERO =====
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        heroBg.style.transform = 'scale(' + (1.05 + scrollY * 0.0001) + ') translateY(' + (scrollY * 0.3) + 'px)';
      }
    }, { passive: true });
  }

}

// Initialize immediately if DOM is ready, otherwise wait
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
