/**
 * TITAN GAMING HUB — INTERACTIVE CYBERPUNK ENGINE
 * Functional WhatsApp Booking, Cyber Audio Synthesizer,
 * Real Shop Lightbox Gallery, Pricing Calculator & Mobile Nav.
 */

document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_PHONE = '919785466532'; // International format for wa.me

  /* ==========================================================================
     1. CYBER AUDIO SYNTHESIZER (Web Audio API)
     Futuristic feedback sounds without external audio file dependencies
     ========================================================================== */
  let audioCtx = null;
  let soundEnabled = false;

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playCyberTone(type = 'click') {
    if (!soundEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;
      if (type === 'click') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(1400, now + 0.06);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'hover') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(450, now);
        osc.frequency.setValueAtTime(600, now + 0.03);
        gain.gain.setValueAtTime(0.02, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === 'success') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      }
    } catch (e) {
      console.warn('Audio playback error', e);
    }
  }

  // Audio Toggle Button
  const soundToggleBtn = document.getElementById('soundToggleBtn');
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
      initAudio();
      soundEnabled = !soundEnabled;
      soundToggleBtn.classList.toggle('active', soundEnabled);
      const icon = soundToggleBtn.querySelector('i');
      if (soundEnabled) {
        if (icon) icon.className = 'fa-solid fa-volume-high';
        soundToggleBtn.setAttribute('title', 'Cyber Sound FX: Enabled');
        playCyberTone('success');
      } else {
        if (icon) icon.className = 'fa-solid fa-volume-xmark';
        soundToggleBtn.setAttribute('title', 'Cyber Sound FX: Muted');
      }
    });
  }

  // Bind interactive elements with subtle sound
  document.querySelectorAll('.btn, .nav-link, .gallery-tab-btn, .price-row-item').forEach(el => {
    el.addEventListener('mouseenter', () => playCyberTone('hover'));
    el.addEventListener('click', () => playCyberTone('click'));
  });

  /* ==========================================================================
     2. NAVIGATION & MOBILE DRAWER
     ========================================================================== */
  const header = document.querySelector('.site-header');
  const mobileToggle = document.getElementById('mobileNavToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (mobileDrawer.classList.contains('open')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }

  /* ==========================================================================
     3. WHATSAPP BOOKING LOGIC
     Pre-filled message template based on client requirement:
     "Hello Titan Gaming Hub! I want to book a gaming session.

     Gaming Setup: ...
     Gaming Type: ...
     Duration: ...
     Preferred Date: ...
     Preferred Time: ...

     Please confirm availability."
     ========================================================================== */
  function openWhatsAppBooking(details = {}) {
    const setup = details.setup || 'PlayStation 5';
    const type = details.type || 'Single Player';
    const duration = details.duration || '1 Hour';
    const date = details.date || 'Today';
    const time = details.time || 'Next Available Slot';

    const message = 
`Hello Titan Gaming Hub! I want to book a gaming session.

Gaming Setup: ${setup}
Gaming Type: ${type}
Duration: ${duration}
Preferred Date: ${date}
Preferred Time: ${time}

Please confirm availability.`;

    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  // Booking Modal Elements
  const bookingModal = document.getElementById('bookingModal');
  const modalCloseBtn = document.getElementById('bookingModalClose');
  const bookingForm = document.getElementById('bookingEnquiryForm');
  const setupSelect = document.getElementById('bookingSetup');
  const typeSelect = document.getElementById('bookingType');
  const durationSelect = document.getElementById('bookingDuration');
  const dateInput = document.getElementById('bookingDate');
  const timeInput = document.getElementById('bookingTime');

  function openBookingModal(prefill = {}) {
    if (prefill.setup && setupSelect) setupSelect.value = prefill.setup;
    if (prefill.type && typeSelect) typeSelect.value = prefill.type;
    if (prefill.duration && durationSelect) durationSelect.value = prefill.duration;
    
    // Set default date to today if empty
    if (dateInput && !dateInput.value) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.value = today;
    }

    if (bookingModal) {
      bookingModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeBookingModal() {
    if (bookingModal) {
      bookingModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeBookingModal);
  }

  if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) closeBookingModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bookingModal && bookingModal.classList.contains('active')) {
      closeBookingModal();
    }
  });

  // Handle Form Submission
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const setup = setupSelect ? setupSelect.value : 'PlayStation 5';
      const type = typeSelect ? typeSelect.value : 'Single Player';
      const duration = durationSelect ? durationSelect.value : '1 Hour';
      const date = dateInput && dateInput.value ? dateInput.value : 'Today';
      const time = timeInput && timeInput.value ? timeInput.value : 'Evening';

      openWhatsAppBooking({ setup, type, duration, date, time });
      closeBookingModal();
    });
  }

  // Global triggers with data attributes
  document.querySelectorAll('[data-book-setup]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const setup = btn.getAttribute('data-book-setup') || 'PlayStation 5';
      const type = btn.getAttribute('data-book-type') || 'Single Player';
      const duration = btn.getAttribute('data-book-duration') || '1 Hour';

      // If user clicked a direct pricing row button, trigger WhatsApp directly with prefill
      if (btn.hasAttribute('data-direct-wa')) {
        openWhatsAppBooking({ setup, type, duration, date: 'Today', time: 'Preferred Time' });
      } else {
        openBookingModal({ setup, type, duration });
      }
    });
  });

  // General "Book Now" buttons that trigger modal
  document.querySelectorAll('.open-booking-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openBookingModal();
    });
  });

  /* ==========================================================================
     4. REAL SHOP GALLERY LIGHTBOX
     ========================================================================== */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentGalleryIndex = 0;
  let activeGalleryItems = Array.from(galleryItems);

  function updateActiveGallery() {
    activeGalleryItems = Array.from(document.querySelectorAll('.gallery-item:not([style*="display: none"])'));
  }

  function showLightbox(index) {
    if (!activeGalleryItems.length) return;
    currentGalleryIndex = (index + activeGalleryItems.length) % activeGalleryItems.length;
    const item = activeGalleryItems[currentGalleryIndex];
    const img = item.querySelector('img');
    const title = item.querySelector('.gallery-item-title')?.textContent || 'Titan Gaming Hub';
    const tag = item.querySelector('.gallery-item-tag')?.textContent || '';

    if (lightboxImg && img) {
      lightboxImg.src = img.src;
      lightboxImg.alt = title;
    }
    if (lightboxCaption) {
      lightboxCaption.innerHTML = `<span style="color: var(--neon-blue); font-size: 0.85rem; display:block;">${tag}</span> ${title}`;
    }
    if (lightboxModal) {
      lightboxModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLightbox() {
    if (lightboxModal) {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      updateActiveGallery();
      const actualIndex = activeGalleryItems.indexOf(item);
      showLightbox(actualIndex !== -1 ? actualIndex : index);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      showLightbox(currentGalleryIndex - 1);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      showLightbox(currentGalleryIndex + 1);
    });
  }
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightboxModal || !lightboxModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightbox(currentGalleryIndex - 1);
    if (e.key === 'ArrowRight') showLightbox(currentGalleryIndex + 1);
  });

  // Gallery Filter Tabs
  const filterBtns = document.querySelectorAll('.gallery-tab-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const itemCat = item.getAttribute('data-category') || '';
        if (category === 'all' || itemCat.includes(category)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
      updateActiveGallery();
    });
  });

  /* ==========================================================================
     5. DYNAMIC SESSION ESTIMATOR / QUICK CALCULATOR
     ========================================================================== */
  const calcSetup = document.getElementById('calcSetup');
  const calcType = document.getElementById('calcType');
  const calcDuration = document.getElementById('calcDuration');
  const calcEstimatedCost = document.getElementById('calcEstimatedCost');
  const calcBookBtn = document.getElementById('calcBookBtn');

  // Exact Price Matrix from prompt:
  // PS4 Single: 30m = 50, 1h = 80
  // PS4 Multi: 30m = 100, 1h = 160
  // PS5 Single: 30m = 70, 1h = 100
  // PS5 Multi: 30m = 140, 1h = 180
  // Racing Wheel: 30m = 70, 1h = 100 (Single only)
  const priceMatrix = {
    'ps4': {
      'single': { '30m': 50, '1h': 80, '2h': 160 },
      'multi': { '30m': 100, '1h': 160, '2h': 320 }
    },
    'ps5': {
      'single': { '30m': 70, '1h': 100, '2h': 200 },
      'multi': { '30m': 140, '1h': 180, '2h': 360 }
    },
    'racing': {
      'single': { '30m': 70, '1h': 100, '2h': 200 },
      'multi': { '30m': 70, '1h': 100, '2h': 200 }
    }
  };

  function updateCalculator() {
    if (!calcSetup || !calcType || !calcDuration || !calcEstimatedCost) return;
    const setup = calcSetup.value;
    const type = calcType.value;
    const duration = calcDuration.value;

    // Racing Simulator is single driver
    if (setup === 'racing') {
      calcType.value = 'single';
      calcType.disabled = true;
    } else {
      calcType.disabled = false;
    }

    const cost = priceMatrix[setup]?.[type]?.[duration] || 100;
    calcEstimatedCost.textContent = `₹${cost}`;
  }

  if (calcSetup && calcType && calcDuration) {
    calcSetup.addEventListener('change', updateCalculator);
    calcType.addEventListener('change', updateCalculator);
    calcDuration.addEventListener('change', updateCalculator);
    updateCalculator();
  }

  if (calcBookBtn) {
    calcBookBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const setupMap = { 'ps5': 'PlayStation 5', 'ps4': 'PlayStation 4', 'racing': 'Racing Simulator' };
      const typeMap = { 'single': 'Single Player', 'multi': 'Multiplayer' };
      const durMap = { '30m': '30 Minutes', '1h': '1 Hour', '2h': '2 Hours' };

      const setupName = setupMap[calcSetup.value] || 'PlayStation 5';
      const typeName = typeMap[calcType.value] || 'Single Player';
      const durName = durMap[calcDuration.value] || '1 Hour';

      openWhatsAppBooking({
        setup: setupName,
        type: typeName,
        duration: durName,
        date: 'Today',
        time: 'Preferred Time'
      });
    });
  }

  // Active section scroll spy
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
});
