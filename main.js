/* ============================================
   SARASWATI DENTAL CLINIC — Central Config & JS
   ============================================ */

const CONFIG = {
  businessName: "Saraswati Dental Clinic",
  tagline: "Precision Dentistry. Genuine Care.",
  phone: "+91-XXXXXXXXXX",
  whatsapp: "91XXXXXXXXXX",
  address: "456, Gomti Nagar, Lucknow, Uttar Pradesh - 226010",
  email: "hello@saraswatidental.in",
  mapEmbedUrl: "YOUR_GOOGLE_MAPS_EMBED_URL",
  googleReviewUrl: "#",
  leadDoctor: "Dr. Priya Srivastava",
  leadDoctorQual: "BDS, MDS – Prosthodontics",
  primaryColor: "#0A2463",
  accentColor: "#C9A84C",
  heroImage: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1600&q=90"
};

/* ---------- DOM Ready ---------- */
document.addEventListener('DOMContentLoaded', () => {
  injectConfigData();
  initHeader();
  initMobileNav();
  initBookingModal();
  initScrollAnimations();
  initTestimonialCarousel();
  initFaqAccordion();
  initNewsletterForm();
  initContactForm();
  highlightActiveNav();
});

/* ---------- Inject CONFIG Data ---------- */
function injectConfigData() {
  // Business name
  document.querySelectorAll('[data-config="businessName"]').forEach(el => {
    el.textContent = CONFIG.businessName;
  });

  // Tagline
  document.querySelectorAll('[data-config="tagline"]').forEach(el => {
    el.textContent = CONFIG.tagline;
  });

  // Phone
  document.querySelectorAll('[data-config="phone"]').forEach(el => {
    el.textContent = CONFIG.phone;
  });
  document.querySelectorAll('[data-config-href="phone"]').forEach(el => {
    el.href = `tel:${CONFIG.phone.replace(/[^+\d]/g, '')}`;
  });

  // WhatsApp
  document.querySelectorAll('[data-config="whatsapp"]').forEach(el => {
    el.textContent = CONFIG.phone;
  });

  // Address
  document.querySelectorAll('[data-config="address"]').forEach(el => {
    el.textContent = CONFIG.address;
  });

  // Email
  document.querySelectorAll('[data-config="email"]').forEach(el => {
    el.textContent = CONFIG.email;
  });
  document.querySelectorAll('[data-config-href="email"]').forEach(el => {
    el.href = `mailto:${CONFIG.email}`;
  });

  // Lead Doctor
  document.querySelectorAll('[data-config="leadDoctor"]').forEach(el => {
    el.textContent = CONFIG.leadDoctor;
  });
  document.querySelectorAll('[data-config="leadDoctorQual"]').forEach(el => {
    el.textContent = CONFIG.leadDoctorQual;
  });

  // Hero image
  document.querySelectorAll('[data-config-bg="heroImage"]').forEach(el => {
    el.style.backgroundImage = `url('${CONFIG.heroImage}')`;
  });

  // Google Review URL
  document.querySelectorAll('[data-config-href="googleReview"]').forEach(el => {
    el.href = CONFIG.googleReviewUrl;
  });

  // Map embed
  document.querySelectorAll('[data-config-src="mapEmbed"]').forEach(el => {
    if (CONFIG.mapEmbedUrl && CONFIG.mapEmbedUrl !== 'YOUR_GOOGLE_MAPS_EMBED_URL') {
      el.src = CONFIG.mapEmbedUrl;
    }
  });

  // WhatsApp float link
  const waMessage = encodeURIComponent(`Hi, I'd like to book an appointment at ${CONFIG.businessName}.`);
  document.querySelectorAll('.whatsapp-float').forEach(el => {
    el.href = `https://wa.me/${CONFIG.whatsapp}?text=${waMessage}`;
  });

  // Footer brand
  document.querySelectorAll('[data-config="footerBrand"]').forEach(el => {
    el.textContent = CONFIG.businessName;
  });
}

/* ---------- Header Scroll Effect ---------- */
function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Mobile Navigation ---------- */
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  });

  // Close on link click
  mobileNav.querySelectorAll('a:not(.btn-open-modal)').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Modal opener inside mobile nav
  mobileNav.querySelectorAll('.btn-open-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      hamburger.classList.remove('active');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(() => openBookingModal(), 200);
    });
  });
}

/* ---------- Booking Modal ---------- */
function initBookingModal() {
  const overlay = document.getElementById('bookingModal');
  if (!overlay) return;

  // Open triggers
  document.querySelectorAll('.btn-open-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openBookingModal();
    });
  });

  // Close triggers
  const closeBtn = overlay.querySelector('.modal-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeBookingModal);
  }

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeBookingModal();
  });

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeBookingModal();
  });

  // Form submit
  const form = overlay.querySelector('#bookingForm');
  if (form) {
    form.addEventListener('submit', handleBookingSubmit);
  }
}

function openBookingModal() {
  const overlay = document.getElementById('bookingModal');
  if (!overlay) return;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Reset form
  const form = overlay.querySelector('#bookingForm');
  const success = overlay.querySelector('.modal-success');
  if (form) form.style.display = '';
  if (success) success.style.display = 'none';

  // Remove error states
  overlay.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
  overlay.querySelectorAll('.form-error-text').forEach(el => el.classList.remove('show'));
}

function closeBookingModal() {
  const overlay = document.getElementById('bookingModal');
  if (!overlay) return;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function handleBookingSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const overlay = document.getElementById('bookingModal');

  // Validate
  let isValid = true;
  const requiredFields = form.querySelectorAll('[required]');
  requiredFields.forEach(field => {
    const errorText = field.parentElement.querySelector('.form-error-text');
    if (!field.value.trim()) {
      field.classList.add('error');
      if (errorText) errorText.classList.add('show');
      isValid = false;
    } else {
      field.classList.remove('error');
      if (errorText) errorText.classList.remove('show');
    }
  });

  if (!isValid) return;

  // Get name
  const name = form.querySelector('#modalName').value.trim();

  // Show success
  form.style.display = 'none';
  const success = overlay.querySelector('.modal-success');
  if (success) {
    success.style.display = 'block';
    const successName = success.querySelector('.success-name');
    if (successName) successName.textContent = name;
  }

  // Reset form for next use
  form.reset();
}

/* ---------- Scroll Animations ---------- */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

/* ---------- Testimonial Carousel ---------- */
function initTestimonialCarousel() {
  const track = document.querySelector('.testimonial-track');
  if (!track) return;

  const slides = track.querySelectorAll('.testimonial-slide');
  if (slides.length === 0) return;

  let current = 0;
  const total = slides.length;

  function goTo(index) {
    if (index < 0) index = total - 1;
    if (index >= total) index = 0;
    current = index;
    track.style.transform = `translateX(-${current * 100}%)`;
  }

  // Auto-play
  let interval = setInterval(() => goTo(current + 1), 4000);

  // Controls
  const prevBtn = document.querySelector('.carousel-prev');
  const nextBtn = document.querySelector('.carousel-next');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      clearInterval(interval);
      goTo(current - 1);
      interval = setInterval(() => goTo(current + 1), 4000);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      clearInterval(interval);
      goTo(current + 1);
      interval = setInterval(() => goTo(current + 1), 4000);
    });
  }
}

/* ---------- FAQ Accordion ---------- */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all
      items.forEach(other => {
        other.classList.remove('active');
        const otherAnswer = other.querySelector('.faq-answer');
        if (otherAnswer) otherAnswer.style.maxHeight = '0';
      });

      // Toggle current
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* ---------- Newsletter Form ---------- */
function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    if (!input || !input.value.trim()) return;

    form.style.display = 'none';
    const success = document.querySelector('.newsletter-success');
    if (success) success.style.display = 'block';
  });
}

/* ---------- Contact Form ---------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    requiredFields.forEach(field => {
      const errorText = field.parentElement.querySelector('.form-error-text');
      if (!field.value.trim()) {
        field.classList.add('error');
        if (errorText) errorText.classList.add('show');
        isValid = false;
      } else {
        field.classList.remove('error');
        if (errorText) errorText.classList.remove('show');
      }
    });

    if (!isValid) return;

    const name = form.querySelector('#contactName').value.trim();

    // Replace form with success
    const formCard = form.closest('.contact-form-card');
    if (formCard) {
      formCard.innerHTML = `
        <div class="modal-success" style="display:block;">
          <div class="success-icon">✓</div>
          <h3>Thank You, ${name}!</h3>
          <p>We've received your appointment request. Our team will confirm your slot within 2 hours.</p>
        </div>
      `;
    }
  });
}

/* ---------- Active Nav Highlight ---------- */
function highlightActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const navMap = {
    'index.html': 'Home',
    '': 'Home',
    'about.html': 'About',
    'services.html': 'Services',
    'blog.html': 'Blog',
    'blog-post-1.html': 'Blog',
    'blog-post-2.html': 'Blog',
    'contact.html': 'Contact'
  };

  const activeLabel = navMap[currentPage];
  if (!activeLabel) return;

  // Desktop nav
  document.querySelectorAll('.nav-desktop a').forEach(link => {
    if (link.textContent.trim() === activeLabel) {
      link.classList.add('active');
    }
  });

  // Mobile nav
  document.querySelectorAll('.mobile-nav-links a').forEach(link => {
    if (link.textContent.trim() === activeLabel) {
      link.classList.add('active');
    }
  });
}
