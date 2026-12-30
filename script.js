(function () {
  'use strict';

  /* 1. Mobile Navigation Drawer */
  var mobileToggle = document.getElementById('mobile-menu-toggle');
  var mobileDrawer = document.getElementById('mobile-nav-drawer');
  var mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function setMobileMenu(open) {
    if (!mobileToggle || !mobileDrawer) return;
    mobileDrawer.classList.toggle('hidden', !open);
    mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    var icon = mobileToggle.querySelector('.material-symbols-outlined');
    if (icon) icon.textContent = open ? 'close' : 'menu';
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', function () {
      var isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isExpanded);
    });
  }

  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      setMobileMenu(false);
    });
  });

  /* 2. Before / After Interactive Comparison Sliders (All Cards) */
  var baSliders = document.querySelectorAll('[data-ba-slider]');

  function syncAllSliderWidths() {
    baSliders.forEach(function (slider) {
      var img = slider.querySelector('[data-ba-before-img]');
      if (img) {
        img.style.width = slider.offsetWidth + 'px';
      }
    });
  }

  window.addEventListener('resize', syncAllSliderWidths);
  syncAllSliderWidths();

  baSliders.forEach(function (slider) {
    var rangeInput = slider.querySelector('[data-ba-range]');
    var beforeLayer = slider.querySelector('[data-ba-before-layer]');
    var divider = slider.querySelector('[data-ba-divider]');
    if (rangeInput && beforeLayer && divider) {
      rangeInput.addEventListener('input', function () {
        var val = rangeInput.value + '%';
        beforeLayer.style.width = val;
        divider.style.left = val;
      });
    }
  });

  /* 2b. Services Horizontal Slider */
  var servicesTrack = document.getElementById('services-slider');
  var servicesPrev = document.getElementById('services-prev');
  var servicesNext = document.getElementById('services-next');
  var servicesDots = document.getElementById('services-dots');
  var serviceSlides = document.querySelectorAll('.service-slide');

  function getSlideStep() {
    if (!servicesTrack || !serviceSlides.length) return 360;
    var slideWidth = serviceSlides[0].offsetWidth;
    var gap = 32;
    return slideWidth + gap;
  }

  function renderServiceDots() {
    if (!servicesDots || !servicesTrack || !serviceSlides.length) return;
    var maxScroll = Math.max(1, servicesTrack.scrollWidth - servicesTrack.clientWidth);
    var activeRatio = servicesTrack.scrollLeft / maxScroll;
    var totalDots = 4;
    var activeDot = Math.min(totalDots - 1, Math.round(activeRatio * (totalDots - 1)));
    servicesDots.innerHTML = '';
    for (var i = 0; i < totalDots; i++) {
      (function (dotIndex) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Scroll services to position ' + (dotIndex + 1));
        dot.className = 'w-2 h-2 rounded-full transition-colors duration-state-change ' +
          (dotIndex === activeDot ? 'bg-deep-burgundy' : 'bg-muted-blush hover:bg-dusty-rose');
        dot.addEventListener('click', function () {
          var target = (dotIndex / (totalDots - 1)) * maxScroll;
          servicesTrack.scrollTo({ left: target, behavior: 'smooth' });
        });
        servicesDots.appendChild(dot);
      })(i);
    }
  }

  if (servicesPrev && servicesTrack) {
    servicesPrev.addEventListener('click', function () {
      servicesTrack.scrollBy({ left: -getSlideStep(), behavior: 'smooth' });
    });
  }

  if (servicesNext && servicesTrack) {
    servicesNext.addEventListener('click', function () {
      servicesTrack.scrollBy({ left: getSlideStep(), behavior: 'smooth' });
    });
  }

  if (servicesTrack) {
    servicesTrack.addEventListener('scroll', renderServiceDots, { passive: true });
    window.addEventListener('resize', renderServiceDots);
    renderServiceDots();
  }

  /* 3. Testimonial Carousel */
  var testimonials = [
    {
      quote: 'Every visit feels like stepping out of the rush and into a calm, sunlit room where someone genuinely listens. My hair has never looked healthier.',
      author: 'Claire M. · Sample Preview',
      service: 'Hair Styling & Color'
    },
    {
      quote: 'The attention to detail is unmatched—from the warm tea when you arrive to a sheer manicure that still looks effortless two weeks later.',
      author: 'Elena R. · Sample Preview',
      service: 'Nail Care & Artistry'
    },
    {
      quote: 'I left my facial feeling completely restored. Nothing felt rushed or clinical, just thoughtful care tailored to my skin.',
      author: 'Hannah W. · Sample Preview',
      service: 'Skincare & Facials'
    }
  ];

  var idx = 0;
  var quoteEl = document.getElementById('testimonial-quote');
  var authorEl = document.getElementById('testimonial-author');
  var serviceEl = document.getElementById('testimonial-service');
  var prevBtn = document.getElementById('testimonial-prev');
  var nextBtn = document.getElementById('testimonial-next');
  var dotsContainer = document.getElementById('testimonial-dots');

  function renderDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    testimonials.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'View testimonial ' + (i + 1));
      dot.className = 'w-2 h-2 rounded-full transition-colors duration-state-change ' +
        (i === idx ? 'bg-deep-burgundy' : 'bg-muted-blush hover:bg-dusty-rose');
      dot.addEventListener('click', function () {
        idx = i;
        renderTestimonial();
      });
      dotsContainer.appendChild(dot);
    });
  }

  function renderTestimonial() {
    var item = testimonials[idx];
    if (quoteEl) quoteEl.textContent = item.quote;
    if (authorEl) authorEl.textContent = item.author;
    if (serviceEl) serviceEl.textContent = item.service;
    renderDots();
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      idx = (idx - 1 + testimonials.length) % testimonials.length;
      renderTestimonial();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      idx = (idx + 1) % testimonials.length;
      renderTestimonial();
    });
  }

  renderDots();

  /* 4. Appointment Booking Modal */
  var bookingModal = document.getElementById('booking-modal');
  var bookingClose = document.getElementById('booking-modal-close');
  var bookingDoneBtn = document.getElementById('booking-done-btn');
  var bookingForm = document.getElementById('booking-form');
  var bookingServiceSelect = document.getElementById('booking-service');
  var bookingFormView = document.getElementById('booking-form-view');
  var bookingSuccessView = document.getElementById('booking-success-view');
  var bookingSuccessCopy = document.getElementById('booking-success-copy');
  var bookingTriggers = document.querySelectorAll('[data-open-booking]');

  function openBookingModal(serviceName) {
    if (!bookingModal) return;
    setMobileMenu(false);
    if (bookingFormView) bookingFormView.classList.remove('hidden');
    if (bookingSuccessView) bookingSuccessView.classList.add('hidden');
    if (bookingServiceSelect && serviceName) {
      bookingServiceSelect.value = serviceName;
    }
    bookingModal.classList.remove('hidden');
    bookingModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeBookingModal() {
    if (!bookingModal) return;
    bookingModal.classList.add('hidden');
    bookingModal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  bookingTriggers.forEach(function (btn) {
    btn.addEventListener('click', function () {
      openBookingModal(btn.getAttribute('data-booking-service'));
    });
  });

  if (bookingClose) bookingClose.addEventListener('click', closeBookingModal);
  if (bookingDoneBtn) bookingDoneBtn.addEventListener('click', closeBookingModal);

  if (bookingModal) {
    bookingModal.addEventListener('click', function (e) {
      if (e.target === bookingModal) closeBookingModal();
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var guestName = (document.getElementById('booking-name') || {}).value || 'Guest';
      var chosenService = bookingServiceSelect ? bookingServiceSelect.value : 'your appointment';
      if (bookingSuccessCopy) {
        bookingSuccessCopy.textContent = 'Thank you, ' + guestName + '. Your request for ' + chosenService + ' has been noted for our studio concierge.';
      }
      if (bookingFormView) bookingFormView.classList.add('hidden');
      if (bookingSuccessView) {
        bookingSuccessView.classList.remove('hidden');
        bookingSuccessView.classList.add('flex');
      }
      bookingForm.reset();
    });
  }

  /* 5. Editorial Gallery Lightbox */
  var galleryItems = [
    { src: 'images/image_9.png', alt: 'Sunlit MAISON SELU salon interior with arched mirrors and cream chairs', caption: 'The Studio — Calm, sunlit styling suites designed for unhurried care.' },
    { src: 'images/image_3.png', alt: 'Minimalist nude manicure detail', caption: 'Nail Artistry — Sheer, refined finishes tailored to natural nails.' },
    { src: 'images/image_10.png', alt: 'Curated amber glass skincare bottles on travertine', caption: 'Skincare Rituals — Thoughtfully selected botanical formulations.' },
    { src: 'images/image_11.png', alt: 'Stylist finishing soft waves in natural daylight', caption: 'Hair Styling — Soft movement and effortless finishing touches.' },
    { src: 'images/image_4.png', alt: 'Relaxing facial treatment moment', caption: 'Facial Care — A quiet moment to pause and restore radiance.' }
  ];

  var lightbox = document.getElementById('gallery-lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxClose = document.getElementById('lightbox-close');
  var lightboxPrev = document.getElementById('lightbox-prev');
  var lightboxNext = document.getElementById('lightbox-next');
  var lightboxTriggers = document.querySelectorAll('[data-open-lightbox]');
  var galleryIdx = 0;

  function renderLightbox() {
    var item = galleryItems[galleryIdx];
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
    }
    if (lightboxCaption) lightboxCaption.textContent = item.caption;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    galleryIdx = index;
    renderLightbox();
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    document.body.style.overflow = '';
  }

  lightboxTriggers.forEach(function (el) {
    el.addEventListener('click', function () {
      var parsed = parseInt(el.getAttribute('data-open-lightbox'), 10);
      openLightbox(isNaN(parsed) ? 0 : parsed);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', function () {
      galleryIdx = (galleryIdx - 1 + galleryItems.length) % galleryItems.length;
      renderLightbox();
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', function () {
      galleryIdx = (galleryIdx + 1) % galleryItems.length;
      renderLightbox();
    });
  }
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  /* 6. Newsletter Form Feedback */
  var newsletterForm = document.getElementById('newsletter-form');
  var newsletterFeedback = document.getElementById('newsletter-feedback');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (newsletterFeedback) {
        newsletterFeedback.textContent = 'Thank you—seasonal care notes and studio updates are on their way.';
        newsletterFeedback.classList.remove('hidden');
      }
      newsletterForm.reset();
    });
  }

  /* 7. Global Escape Key Handler */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeBookingModal();
      closeLightbox();
      setMobileMenu(false);
    }
  });
})();
