(function () {
  'use strict';

  var SERVICE_CATALOG = {
    hair: {
      eyebrow: '01 · Hair',
      shortLabel: 'Hair',
      title: 'Hair Styling & Color',
      description: 'Discover personalized cuts, dimensional balayage, luminous glosses, and effortless styling tailored to your natural texture and everyday routine.',
      heroImage: 'images/image_2.png',
      gridHeading: 'Hairstyles, Color & Treatments',
      items: [
        {
          title: 'Dimensional Balayage',
          subtitle: 'Hand-Painted Warmth',
          image: 'images/image_2.png',
          description: 'Sun-lit, low-maintenance ribbons blended seamlessly from root to end for soft, natural grow-out.'
        },
        {
          title: 'Luminous Espresso Gloss',
          subtitle: 'Color & Mirror Shine',
          image: 'images/image_5.png',
          description: 'Rich, reflective brunette toning paired with a demi-permanent gloss for silky movement and depth.'
        },
        {
          title: 'Soft Editorial Waves',
          subtitle: 'Cut & Movement',
          image: 'images/image_11.png',
          description: 'Face-framing layers finished with a round-brush blowout and airy, touchable waves.'
        },
        {
          title: 'Signature Layered Haircut',
          subtitle: 'Tailored Shape',
          image: 'images/image_1.png',
          description: 'Precision dry and wet shaping designed around your bone structure and natural fall.'
        },
        {
          title: 'Bridal & Event Updo',
          subtitle: 'Special Occasion',
          image: 'images/image_12.png',
          description: 'Modern, romantic chignons and half-up silhouettes crafted for effortless hold.'
        },
        {
          title: 'Restorative Hair Ritual',
          subtitle: 'Strength & Hydration',
          image: 'images/image_9.png',
          description: 'Deep bond-building and botanical moisture treatment to restore softness and elasticity.'
        }
      ]
    },
    nails: {
      eyebrow: '02 · Nails',
      shortLabel: 'Nails',
      title: 'Nail Care & Artistry',
      description: 'From sheer, polished classics to sculpted builder gel and delicate nail artistry, enjoy an unhurried manicure and pedicure experience.',
      heroImage: 'images/image_3.png',
      gridHeading: 'Manicures, Gel & Nail Artistry',
      items: [
        {
          title: 'Sheer Nude French',
          subtitle: 'Timeless Classic',
          image: 'images/image_3.png',
          description: 'Translucent blush base with a whisper-thin ivory tip for clean, elongated elegance.'
        },
        {
          title: 'Builder Gel Overlay',
          subtitle: 'Strength & Structure',
          image: 'images/image_7.png',
          description: 'Lightweight strengthening gel over your natural nail for chip-free wear and a smooth apex.'
        },
        {
          title: 'Minimalist Nail Art',
          subtitle: 'Bespoke Detail',
          image: 'images/image_3.png',
          description: 'Micro-pearls, fine champagne linework, or soft negative-space accents tailored to your hands.'
        },
        {
          title: 'Botanical Spa Pedicure',
          subtitle: 'Restorative Care',
          image: 'images/image_10.png',
          description: 'Warm mineral soak, gentle exfoliation, cuticle care, and a relaxing lower-leg massage.'
        },
        {
          title: 'Soft Gel Extensions',
          subtitle: 'Natural Length',
          image: 'images/image_7.png',
          description: 'Custom-shaped almond, oval, or squoval extensions that feel featherlight and natural.'
        },
        {
          title: 'Cuticle & Nail Rehab',
          subtitle: 'Nourishing Treatment',
          image: 'images/image_9.png',
          description: 'Warm oil infusion, buffing, and strengthening serum for bare-nail radiance.'
        }
      ]
    },
    skincare: {
      eyebrow: '03 · Skincare',
      shortLabel: 'Skincare',
      title: 'Skincare & Facials',
      description: 'Take a quiet moment to recharge with personalized facials focused on barrier comfort, deep hydration, and healthy, glowing skin.',
      heroImage: 'images/image_4.png',
      gridHeading: 'Facials & Skin Treatments',
      items: [
        {
          title: 'Hydrating Cloud Facial',
          subtitle: 'Deep Moisture',
          image: 'images/image_4.png',
          description: 'Multi-weight hyaluronic layering and soothing massage to replenish thirsty, stressed skin.'
        },
        {
          title: 'Brightening & Radiance Facial',
          subtitle: 'Luminous Tone',
          image: 'images/image_8.png',
          description: 'Gentle enzymatic exfoliation and vitamin-rich serums for visibly refreshed, even-toned skin.'
        },
        {
          title: 'Deep Pore & Calm Cleanse',
          subtitle: 'Balanced Clarity',
          image: 'images/image_10.png',
          description: 'Steam-assisted purification and calming botanicals to decongest without stripping.'
        },
        {
          title: 'Sculpting Gua Sha Ritual',
          subtitle: 'Lift & Release',
          image: 'images/image_4.png',
          description: 'Lymphatic facial massage and warm stone contour work to ease jaw tension and boost glow.'
        },
        {
          title: 'Rejuvenating Barrier Facial',
          subtitle: 'Comfort & Repair',
          image: 'images/image_8.png',
          description: 'Ceramide-rich recovery care ideal for sensitive, dry, or post-travel complexions.'
        },
        {
          title: 'Express Glow Treatment',
          subtitle: '30-Minute Refresh',
          image: 'images/image_12.png',
          description: 'A focused cleanse, mist, and hydrating mask designed to fit seamlessly into your week.'
        }
      ]
    },
    blowouts: {
      eyebrow: '04 · Styling',
      shortLabel: 'Blowouts',
      title: 'Signature Blowouts & Events',
      description: 'Effortless volume, soft movement, and polished event styling crafted to hold beautifully from morning meetings to evening celebrations.',
      heroImage: 'images/image_11.png',
      gridHeading: 'Blowouts, Waves & Event Looks',
      items: [
        {
          title: 'The Maison Signature Blowout',
          subtitle: 'Bouncy & Smooth',
          image: 'images/image_11.png',
          description: 'Double cleanse, relaxing scalp massage, and round-brush volume with lasting shine.'
        },
        {
          title: 'Soft Hollywood Waves',
          subtitle: 'Brushed-Out Glamour',
          image: 'images/image_2.png',
          description: 'Seamless, sculpted waves pinned to cool for enduring movement and softness.'
        },
        {
          title: 'Sleek Silk Press',
          subtitle: 'Glass-Hair Finish',
          image: 'images/image_5.png',
          description: 'Humidity-shielded thermal smoothing for weightless, mirror-like sleekness.'
        },
        {
          title: 'Modern Bridal Chignon',
          subtitle: 'Bridal & Gala',
          image: 'images/image_1.png',
          description: 'Softly textured low bun with delicate face-framing tendrils.'
        },
        {
          title: 'Half-Up Editorial Twist',
          subtitle: 'Effortless Romance',
          image: 'images/image_12.png',
          description: 'Volume at the crown paired with loose, flowing lengths.'
        },
        {
          title: 'Dry Style Refresh',
          subtitle: 'Between Washes',
          image: 'images/image_9.png',
          description: 'Quick root lift, curl reshaping, and shine mist before dinner or an event.'
        }
      ]
    },
    rituals: {
      eyebrow: '05 · Rituals',
      shortLabel: 'Rituals',
      title: 'Scalp & Hand Spa Rituals',
      description: 'Unhurried botanical rituals designed to soothe tension, deeply nourish hair and skin, and restore quiet calm.',
      heroImage: 'images/image_10.png',
      gridHeading: 'Restorative Spa Rituals',
      items: [
        {
          title: 'Botanical Scalp Detox',
          subtitle: 'Purify & Soothe',
          image: 'images/image_10.png',
          description: 'Micro-mist exfoliation and rosemary oil massage to refresh the scalp and roots.'
        },
        {
          title: 'Warm Steam Hydration',
          subtitle: 'Deep Hair Mask',
          image: 'images/image_11.png',
          description: 'Nutrient-dense conditioning sealed in with gentle steam for cloud-soft strands.'
        },
        {
          title: 'Warm Paraffin Hand Ritual',
          subtitle: 'Silky Skin',
          image: 'images/image_3.png',
          description: 'Rich shea balm and warm paraffin wrap to deeply soften hands and cuticles.'
        },
        {
          title: 'Aromatherapy Neck & Shoulder',
          subtitle: 'Tension Release',
          image: 'images/image_9.png',
          description: 'Calming warm towel compress and essential-oil massage before your service.'
        },
        {
          title: 'Bond & Shine Repair',
          subtitle: 'Color Protection',
          image: 'images/image_5.png',
          description: 'Targeted molecular repair to fortify color-treated or heat-styled hair.'
        },
        {
          title: 'Quiet Lounge Tea & Reset',
          subtitle: 'Unhurried Pause',
          image: 'images/image_12.png',
          description: 'Herbal tea service and calming eye mask add-on during any studio visit.'
        }
      ]
    },
    'brows-lashes': {
      eyebrow: '06 · Framing',
      shortLabel: 'Brows & Lashes',
      title: 'Brows & Lash Framing',
      description: 'Subtle, natural-looking definition that opens the eyes and simplifies your everyday beauty routine.',
      heroImage: 'images/image_1.png',
      gridHeading: 'Brow & Lash Services',
      items: [
        {
          title: 'Bespoke Brow Shaping',
          subtitle: 'Map & Sculpt',
          image: 'images/image_1.png',
          description: 'Gentle shaping and trimming balanced to your natural arch and facial proportions.'
        },
        {
          title: 'Soft Brow Lamination',
          subtitle: 'Feathered Fullness',
          image: 'images/image_8.png',
          description: 'Nourishing smoothing treatment that sets brows into a lifted, effortless shape.'
        },
        {
          title: 'Keratin Lash Lift & Tint',
          subtitle: 'Natural Curl',
          image: 'images/image_4.png',
          description: 'Lifts and darkens your natural lashes for weeks of mascara-free definition.'
        },
        {
          title: 'Custom Brow Tinting',
          subtitle: 'Soft Depth',
          image: 'images/image_2.png',
          description: 'Tailored vegetable-based tint to subtly enhance sparse areas without harshness.'
        },
        {
          title: 'Lash Conditioning Ritual',
          subtitle: 'Strength & Gloss',
          image: 'images/image_10.png',
          description: 'Peptide and botanical serum treatment to keep lashes supple and healthy.'
        },
        {
          title: 'Complete Eye Framing',
          subtitle: 'Brow + Lash Duo',
          image: 'images/image_12.png',
          description: 'Combined brow shaping, tint, and lash lift in one seamless appointment.'
        }
      ]
    }
  };

  function getCategoryFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var cat = params.get('category') || 'hair';
    return SERVICE_CATALOG[cat] ? cat : 'hair';
  }

  var activeCategory = getCategoryFromUrl();
  var tabsContainer = document.getElementById('service-tabs');
  var eyebrowEl = document.getElementById('service-eyebrow');
  var titleEl = document.getElementById('service-title');
  var descEl = document.getElementById('service-description');
  var heroImgEl = document.getElementById('service-hero-img');
  var gridHeadingEl = document.getElementById('service-grid-heading');
  var looksGridEl = document.getElementById('service-looks-grid');
  var heroBookBtn = document.getElementById('service-hero-book');
  var bottomBookBtn = document.getElementById('service-bottom-book');
  var headerBookBtn = document.getElementById('header-book-btn');

  function renderCategory(catKey) {
    activeCategory = catKey;
    var data = SERVICE_CATALOG[catKey];
    if (!data) return;

    document.title = 'MAISON SELU — ' + data.title;
    if (eyebrowEl) eyebrowEl.textContent = data.eyebrow;
    if (titleEl) titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.description;
    if (heroImgEl) {
      heroImgEl.src = data.heroImage;
      heroImgEl.alt = data.title;
    }
    if (gridHeadingEl) gridHeadingEl.textContent = data.gridHeading;
    if (heroBookBtn) heroBookBtn.setAttribute('data-booking-service', data.title);
    if (bottomBookBtn) bottomBookBtn.setAttribute('data-booking-service', data.title);
    if (headerBookBtn) headerBookBtn.setAttribute('data-booking-service', data.title);

    if (tabsContainer) {
      tabsContainer.innerHTML = '';
      Object.keys(SERVICE_CATALOG).forEach(function (key) {
        var cat = SERVICE_CATALOG[key];
        var btn = document.createElement('a');
        btn.href = 'service.html?category=' + key;
        btn.textContent = cat.shortLabel;
        btn.className = 'px-3 py-1.5 rounded-sm font-label text-label-sm uppercase transition-colors border ' +
          (key === catKey
            ? 'bg-deep-burgundy text-pure-white border-deep-burgundy'
            : 'bg-pure-white text-espresso-brown border-hairline hover:border-espresso-brown');
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          window.history.replaceState({}, '', 'service.html?category=' + key);
          renderCategory(key);
        });
        tabsContainer.appendChild(btn);
      });
    }

    if (looksGridEl) {
      looksGridEl.innerHTML = '';
      data.items.forEach(function (item) {
        var card = document.createElement('article');
        card.className = 'bg-pure-white border border-hairline rounded-md overflow-hidden flex flex-col h-full group';
        card.innerHTML =
          '<div class="aspect-[4/3] bg-soft-cream overflow-hidden">' +
            '<img src="' + item.image + '" alt="' + item.title + '" class="w-full h-full object-cover transition-transform duration-image-hover group-hover:scale-105">' +
          '</div>' +
          '<div class="p-gutter-lg flex flex-col flex-1 gap-gutter-sm">' +
            '<span class="font-label text-label-sm uppercase text-espresso-muted">' + item.subtitle + '</span>' +
            '<h3 class="font-headline text-headline-sm text-espresso-brown">' + item.title + '</h3>' +
            '<p class="font-body text-body-sm text-espresso-muted flex-1">' + item.description + '</p>' +
            '<div class="pt-gutter-sm mt-auto">' +
              '<button type="button" data-open-booking data-booking-service="' + data.title + ' — ' + item.title + '" class="w-full inline-flex items-center justify-center px-gutter-lg py-gutter-sm bg-deep-burgundy text-pure-white rounded-sm uppercase tracking-widest hover:bg-burgundy-hover transition-colors duration-state-change">' +
                '<span class="font-label text-label-sm">Book Your Appointment</span>' +
              '</button>' +
            '</div>' +
          '</div>';
        looksGridEl.appendChild(card);
      });
      bindBookingTriggers();
    }
  }

  /* Mobile Menu */
  var mobileToggle = document.getElementById('mobile-menu-toggle');
  var mobileDrawer = document.getElementById('mobile-nav-drawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', function () {
      var isOpen = !mobileDrawer.classList.contains('hidden');
      mobileDrawer.classList.toggle('hidden', isOpen);
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
    });
  }

  /* Booking Modal */
  var bookingModal = document.getElementById('booking-modal');
  var bookingClose = document.getElementById('booking-modal-close');
  var bookingDoneBtn = document.getElementById('booking-done-btn');
  var bookingForm = document.getElementById('booking-form');
  var bookingServiceInput = document.getElementById('booking-service');
  var bookingFormView = document.getElementById('booking-form-view');
  var bookingSuccessView = document.getElementById('booking-success-view');
  var bookingSuccessCopy = document.getElementById('booking-success-copy');

  function openBookingModal(serviceName) {
    if (!bookingModal) return;
    if (bookingFormView) bookingFormView.classList.remove('hidden');
    if (bookingSuccessView) bookingSuccessView.classList.add('hidden');
    if (bookingServiceInput && serviceName) bookingServiceInput.value = serviceName;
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

  function bindBookingTriggers() {
    document.querySelectorAll('[data-open-booking]').forEach(function (btn) {
      btn.onclick = function () {
        openBookingModal(btn.getAttribute('data-booking-service'));
      };
    });
  }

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
      var chosen = bookingServiceInput ? bookingServiceInput.value : 'your appointment';
      if (bookingSuccessCopy) {
        bookingSuccessCopy.textContent = 'Thank you, ' + guestName + '. Your request for ' + chosen + ' has been noted for our studio concierge.';
      }
      if (bookingFormView) bookingFormView.classList.add('hidden');
      if (bookingSuccessView) {
        bookingSuccessView.classList.remove('hidden');
        bookingSuccessView.classList.add('flex');
      }
      bookingForm.reset();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeBookingModal();
  });

  renderCategory(activeCategory);
  bindBookingTriggers();
})();
