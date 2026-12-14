/**
 * VELORA Luxury Automotive Editorial JavaScript
 * Complete Vanilla JS implementation for all interactions,
 * filtering, modals, sliders, maps, animations, and form validation.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================================
     FLEET DATA MODEL
     ========================================================================== */

  const FLEET_DATA = [
    {
      id: 'mercedes-s-class',
      brand: 'Mercedes-Benz',
      model: 'S-Class',
      category: 'luxury',
      tagline: 'Flagship Luxury Sedan',
      price: 180,
      image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80',
      description: 'The undisputed gold standard of automotive luxury. Engineered for effortless silence, sovereign comfort, executive rear legroom, and effortless twin-turbo power delivery with 4MATIC all-wheel drive.',
      specs: {
        seats: '5 Seats',
        transmission: '9G-Tronic Auto',
        fuel: 'Mild Hybrid',
        power: '435 HP',
        acceleration: '4.9s (0-100)',
        topSpeed: '250 km/h',
        engine: '3.0L Inline-6 Turbo',
        luggage: '3 Large Bags'
      }
    },
    {
      id: 'bmw-7-series',
      brand: 'BMW',
      model: '7 Series',
      category: 'executive',
      tagline: 'Modern Executive Saloon',
      price: 195,
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80',
      description: 'Bold commanding exterior, progressive interior architecture with BMW Interaction Bar, and supreme dynamic poise. Crafted for executive leadership and uncompromised continental grand touring.',
      specs: {
        seats: '5 Seats',
        transmission: '8-Speed Steptronic',
        fuel: 'Petrol / MHEV',
        power: '380 HP',
        acceleration: '5.2s (0-100)',
        topSpeed: '250 km/h',
        engine: '3.0L TwinPower Turbo',
        luggage: '3 Large Bags'
      }
    },
    {
      id: 'porsche-911-carrera',
      brand: 'Porsche',
      model: '911 Carrera',
      category: 'sport',
      tagline: 'Timeless Sports Icon',
      price: 290,
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
      description: 'The pinnacle of sports car purity. Razor-sharp steering rack, rear-engine poise, and an unmistakable flat-six acoustic note. The quintessential choice for Alpine roads and European coastal drives.',
      specs: {
        seats: '2+2 Seats',
        transmission: '8-Speed PDK',
        fuel: 'Premium Petrol',
        power: '385 HP',
        acceleration: '4.0s (0-100)',
        topSpeed: '293 km/h',
        engine: '3.0L Twin-Turbo Boxer',
        luggage: '2 Weekend Bags'
      }
    },
    {
      id: 'range-rover-sport',
      brand: 'Range Rover',
      model: 'Sport',
      category: 'suv',
      tagline: 'Peerless Luxury SUV',
      price: 220,
      image: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1200&q=80',
      description: 'Uncompromising all-weather capability meets sanctuary-like serenity. Dynamic air suspension, commanding driving position, generous luggage space, and peerless all-terrain elegance.',
      specs: {
        seats: '5 Seats',
        transmission: '8-Speed AWD',
        fuel: 'Mild Hybrid',
        power: '400 HP',
        acceleration: '5.7s (0-100)',
        topSpeed: '242 km/h',
        engine: '3.0L Turbocharged i6',
        luggage: '4 Large Bags'
      }
    },
    {
      id: 'mercedes-amg-gt',
      brand: 'Mercedes-AMG',
      model: 'GT Coupe',
      category: 'sport',
      tagline: 'Handcrafted Super Sport',
      price: 340,
      image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80',
      description: 'Pure motorsport DNA forged in Affalterbach. Handcrafted twin-turbo V8 powerplant, active aerodynamics, and visceral throttle response delivering uncompromising European circuit thrills.',
      specs: {
        seats: '2 Seats',
        transmission: 'AMG SPEEDSHIFT 7-Speed',
        fuel: 'Premium Petrol',
        power: '585 HP',
        acceleration: '3.2s (0-100)',
        topSpeed: '318 km/h',
        engine: '4.0L V8 Biturbo',
        luggage: '2 Bags'
      }
    },
    {
      id: 'bmw-m5-competition',
      brand: 'BMW',
      model: 'M5 Competition',
      category: 'executive',
      tagline: 'High-Performance Executive',
      price: 260,
      image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80',
      description: 'Executive boardroom styling concealing genuine supercar velocity. Features M xDrive with customizable 2WD rear drift mode and a bespoke Bowers & Wilkins high-fidelity sound stage.',
      specs: {
        seats: '5 Seats',
        transmission: '8-Speed M Steptronic',
        fuel: 'Premium Petrol',
        power: '625 HP',
        acceleration: '3.3s (0-100)',
        topSpeed: '305 km/h',
        engine: '4.4L V8 M TwinPower',
        luggage: '3 Large Bags'
      }
    }
  ];

  /* ==========================================================================
     LOCATION DATA
     ========================================================================== */

  const LOCATIONS_DATA = {
    kyiv: {
      name: 'Kyiv Central Dispatch',
      country: 'Ukraine',
      address: 'Boryspil VIP Terminal • Mandarin Plaza Concierge Hub',
      carsAvailable: '18 Available',
      time: '15 min delivery'
    },
    lviv: {
      name: 'Lviv Station Hub',
      country: 'Ukraine',
      address: 'Danylo Halytskyi Airport • Grand Hotel Lviv Concierge',
      carsAvailable: '12 Available',
      time: '20 min delivery'
    },
    chernivtsi: {
      name: 'Chernivtsi Regional Desk',
      country: 'Ukraine',
      address: 'VIP Transfer Center • Romanian Border Transit Terminal',
      carsAvailable: '8 Available',
      time: '30 min delivery'
    },
    warsaw: {
      name: 'Warsaw EU Station',
      country: 'Poland',
      address: 'Chopin Airport VIP Terminal • Raffles Europejski Warsaw',
      carsAvailable: '16 Available',
      time: '15 min delivery'
    },
    prague: {
      name: 'Prague Central Hub',
      country: 'Czech Republic',
      address: 'Václav Havel VIP Lounge • Four Seasons Prague Portico',
      carsAvailable: '14 Available',
      time: '20 min delivery'
    },
    vienna: {
      name: 'Vienna Diplomatic Hub',
      country: 'Austria',
      address: 'Vienna International VIP • Park Hyatt Vienna Private Desk',
      carsAvailable: '15 Available',
      time: '15 min delivery'
    }
  };

  /* ==========================================================================
     DOM ELEMENTS
     ========================================================================== */

  const siteHeader = document.getElementById('siteHeader');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileCloseBtn = document.getElementById('mobileCloseBtn');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const backToTopBtn = document.getElementById('backToTopBtn');

  // Modals
  const vehicleModal = document.getElementById('vehicleModal');
  const closeVehicleModalBtn = document.getElementById('closeVehicleModalBtn');
  const modalRequestVehicleBtn = document.getElementById('modalRequestVehicleBtn');
  const availabilityModal = document.getElementById('availabilityModal');
  const closeAvailModalBtn = document.getElementById('closeAvailModalBtn');
  const availDoneBtn = document.getElementById('availDoneBtn');
  const reservationModal = document.getElementById('reservationModal');
  const closeReserveModalBtn = document.getElementById('closeReserveModalBtn');
  const closeSuccessReceiptBtn = document.getElementById('closeSuccessReceiptBtn');

  // Triggers for Reservation Modal
  const bookCarHeaderBtn = document.getElementById('bookCarHeaderBtn');
  const contactHeaderBtn = document.getElementById('contactHeaderBtn');
  const heroRequestBtn = document.getElementById('heroRequestBtn');
  const mobileBookBtn = document.getElementById('mobileBookBtn');
  const bespokeRequestBtn = document.getElementById('bespokeRequestBtn');
  const ctaConciergeBtn = document.getElementById('ctaConciergeBtn');

  // Forms
  const quickBookingForm = document.getElementById('quickBookingForm');
  const fullReservationForm = document.getElementById('fullReservationForm');
  const reservationFormView = document.getElementById('reservationFormView');
  const reservationSuccessView = document.getElementById('reservationSuccessView');

  // Fleet & Filtering
  const fleetGrid = document.getElementById('fleetGrid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  // Date inputs
  const quickPickupDate = document.getElementById('quickPickupDate');
  const quickReturnDate = document.getElementById('quickReturnDate');
  const resStartDate = document.getElementById('resStartDate');
  const resEndDate = document.getElementById('resEndDate');

  /* ==========================================================================
     INITIALIZE DEFAULT DATES
     ========================================================================== */

  function setupDefaultDates() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const returnDefault = new Date(today);
    returnDefault.setDate(returnDefault.getDate() + 4);

    const formatDate = (d) => d.toISOString().split('T')[0];

    const todayStr = formatDate(today);
    const tomorrowStr = formatDate(tomorrow);
    const returnStr = formatDate(returnDefault);

    if (quickPickupDate && quickReturnDate) {
      quickPickupDate.min = todayStr;
      quickPickupDate.value = tomorrowStr;
      quickReturnDate.min = tomorrowStr;
      quickReturnDate.value = returnStr;

      quickPickupDate.addEventListener('change', () => {
        quickReturnDate.min = quickPickupDate.value;
        if (quickReturnDate.value < quickPickupDate.value) {
          quickReturnDate.value = quickPickupDate.value;
        }
      });
    }

    if (resStartDate && resEndDate) {
      resStartDate.min = todayStr;
      resStartDate.value = tomorrowStr;
      resEndDate.min = tomorrowStr;
      resEndDate.value = returnStr;

      resStartDate.addEventListener('change', () => {
        resEndDate.min = resStartDate.value;
        if (resEndDate.value < resStartDate.value) {
          resEndDate.value = resStartDate.value;
        }
      });
    }
  }

  setupDefaultDates();

  /* ==========================================================================
     STICKY HEADER & SCROLL BEHAVIOR
     ========================================================================== */

  function handleScroll() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    // Header styling
    if (scrollY > 40) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }

    // Back to top button visibility
    if (scrollY > 450) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ==========================================================================
     MOBILE NAVIGATION
     ========================================================================== */

  function openMobileNav() {
    mobileNav.classList.add('open');
    mobileNav.setAttribute('aria-hidden', 'false');
    mobileMenuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('modal-open');
  }

  function closeMobileNav() {
    mobileNav.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', 'true');
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('modal-open');
  }

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('open');
      if (isOpen) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener('click', closeMobileNav);
  }

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileNav();
    });
  });

  if (mobileBookBtn) {
    mobileBookBtn.addEventListener('click', () => {
      closeMobileNav();
      openModal(reservationModal);
    });
  }

  /* ==========================================================================
     FLEET RENDERING & FILTERING
     ========================================================================== */

  function renderFleetCards(category = 'all') {
    if (!fleetGrid) return;

    fleetGrid.innerHTML = '';

    const filtered = category === 'all'
      ? FLEET_DATA
      : FLEET_DATA.filter(car => car.category === category);

    filtered.forEach(car => {
      const card = document.createElement('div');
      card.className = 'car-card';
      card.setAttribute('data-category', car.category);
      card.setAttribute('data-id', car.id);

      card.innerHTML = `
        <div class="car-media-container">
          <img src="${car.image}" alt="${car.brand} ${car.model} European Luxury Rental" class="car-img" loading="lazy">
          <span class="car-category-pill">${car.category.toUpperCase()}</span>
        </div>
        <div class="car-body">
          <h3 class="car-brand-model">${car.brand} ${car.model}</h3>
          <p class="car-tagline">${car.tagline}</p>
          
          <div class="car-specs-row">
            <div class="spec-item">
              <span class="spec-icon">&#9672;</span>
              <span>${car.specs.seats}</span>
            </div>
            <div class="spec-item">
              <span class="spec-icon">&#9881;</span>
              <span>${car.specs.transmission}</span>
            </div>
            <div class="spec-item">
              <span class="spec-icon">&#9889;</span>
              <span>${car.specs.fuel}</span>
            </div>
          </div>

          <div class="car-footer">
            <div class="car-price-block">
              <span class="price-prefix">From</span>
              <span class="price-value">€${car.price} <span class="price-unit">/ day</span></span>
            </div>
            <button type="button" class="btn btn-outline btn-view-details" data-car-id="${car.id}">
              View Details
            </button>
          </div>
        </div>
      `;

      fleetGrid.appendChild(card);
    });

    // Attach click events to "View Details" buttons
    document.querySelectorAll('.btn-view-details').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const carId = e.currentTarget.getAttribute('data-car-id');
        openVehicleDetailsModal(carId);
      });
    });
  }

  // Initial render
  renderFleetCards('all');

  // Filter tab clicks
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const targetCategory = btn.getAttribute('data-category');
      
      // Smooth animation transition
      fleetGrid.style.opacity = '0';
      fleetGrid.style.transform = 'translateY(10px)';
      fleetGrid.style.transition = 'opacity 0.2s ease, transform 0.2s ease';

      setTimeout(() => {
        renderFleetCards(targetCategory);
        fleetGrid.style.opacity = '1';
        fleetGrid.style.transform = 'translateY(0)';
      }, 200);
    });
  });

  /* ==========================================================================
     VEHICLE DETAILS MODAL
     ========================================================================== */

  let currentSelectedCar = null;

  function openVehicleDetailsModal(carId) {
    const car = FLEET_DATA.find(c => c.id === carId);
    if (!car) return;

    currentSelectedCar = car;

    const modalImg = document.getElementById('modalVehicleImg');
    const modalCategory = document.getElementById('modalVehicleCategory');
    const modalSubtitle = document.getElementById('modalVehicleSubtitle');
    const modalTitle = document.getElementById('modalVehicleTitle');
    const modalPrice = document.getElementById('modalVehiclePrice');
    const modalDesc = document.getElementById('modalVehicleDesc');
    const specsGrid = document.getElementById('modalVehicleSpecsGrid');

    modalImg.src = car.image;
    modalImg.alt = `${car.brand} ${car.model} Luxury Spec`;
    modalCategory.textContent = car.category.toUpperCase();
    modalSubtitle.textContent = car.tagline;
    modalTitle.textContent = `${car.brand} ${car.model}`;
    modalPrice.textContent = `€${car.price}`;
    modalDesc.textContent = car.description;

    // Populate specs grid
    specsGrid.innerHTML = `
      <div class="modal-spec-row">
        <span class="spec-key">Engine</span>
        <span class="spec-val">${car.specs.engine}</span>
      </div>
      <div class="modal-spec-row">
        <span class="spec-key">Power</span>
        <span class="spec-val">${car.specs.power}</span>
      </div>
      <div class="modal-spec-row">
        <span class="spec-key">0–100 km/h</span>
        <span class="spec-val">${car.specs.acceleration}</span>
      </div>
      <div class="modal-spec-row">
        <span class="spec-key">Top Speed</span>
        <span class="spec-val">${car.specs.topSpeed}</span>
      </div>
      <div class="modal-spec-row">
        <span class="spec-key">Transmission</span>
        <span class="spec-val">${car.specs.transmission}</span>
      </div>
      <div class="modal-spec-row">
        <span class="spec-key">Capacity</span>
        <span class="spec-val">${car.specs.seats}</span>
      </div>
      <div class="modal-spec-row">
        <span class="spec-key">Luggage</span>
        <span class="spec-val">${car.specs.luggage}</span>
      </div>
      <div class="modal-spec-row">
        <span class="spec-key">Fuel Type</span>
        <span class="spec-val">${car.specs.fuel}</span>
      </div>
    `;

    openModal(vehicleModal);
  }

  if (modalRequestVehicleBtn) {
    modalRequestVehicleBtn.addEventListener('click', () => {
      closeModal(vehicleModal);

      // Preselect vehicle in reservation modal dropdown
      if (currentSelectedCar) {
        const resVehicleSelect = document.getElementById('resVehicle');
        if (resVehicleSelect) {
          const matchingOption = Array.from(resVehicleSelect.options).find(opt => 
            opt.value.includes(currentSelectedCar.model) || opt.value.includes(currentSelectedCar.brand)
          );
          if (matchingOption) {
            resVehicleSelect.value = matchingOption.value;
          }
        }
      }

      setTimeout(() => {
        openReservationModal();
      }, 250);
    });
  }

  /* ==========================================================================
     MODAL CONTROLLERS (GENERIC)
     ========================================================================== */

  function openModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-overlay.open').forEach(modal => {
      closeModal(modal);
    });
    closeMobileNav();
  }

  // Close buttons inside modals
  if (closeVehicleModalBtn) closeVehicleModalBtn.addEventListener('click', () => closeModal(vehicleModal));
  if (closeAvailModalBtn) closeAvailModalBtn.addEventListener('click', () => closeModal(availabilityModal));
  if (availDoneBtn) availDoneBtn.addEventListener('click', () => closeModal(availabilityModal));
  if (closeReserveModalBtn) closeReserveModalBtn.addEventListener('click', () => closeModal(reservationModal));
  if (closeSuccessReceiptBtn) closeSuccessReceiptBtn.addEventListener('click', () => closeModal(reservationModal));

  // Close on backdrop click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay);
      }
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });

  /* ==========================================================================
     QUICK BOOKING BAR SUBMISSION
     ========================================================================== */

  if (quickBookingForm) {
    quickBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const pickupCity = document.getElementById('quickPickup').value;
      const dropoffCity = document.getElementById('quickDropoff').value;
      const pDate = document.getElementById('quickPickupDate').value;
      const rDate = document.getElementById('quickReturnDate').value;
      const vType = document.getElementById('quickVehicleType').value;

      if (!pickupCity || !dropoffCity || !pDate || !rDate) {
        alert('Please complete all rental criteria fields.');
        return;
      }

      // Populate Availability Summary Modal
      const summaryContainer = document.getElementById('availSummaryContent');
      summaryContainer.innerHTML = `
        <div class="summary-row">
          <span class="summary-label">Route:</span>
          <span class="summary-value">${pickupCity} &rarr; ${dropoffCity}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Pick-up:</span>
          <span class="summary-value">${pDate}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Return:</span>
          <span class="summary-value">${rDate}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Vehicle Class:</span>
          <span class="summary-value">${vType}</span>
        </div>
      `;

      openModal(availabilityModal);
    });
  }

  /* ==========================================================================
     RESERVATION MODAL & FORM SUBMISSION
     ========================================================================== */

  function openReservationModal(defaultCity = null) {
    // Reset view to form
    reservationFormView.classList.remove('hidden');
    reservationSuccessView.classList.add('hidden');

    if (defaultCity) {
      const pickupSelect = document.getElementById('resPickupCity');
      if (pickupSelect) {
        const match = Array.from(pickupSelect.options).find(opt => 
          opt.value.toLowerCase().includes(defaultCity.toLowerCase())
        );
        if (match) pickupSelect.value = match.value;
      }
    }

    openModal(reservationModal);
  }

  // Reservation Triggers
  if (bookCarHeaderBtn) bookCarHeaderBtn.addEventListener('click', () => openReservationModal());
  if (heroRequestBtn) heroRequestBtn.addEventListener('click', () => openReservationModal());
  if (bespokeRequestBtn) bespokeRequestBtn.addEventListener('click', () => openReservationModal());
  if (ctaConciergeBtn) ctaConciergeBtn.addEventListener('click', () => openReservationModal());
  
  // Smooth scroll to contact / footer
  if (contactHeaderBtn) {
    contactHeaderBtn.addEventListener('click', () => {
      const footer = document.getElementById('contact');
      if (footer) {
        footer.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Form Validation & Fake Submission
  if (fullReservationForm) {
    fullReservationForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      const nameInput = document.getElementById('resName');
      const phoneInput = document.getElementById('resPhone');
      const emailInput = document.getElementById('resEmail');
      const startDateInput = document.getElementById('resStartDate');
      const endDateInput = document.getElementById('resEndDate');
      const vehicleInput = document.getElementById('resVehicle');
      const pickupCityInput = document.getElementById('resPickupCity');
      const dropoffCityInput = document.getElementById('resDropoffCity');

      // Validate Name
      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        nameInput.closest('.form-group').classList.add('has-error');
        isValid = false;
      } else {
        nameInput.closest('.form-group').classList.remove('has-error');
      }

      // Validate Phone
      const phoneRegex = /^[+0-9\s()-]{7,20}$/;
      if (!phoneRegex.test(phoneInput.value.trim())) {
        phoneInput.closest('.form-group').classList.add('has-error');
        isValid = false;
      } else {
        phoneInput.closest('.form-group').classList.remove('has-error');
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        emailInput.closest('.form-group').classList.add('has-error');
        isValid = false;
      } else {
        emailInput.closest('.form-group').classList.remove('has-error');
      }

      // Validate Dates
      if (!startDateInput.value) {
        startDateInput.closest('.form-group').classList.add('has-error');
        isValid = false;
      } else {
        startDateInput.closest('.form-group').classList.remove('has-error');
      }

      if (!endDateInput.value || endDateInput.value < startDateInput.value) {
        endDateInput.closest('.form-group').classList.add('has-error');
        isValid = false;
      } else {
        endDateInput.closest('.form-group').classList.remove('has-error');
      }

      if (!isValid) return;

      // Simulated Booking Code
      const refCode = '#VEL-' + Math.floor(1000 + Math.random() * 9000);
      document.getElementById('receiptRefNumber').textContent = refCode;

      // Populate Receipt Details
      const receiptBody = document.getElementById('receiptDetailsBody');
      receiptBody.innerHTML = `
        <div class="summary-row">
          <span class="summary-label">Client Name:</span>
          <span class="summary-value">${nameInput.value.trim()}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Vehicle Selected:</span>
          <span class="summary-value">${vehicleInput.value}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Route:</span>
          <span class="summary-value">${pickupCityInput.value} &rarr; ${dropoffCityInput.value}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Rental Duration:</span>
          <span class="summary-value">${startDateInput.value} to ${endDateInput.value}</span>
        </div>
        <div class="summary-row">
          <span class="summary-label">Contact Channel:</span>
          <span class="summary-value">${phoneInput.value.trim()} (${emailInput.value.trim()})</span>
        </div>
      `;

      // Transition to confirmation view
      reservationFormView.classList.add('hidden');
      reservationSuccessView.classList.remove('hidden');

      // Reset form fields
      fullReservationForm.reset();
      setupDefaultDates();
    });
  }

  /* ==========================================================================
     ANIMATED STAT COUNTERS (IntersectionObserver)
     ========================================================================== */

  const statNumbers = document.querySelectorAll('.stat-number');
  let animatedStats = false;

  function animateCounters() {
    statNumbers.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-target'));
      const isDecimal = counter.getAttribute('data-decimals') === '1';
      const duration = 1800; // ms
      const startTime = performance.now();

      function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing out quadratic
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentVal = target * easeOut;

        counter.textContent = isDecimal ? currentVal.toFixed(1) : Math.floor(currentVal);

        if (progress < 1) {
          requestAnimationFrame(updateNumber);
        } else {
          counter.textContent = isDecimal ? target.toFixed(1) : target;
        }
      }

      requestAnimationFrame(updateNumber);
    });
  }

  const statsSection = document.getElementById('stats');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animatedStats) {
          animatedStats = true;
          animateCounters();
        }
      });
    }, { threshold: 0.3 });

    statsObserver.observe(statsSection);
  }

  /* ==========================================================================
     INTERACTIVE LOCATIONS & VECTOR MAP
     ========================================================================== */

  const cityCards = document.querySelectorAll('.city-card');
  const cityPins = document.querySelectorAll('.map-pin-group');
  const activeMapCityLabel = document.getElementById('activeMapCityLabel');
  const infoCityTitle = document.getElementById('infoCityTitle');
  const infoCityStatus = document.getElementById('infoCityStatus');
  const infoCityAddress = document.getElementById('infoCityAddress');
  const mapBookCityBtn = document.getElementById('mapBookCityBtn');

  let currentCityKey = 'kyiv';

  function activateCity(cityKey) {
    if (!LOCATIONS_DATA[cityKey]) return;

    currentCityKey = cityKey;
    const data = LOCATIONS_DATA[cityKey];

    // Update active city cards
    cityCards.forEach(card => {
      const isActive = card.getAttribute('data-city') === cityKey;
      card.classList.toggle('active', isActive);
      card.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // Update active pins on SVG
    cityPins.forEach(pin => {
      const isPinActive = pin.getAttribute('data-city-pin') === cityKey;
      pin.classList.toggle('active', isPinActive);
    });

    // Update info panel
    if (activeMapCityLabel) activeMapCityLabel.textContent = `Viewing: ${cityKey.toUpperCase()} Hub`;
    if (infoCityTitle) infoCityTitle.textContent = data.name;
    if (infoCityStatus) infoCityStatus.textContent = data.carsAvailable;
    if (infoCityAddress) infoCityAddress.textContent = data.address;
    if (mapBookCityBtn) mapBookCityBtn.textContent = `Rent in ${cityKey.charAt(0).toUpperCase() + cityKey.slice(1)}`;
  }

  cityCards.forEach(card => {
    card.addEventListener('click', () => {
      const city = card.getAttribute('data-city');
      activateCity(city);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const city = card.getAttribute('data-city');
        activateCity(city);
      }
    });
  });

  cityPins.forEach(pin => {
    pin.addEventListener('click', () => {
      const city = pin.getAttribute('data-city-pin');
      activateCity(city);
    });
  });

  if (mapBookCityBtn) {
    mapBookCityBtn.addEventListener('click', () => {
      openReservationModal(currentCityKey);
    });
  }

  /* ==========================================================================
     TESTIMONIAL SLIDER
     ========================================================================== */

  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const sliderDotsContainer = document.getElementById('sliderDots');
  const prevTestimonialBtn = document.getElementById('prevTestimonialBtn');
  const nextTestimonialBtn = document.getElementById('nextTestimonialBtn');

  let currentSlideIndex = 0;
  let sliderInterval = null;

  function initSlider() {
    if (!testimonialSlides.length) return;

    // Create dots
    sliderDotsContainer.innerHTML = '';
    testimonialSlides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
      dot.setAttribute('type', 'button');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Go to testimonial slide ${idx + 1}`);
      dot.addEventListener('click', () => goToSlide(idx));
      sliderDotsContainer.appendChild(dot);
    });

    startAutoPlay();
  }

  function goToSlide(index) {
    testimonialSlides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === index);
    });

    const dots = sliderDotsContainer.querySelectorAll('.slider-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === index);
      dot.setAttribute('aria-selected', idx === index ? 'true' : 'false');
    });

    currentSlideIndex = index;
  }

  function nextSlide() {
    const nextIdx = (currentSlideIndex + 1) % testimonialSlides.length;
    goToSlide(nextIdx);
  }

  function prevSlide() {
    const prevIdx = (currentSlideIndex - 1 + testimonialSlides.length) % testimonialSlides.length;
    goToSlide(prevIdx);
  }

  function startAutoPlay() {
    stopAutoPlay();
    sliderInterval = setInterval(nextSlide, 6500);
  }

  function stopAutoPlay() {
    if (sliderInterval) clearInterval(sliderInterval);
  }

  if (nextTestimonialBtn) {
    nextTestimonialBtn.addEventListener('click', () => {
      nextSlide();
      startAutoPlay();
    });
  }

  if (prevTestimonialBtn) {
    prevTestimonialBtn.addEventListener('click', () => {
      prevSlide();
      startAutoPlay();
    });
  }

  // Pause on slider hover
  const sliderContainer = document.querySelector('.testimonial-slider-container');
  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', stopAutoPlay);
    sliderContainer.addEventListener('mouseleave', startAutoPlay);
  }

  initSlider();

  /* ==========================================================================
     FAQ ACCORDION
     ========================================================================== */

  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // Close all other items
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          const otherTrigger = otherItem.querySelector('.faq-trigger');
          const otherPanel = otherItem.querySelector('.faq-panel');
          otherTrigger.setAttribute('aria-expanded', 'false');
          otherPanel.style.maxHeight = null;
        }
      });

      // Toggle current item
      if (isOpen) {
        item.classList.remove('active');
        trigger.setAttribute('aria-expanded', 'false');
        panel.style.maxHeight = null;
      } else {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* ==========================================================================
     SCROLL REVEAL (IntersectionObserver)
     ========================================================================== */

  const revealElements = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('revealed'));
  }

});
