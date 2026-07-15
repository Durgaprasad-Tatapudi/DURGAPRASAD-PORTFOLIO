/* ========================================================================
   DURGA PRASAD TATAPUDI — AI & PLATFORM ENGINEERING PORTFOLIO
   JavaScript — Particles, Scroll Animations, Counters, Navigation
   ======================================================================== */

(function () {
  'use strict';

  // ===== PARTICLE / NEURAL NETWORK CANVAS =====
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };
  let animationId;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = document.documentElement.scrollHeight;
  }

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.baseX = this.x;
      this.baseY = this.y;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.density = Math.random() * 30 + 1;

      // Color variations
      const colors = [
        'rgba(0, 229, 255, ',  // Cyan
        'rgba(123, 97, 255, ', // Purple
        'rgba(0, 255, 170, ',  // Green
      ];
      this.colorBase = colors[Math.floor(Math.random() * colors.length)];
      this.alpha = Math.random() * 0.5 + 0.1;
    }

    draw() {
      ctx.fillStyle = this.colorBase + this.alpha + ')';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
    }

    update() {
      // Gentle drift
      this.x += this.speedX;
      this.y += this.speedY;

      // Wrap around
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;

      // Mouse interaction
      if (mouse.x !== null && mouse.y !== null) {
        const scrollY = window.scrollY;
        const dx = mouse.x - this.x;
        const dy = (mouse.y + scrollY) - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          const forceX = dx / distance * force * 2;
          const forceY = dy / distance * force * 2;
          this.x -= forceX;
          this.y -= forceY;
        }
      }

      this.draw();
    }
  }

  function initParticles() {
    particles = [];
    const area = canvas.width * canvas.height;
    const count = Math.min(Math.floor(area / 12000), 200);
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function connectParticles() {
    const maxDist = 120;
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const dist = dx * dx + dy * dy;
        if (dist < maxDist * maxDist) {
          const opacity = 1 - Math.sqrt(dist) / maxDist;
          ctx.strokeStyle = 'rgba(0, 229, 255, ' + (opacity * 0.12) + ')';
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => p.update());
    connectParticles();
    animationId = requestAnimationFrame(animateParticles);
  }

  // Debounced resize
  let resizeTimeout;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function () {
      resizeCanvas();
      initParticles();
    }, 250);
  });

  window.addEventListener('mousemove', function (e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseout', function () {
    mouse.x = null;
    mouse.y = null;
  });

  // Initialize particles
  resizeCanvas();
  initParticles();
  animateParticles();

  // Re-size canvas on content load
  window.addEventListener('load', function () {
    resizeCanvas();
    initParticles();
  });


  // ===== NAVBAR =====
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinksAll = document.querySelectorAll('.nav-link');

  // Scroll effect
  let lastScroll = 0;
  let ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        const scrollY = window.scrollY;
        if (scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
        lastScroll = scrollY;

        // Active section highlight
        updateActiveNav();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 200;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinksAll.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // Mobile toggle
  navToggle.addEventListener('click', function () {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close on link click
  navLinksAll.forEach(function (link) {
    link.addEventListener('click', function () {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });


  // ===== SCROLL REVEAL ANIMATION =====
  let revealElements = [];
  function addRevealClasses() {
    const elements = document.querySelectorAll(
      '.about-card, .exp-card, .project-card, .skill-category, .ach-card, .contact-item, .contact-form-wrapper, .section-header, .glance-item, .cert-item, .profile-item, .highlight-item'
    );
    elements.forEach(function (el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (i % 6) * 0.08 + 's';
      revealElements.push(el);
    });
  }

  let revealTicking = false;
  function handleScrollReveal() {
    if (!revealTicking) {
      window.requestAnimationFrame(function () {
        const triggerBottom = window.innerHeight * 0.88;
        revealElements.forEach(function (el) {
          const top = el.getBoundingClientRect().top;
          if (top < triggerBottom) {
            el.classList.add('revealed');
          }
        });
        revealTicking = false;
      });
      revealTicking = true;
    }
  }

  addRevealClasses();
  window.addEventListener('scroll', handleScrollReveal, { passive: true });
  handleScrollReveal(); // Initial check




  // ===== CONTACT FORM (Standard FormSubmit) =====

  var contactForm = document.getElementById('contactForm');
  var toastContainer = document.getElementById('toastContainer');

  // Set _next redirect URL dynamically (redirects back to this page with ?submitted=true)
  (function setFormNextUrl() {
    var nextInput = document.getElementById('formNextUrl');
    if (nextInput) {
      var baseUrl = window.location.origin + window.location.pathname;
      nextInput.value = baseUrl + '?submitted=true#contact';
    }
  })();

  // Clear form on page load (prevent cached values)
  if (contactForm) {
    contactForm.reset();
  }

  // --- Check for successful submission redirect ---
  (function checkSubmissionSuccess() {
    var params = new URLSearchParams(window.location.search);
    if (params.get('submitted') === 'true') {
      // Show success toast after brief delay for page to render
      setTimeout(function () {
        showToast(
          'success',
          '✓ Message Sent Successfully!',
          'Thank you for reaching out. I will get back to you soon.'
        );
      }, 500);

      // Clean URL (remove ?submitted=true) without page reload
      var cleanUrl = window.location.origin + window.location.pathname + window.location.hash;
      window.history.replaceState({}, document.title, cleanUrl);
    }
  })();

  // --- Toast Notification System ---
  function showToast(type, title, message) {
    var iconHTML = type === 'success'
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';

    var toast = document.createElement('div');
    toast.className = 'toast toast-' + type;
    toast.innerHTML =
      '<div class="toast-icon">' + iconHTML + '</div>' +
      '<div class="toast-body">' +
        '<div class="toast-title">' + sanitize(title) + '</div>' +
        '<div class="toast-message">' + sanitize(message) + '</div>' +
      '</div>' +
      '<button class="toast-close" aria-label="Close notification">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
      '</button>';

    toastContainer.appendChild(toast);

    // Close button
    toast.querySelector('.toast-close').addEventListener('click', function () {
      dismissToast(toast);
    });

    // Auto-dismiss after 6 seconds
    setTimeout(function () {
      dismissToast(toast);
    }, 6000);
  }

  function dismissToast(toast) {
    if (toast.classList.contains('toast-exit')) return;
    toast.classList.add('toast-exit');
    setTimeout(function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 400);
  }

  // --- Input Sanitization ---
  function sanitize(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  // --- Validation ---
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function clearFieldError(field) {
    field.classList.remove('input-error');
    var existing = field.parentNode.querySelector('.form-error-msg');
    if (existing) existing.parentNode.removeChild(existing);
  }

  function showFieldError(field, message) {
    field.classList.add('input-error');
    var existing = field.parentNode.querySelector('.form-error-msg');
    if (existing) existing.parentNode.removeChild(existing);
    var errEl = document.createElement('span');
    errEl.className = 'form-error-msg';
    errEl.textContent = message;
    field.parentNode.appendChild(errEl);
  }

  function validateForm() {
    var nameField = contactForm.querySelector('#name');
    var emailField = contactForm.querySelector('#email');
    var subjectField = contactForm.querySelector('#subject');
    var messageField = contactForm.querySelector('#message');
    var isValid = true;

    // Clear all previous errors
    [nameField, emailField, subjectField, messageField].forEach(function (f) {
      clearFieldError(f);
    });

    if (!nameField.value.trim()) {
      showFieldError(nameField, 'Please enter your name');
      isValid = false;
    }

    if (!emailField.value.trim()) {
      showFieldError(emailField, 'Please enter your email');
      isValid = false;
    } else if (!validateEmail(emailField.value.trim())) {
      showFieldError(emailField, 'Please enter a valid email address');
      isValid = false;
    }

    if (!subjectField.value.trim()) {
      showFieldError(subjectField, 'Please enter a subject');
      isValid = false;
    }

    if (!messageField.value.trim()) {
      showFieldError(messageField, 'Please enter your message');
      isValid = false;
    }

    return isValid;
  }

  // Clear error on input
  if (contactForm) {
    ['name', 'email', 'subject', 'message'].forEach(function (id) {
      var field = contactForm.querySelector('#' + id);
      if (field) {
        field.addEventListener('input', function () {
          clearFieldError(this);
        });
      }
    });
  }

  // --- Form Submit Handler ---
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      // Validate first
      if (!validateForm()) {
        e.preventDefault(); // Block submission ONLY if validation fails
        return;
      }

      // Validation passed — show loading state
      const btn = contactForm.querySelector('.btn-submit');
      btn.classList.add('btn-loading');
      btn.innerHTML = '<span class="btn-spinner"></span> Sending...';
      
      // Let the browser submit the form natively to FormSubmit.
      // FormSubmit requires native submission to process the CAPTCHA correctly.
      // After CAPTCHA, it redirects to thankyou.html, which redirects back here.
    });
  }

  // --- Check for successful submission redirect ---
  (function checkSubmissionSuccess() {
    var params = new URLSearchParams(window.location.search);
    if (params.get('submitted') === 'true') {
      // Show success toast after brief delay for page to render
      setTimeout(function () {
        showToast(
          'success',
          '✓ Message Sent Successfully!',
          'Thank you for reaching out. I will get back to you soon.'
        );
      }, 500);

      // Clean URL (remove ?submitted=true) without page reload
      var cleanUrl = window.location.origin + window.location.pathname + window.location.hash;
      window.history.replaceState({}, document.title, cleanUrl);
    }
  })();


  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  // ===== PARALLAX ON HERO ARCHITECTURE =====
  const heroArch = document.querySelector('.hero-architecture');
  if (heroArch && window.innerWidth > 768) {
    document.addEventListener('mousemove', function (e) {
      const x = (e.clientX / window.innerWidth - 0.5) * 10;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      heroArch.style.transform = 'perspective(1000px) rotateY(' + x + 'deg) rotateX(' + (-y) + 'deg)';
    });
  }

  // ===== ROLE ROTATOR =====
  (function initRoleRotator() {
    var rotator = document.querySelector('.role-rotator');
    if (!rotator) return;

    var roles = rotator.querySelectorAll('.role-text');
    var currentIndex = 0;
    var totalRoles = roles.length;
    var displayTime = 2500;  // ms visible
    var transitionTime = 500; // ms for fade out/in

    function rotateRole() {
      var current = roles[currentIndex];

      // Step 1: Fade out current (slide up + fade)
      current.classList.remove('role-active');
      current.classList.add('role-exit');

      // Step 2: After transition completes, activate next
      setTimeout(function () {
        current.classList.remove('role-exit');

        // Advance index
        currentIndex = (currentIndex + 1) % totalRoles;
        var next = roles[currentIndex];

        // Next starts below (default state) then slides up
        next.classList.add('role-active');
      }, transitionTime);
    }

    // Start the rotation cycle
    setInterval(rotateRole, displayTime + transitionTime);
  })();

})();
