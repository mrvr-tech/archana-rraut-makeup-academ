/* ==========================================================================
   MIRA — Interactive Behavior (Navigation, Reviews, FAQ, Booking, Filters)
   ========================================================================== */

(function () {
  'use strict';

  // 1. Mobile Navigation Drawer
  const menuToggle = document.querySelector('[data-menu-open]');
  const menuClose = document.querySelector('[data-menu-close]');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => setDrawerOpen(true));
  }
  if (menuClose) {
    menuClose.addEventListener('click', () => setDrawerOpen(false));
  }
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll('a, button[data-book-trigger]').forEach((el) => {
      el.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  // 2. FAQ Accordion
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.contains('is-open');

      document.querySelectorAll('.faq-item.is-open').forEach((openItem) => {
        openItem.classList.remove('is-open');
        const trigger = openItem.querySelector('.faq-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 3. Client Reviews Switcher
  const reviews = [
    {
      quote: '“Natural, light lashes that last for weeks — exactly what I wanted.”',
      author: 'SAMPLE REVIEW · JULIA'
    },
    {
      quote: '“The calmest hour of my week. My skin glowed for days after the signature facial.”',
      author: 'SAMPLE REVIEW · HANNAH'
    },
    {
      quote: '“Cleanest gel manicure I have ever had, and such a warm, unhurried studio.”',
      author: 'SAMPLE REVIEW · SOFIA'
    }
  ];

  const reviewWrap = document.getElementById('review-quote-wrap');
  const reviewQuoteEl = document.getElementById('review-quote');
  const reviewAuthorEl = document.getElementById('review-author');
  const reviewDots = document.querySelectorAll('.review-dot');
  let activeReview = 0;

  function showReview(index) {
    if (!reviewQuoteEl || !reviewAuthorEl || !reviewWrap) return;
    activeReview = (index + reviews.length) % reviews.length;
    reviewWrap.style.opacity = '0';
    setTimeout(() => {
      reviewQuoteEl.textContent = reviews[activeReview].quote;
      reviewAuthorEl.textContent = reviews[activeReview].author;
      reviewDots.forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === activeReview);
        dot.setAttribute('aria-pressed', String(idx === activeReview));
      });
      reviewWrap.style.opacity = '1';
    }, 180);
  }

  reviewDots.forEach((dot, idx) => {
    dot.addEventListener('click', () => showReview(idx));
  });

  if (reviewDots.length > 0) {
    setInterval(() => showReview(activeReview + 1), 6500);
  }

  // 4. Booking Modal
  const modalBackdrop = document.getElementById('booking-modal');
  const bookTriggers = document.querySelectorAll('[data-book-trigger]');
  const modalCloseBtn = document.querySelector('[data-modal-close]');
  const bookingForm = document.getElementById('booking-form');
  const bookingFeedback = document.getElementById('booking-feedback');
  const serviceSelect = document.getElementById('booking-service');

  function openBookingModal(preselectedService) {
    if (!modalBackdrop) return;
    if (preselectedService && serviceSelect) {
      serviceSelect.value = preselectedService;
    }
    if (bookingFeedback) {
      bookingFeedback.classList.remove('is-visible');
    }
    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeBookingModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  bookTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const preset = trigger.getAttribute('data-service') || '';
      openBookingModal(preset);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeBookingModal);
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeBookingModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeBookingModal();
      setDrawerOpen(false);
    }
  });

  if (bookingForm && bookingFeedback) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('booking-name')?.value || 'Guest').trim();
      const service = serviceSelect?.value || 'your treatment';
      const date = document.getElementById('booking-date')?.value || 'your chosen date';
      const time = document.getElementById('booking-time')?.value || 'preferred time';

      bookingFeedback.textContent = `Thank you, ${name}. Your request for ${service} on ${date} at ${time} has been received — we’ll confirm shortly via email.`;
      bookingFeedback.classList.add('is-visible');
      bookingForm.reset();
    });
  }

  // 5. Services & Academy Category Filter
  const filterTabs = document.querySelectorAll('.filter-tab');
  const serviceCards = document.querySelectorAll('[data-category]');
  const academyGrid = document.querySelector('#academy-curriculum-grid');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-filter');
      filterTabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');

      if (academyGrid) {
        academyGrid.classList.toggle('is-filtered', target !== 'all');
      }

      serviceCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        const keepFeature = academyGrid && card.classList.contains('module-card--feature');
        const match = target === 'all' || cat === target || keepFeature;
        card.style.display = match ? 'flex' : 'none';
      });
    });
  });

  // 6. Contact Form Submission
  const contactForm = document.getElementById('contact-form');
  const contactFeedback = document.getElementById('contact-feedback');
  if (contactForm && contactFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const sender = (document.getElementById('contact-name')?.value || 'there').trim();
      contactFeedback.textContent = `Thank you, ${sender}. Your message is on its way to Archana Rraut Makeup Academy — we reply within one business day.`;
      contactFeedback.classList.add('is-visible');
      contactForm.reset();
    });
  }

  // 7. Hero Video Clips Auto-Swipe Reel
  const videoReel = document.getElementById('hero-video-reel');
  const videoTrack = document.getElementById('hero-video-track');
  const videoDots = document.querySelectorAll('.hero-video-dot');

  if (videoReel && videoTrack) {
    const slides = Array.from(videoTrack.querySelectorAll('.hero-video-slide'));
    const videos = slides.map((s) => s.querySelector('video'));
    let activeClip = 0;
    let swipeTimer = null;
    const CLIP_ADVANCE_MS = 6000;

    function resetTimer() {
      if (swipeTimer) clearTimeout(swipeTimer);
      swipeTimer = setTimeout(() => goToClip(activeClip + 1), CLIP_ADVANCE_MS);
    }

    function goToClip(index) {
      if (slides.length === 0) return;
      const next = (index + slides.length) % slides.length;

      videos.forEach((v, idx) => {
        if (!v) return;
        if (idx === next) {
          v.currentTime = 0;
          const playPromise = v.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {});
          }
        } else {
          v.pause();
        }
      });

      activeClip = next;
      videoTrack.style.transform = `translateX(-${activeClip * 100}%)`;

      videoDots.forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === activeClip);
        dot.setAttribute('aria-pressed', String(idx === activeClip));
      });

      resetTimer();
    }

    videos.forEach((v, idx) => {
      if (!v) return;
      v.addEventListener('ended', () => {
        if (idx === activeClip) {
          goToClip(activeClip + 1);
        }
      });
    });

    videoDots.forEach((dot, idx) => {
      dot.addEventListener('click', () => goToClip(idx));
    });

    // Touch swipe support inside the selected hero arch frame
    let touchStartX = 0;
    videoReel.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    videoReel.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        goToClip(dx < 0 ? activeClip + 1 : activeClip - 1);
      }
    }, { passive: true });

    goToClip(0);
  }

  // 8. Floating WhatsApp Chat Popup
  const waToggle = document.getElementById('wa-toggle');
  const waPopup = document.getElementById('wa-popup');
  const waClose = document.getElementById('wa-close');
  const waChips = document.querySelectorAll('.wa-chip');
  const waInput = document.getElementById('wa-message-input');
  const waSendLink = document.getElementById('wa-send-link');

  function updateWaHref() {
    if (!waSendLink || !waInput) return;
    const text = encodeURIComponent(waInput.value.trim() || 'Hi, I would like to know more about Archana Rraut Makeup Academy.');
    waSendLink.href = `https://wa.me/919049479436?text=${text}`;
  }

  function setWaOpen(open) {
    if (!waPopup || !waToggle) return;
    waPopup.classList.toggle('is-open', open);
    waPopup.setAttribute('aria-hidden', String(!open));
    waToggle.setAttribute('aria-expanded', String(open));
  }

  if (waToggle && waPopup) {
    waToggle.addEventListener('click', () => {
      setWaOpen(!waPopup.classList.contains('is-open'));
    });
  }
  if (waClose) {
    waClose.addEventListener('click', () => setWaOpen(false));
  }
  waChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      waChips.forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      if (waInput) {
        waInput.value = chip.getAttribute('data-wa-msg') || '';
        updateWaHref();
      }
    });
  });
  if (waInput) {
    waInput.addEventListener('input', updateWaHref);
  }
})();
