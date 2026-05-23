document.addEventListener('DOMContentLoaded', function() {
  /* ========== MOBILE MENU ========== */
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav ul');

  if (toggle) {
    toggle.addEventListener('click', function() {
      nav.classList.toggle('open');
      toggle.classList.toggle('open');
    });

    document.querySelectorAll('nav a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.classList.remove('open');
      });
    });
  }

  /* ========== ACTIVE NAV LINK ========== */
  document.querySelectorAll('nav a').forEach(link => {
    if (link.href === window.location.href) {
      link.classList.add('active');
    }
  });

  /* ========== SCROLL REVEAL ========== */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ========== BACK TO TOP ========== */
  const backToTop = document.querySelector('.back-to-top');

  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ========== TYPING EFFECT ========== */
  const sloganEl = document.querySelector('.slogan-text');
  if (sloganEl) {
    const text = sloganEl.textContent;
    sloganEl.textContent = '';
    let i = 0;
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    sloganEl.after(cursor);

    function typeWriter() {
      if (i < text.length) {
        sloganEl.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 60);
      }
    }
    setTimeout(typeWriter, 1500);
  }

  /* ========== COUNTER ANIMATION ========== */
  const counters = document.querySelectorAll('.counter');
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target);
          const duration = 2000;
          const step = Math.max(1, Math.floor(target / 60));
          let current = 0;

          const updateCounter = () => {
            current += step;
            if (current < target) {
              el.textContent = current;
              requestAnimationFrame(updateCounter);
            } else {
              el.textContent = target;
            }
          };
          updateCounter();
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));
  }

  /* ========== SMOOTH SCROLL FOR ANCHORS ========== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ========== HERO SLIDESHOW ========== */
  const slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 1) {
    let current = 0;
    setInterval(() => {
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }, 5000);
  }

  /* ========== LIGHTBOX ========== */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');

  if (lightbox && lightboxImg) {
    document.querySelectorAll('.showcase-item, .gallery-item').forEach(item => {
      item.addEventListener('click', function() {
        const img = this.querySelector('img');
        if (img) {
          lightboxImg.src = img.getAttribute('src');
          lightboxImg.alt = img.getAttribute('alt') || '';
          lightbox.classList.add('open');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };

    lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function(e) {
      if (e.target === this) closeLightbox();
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
    });
  }

  /* ========== EMAIL OBFUSCATION ========== */
  document.querySelectorAll('.email-obfuscate').forEach(el => {
    const user = el.dataset.user;
    const domain = el.dataset.domain;
    const tld = el.dataset.tld;
    if (user && domain && tld) {
      el.innerHTML = `<a href="mailto:${user}@${domain}.${tld}">${user}@${domain}.${tld}</a>`;
    }
  });

  /* ========== WHATSAPP TRACKING ========== */
  const whatsappBtn = document.querySelector('.whatsapp-float');
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', function() {
      console.log('WhatsApp button clicked');
    });
  }
});
