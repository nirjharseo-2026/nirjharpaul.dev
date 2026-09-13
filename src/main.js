/* ==========================================================================
   MAIN APPLICATION INTERACTION ENGINE (OPTIMIZED & ACCESSIBLE)
   ========================================================================== */

import { CanvasAnimationEngine } from './animationEngine.js';

document.addEventListener('DOMContentLoaded', () => {
  // DOM References
  const canvasElement = document.getElementById('heroCanvas');
  const loaderScreen = document.getElementById('loaderScreen');
  const loaderBar = document.getElementById('loaderBar');
  const loaderText = document.getElementById('loaderText');

  const cursorDot = document.getElementById('cursor');
  const cursorFollower = document.getElementById('cursorFollower');
  const navbar = document.getElementById('navbar');

  const contactModal = document.getElementById('contactModal');
  const modalCloseBtn = document.getElementById('modalClose');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  const contactForm = document.getElementById('contactForm');

  const navToggleBtn = document.getElementById('navToggleBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 768;

  // 1. Cursor Handling for Desktop
  if (isTouchDevice) {
    if (cursorDot) cursorDot.style.display = 'none';
    if (cursorFollower) cursorFollower.style.display = 'none';
  } else {
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;
    let hasMovedMouse = false;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!hasMovedMouse) {
        hasMovedMouse = true;
        if (cursorDot) cursorDot.style.opacity = '1';
        if (cursorFollower) cursorFollower.style.opacity = '1';
      }

      if (cursorDot) {
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
      }
    }, { passive: true });

    function animateCursor() {
      followerX += (mouseX - followerX) * 0.15;
      followerY += (mouseY - followerY) * 0.15;

      if (cursorFollower) {
        cursorFollower.style.left = `${followerX}px`;
        cursorFollower.style.top = `${followerY}px`;
      }

      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.body.addEventListener('mouseover', (e) => {
      if (e.target.closest('a, button, .case-study-card, .service-editorial-card, input, select, textarea')) {
        document.body.classList.add('hovering-interactive');
      }
    }, { passive: true });

    document.body.addEventListener('mouseout', (e) => {
      if (e.target.closest('a, button, .case-study-card, .service-editorial-card, input, select, textarea')) {
        document.body.classList.remove('hovering-interactive');
      }
    }, { passive: true });
  }

  // 2. Mobile Navigation Drawer Toggle
  if (navToggleBtn && mobileNav) {
    navToggleBtn.addEventListener('click', () => {
      const isActive = navToggleBtn.classList.toggle('active');
      mobileNav.classList.toggle('active', isActive);
      document.body.style.overflow = isActive ? 'hidden' : '';
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggleBtn.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // 3. Canvas Animation Initialization
  const animationEngine = new CanvasAnimationEngine(canvasElement, 240, '/frames/frame_{index}.jpg');

  let loaderHidden = false;
  const hideLoader = () => {
    if (loaderHidden) return;
    loaderHidden = true;
    if (loaderScreen) {
      loaderScreen.classList.add('fade-out');
      setTimeout(() => {
        loaderScreen.style.display = 'none';
      }, 600);
    }
  };

  animationEngine.loadFrames(
    (progress, loadedCount) => {
      if (loaderBar) loaderBar.style.width = `${progress}%`;
      if (loaderText) loaderText.textContent = `Initializing ${progress}%`;

      if (progress >= 10 || loadedCount >= 5) {
        hideLoader();
      }
    },
    () => {
      hideLoader();
    }
  );

  setTimeout(hideLoader, 800);

  // 4. Scroll RAF Progress & Navbar Scroll Spy
  let ticking = false;
  function updateScrollProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progressRatio = maxScrollable > 0 ? Math.max(0, Math.min(1, scrollTop / maxScrollable)) : 0;

    animationEngine.setTargetProgress(progressRatio);

    if (scrollTop > 40) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    const sections = document.querySelectorAll('section[id]');
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.offsetHeight;
      if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      const desktopLinks = document.querySelectorAll('.nav-links a');
      desktopLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentSectionId}`);
      });
      mobileNavLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentSectionId}`);
      });
    }

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateScrollProgress);
      ticking = true;
    }
  }, { passive: true });

  updateScrollProgress();

  // 5. Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.case-study-card, .service-editorial-card, .principle-card, .cta-editorial-box');
  revealElements.forEach(el => el.classList.add('reveal-on-scroll'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  revealElements.forEach(el => revealObserver.observe(el));

  // 6. Interactive Portfolio Category Filtering
  const filterLinks = document.querySelectorAll('.filter-link');
  const caseStudyCards = document.querySelectorAll('.case-study-card');

  filterLinks.forEach(link => {
    link.addEventListener('click', () => {
      filterLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      const filterValue = link.getAttribute('data-filter');

      caseStudyCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('filtered-out');
        } else {
          card.classList.add('filtered-out');
        }
      });
    });
  });

  // 7. Contact Modal & Keyboard Accessibility
  const openModal = () => {
    navToggleBtn?.classList.remove('active');
    mobileNav?.classList.remove('active');
    document.body.style.overflow = '';
    contactModal?.classList.add('active');
    contactModal?.setAttribute('aria-hidden', 'false');
  };

  const closeModal = () => {
    contactModal?.classList.remove('active');
    contactModal?.setAttribute('aria-hidden', 'true');
  };

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (contactModal) {
    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && contactModal?.classList.contains('active')) {
      closeModal();
    }
  });

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      if (submitBtn) {
        submitBtn.innerHTML = '<span>✓ Inquiry Received</span>';
        submitBtn.style.background = '#22C55E';
        submitBtn.style.color = '#FFFFFF';
      }

      setTimeout(() => {
        closeModal();
        if (contactForm) contactForm.reset();
        if (submitBtn) {
          submitBtn.innerHTML = '<span>Submit Project Inquiry</span><span class="btn-arrow">↗</span>';
          submitBtn.style.background = '';
          submitBtn.style.color = '';
        }
      }, 1600);
    });
  }
});
