/* ==========================================================================
   VOLTERRA — ELECTRIC MOBILITY & RIDER PERFORMANCE
   Public Website JavaScript (assets/js/main.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. Theme & RTL Initializer (Persistence via localStorage)
  // --------------------------------------------------------------------------
  const initThemeAndRTL = () => {
    const savedTheme = localStorage.getItem('volterra_theme') || 'dark';
    const savedDir = localStorage.getItem('volterra_dir') || 'ltr';

    document.documentElement.setAttribute('data-theme', savedTheme);
    document.documentElement.setAttribute('dir', savedDir);

    updateToggleButtons(savedTheme, savedDir);
  };

  const updateToggleButtons = (theme, dir) => {
    document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
      const labelSpan = btn.querySelector('.theme-label');
      if (labelSpan) {
        labelSpan.textContent = theme === 'dark' ? 'Light' : 'Dark';
      } else if (btn.classList.contains('btn-icon')) {
        btn.textContent = theme === 'dark' ? '☀️' : '🌙';
      } else {
        btn.textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
      }
    });
    document.querySelectorAll('.rtl-toggle-btn').forEach(btn => {
      const labelSpan = btn.querySelector('.rtl-label');
      if (labelSpan) {
        labelSpan.textContent = dir === 'rtl' ? 'LTR' : 'RTL';
      } else if (btn.classList.contains('btn-icon')) {
        btn.textContent = dir === 'rtl' ? 'LTR' : 'RTL';
      } else {
        btn.textContent = dir === 'rtl' ? 'LTR' : 'RTL';
      }
    });
  };

  window.toggleTheme = () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('volterra_theme', newTheme);
    updateToggleButtons(newTheme, document.documentElement.getAttribute('dir'));
    showToast(`Theme switched to ${newTheme.toUpperCase()} mode`);
  };

  window.toggleRTL = () => {
    const currentDir = document.documentElement.getAttribute('dir');
    const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
    document.documentElement.setAttribute('dir', newDir);
    localStorage.setItem('volterra_dir', newDir);
    updateToggleButtons(document.documentElement.getAttribute('data-theme'), newDir);
    showToast(`Direction set to ${newDir.toUpperCase()}`);
  };

  initThemeAndRTL();

  // --------------------------------------------------------------------------
  // 2. Mobile Menu Drawer
  // --------------------------------------------------------------------------
  const mobileDrawer = document.getElementById('mobileDrawer');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener('click', () => {
      mobileDrawer.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    const closeDrawer = () => {
      mobileDrawer.classList.remove('active');
      document.body.style.overflow = '';
    };

    if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);

    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) closeDrawer();
    });

    document.querySelectorAll('.drawer-link').forEach(link => {
      link.addEventListener('click', closeDrawer);
    });
  }

  // ESC Key Support for Modals & Mobile Drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (mobileDrawer && mobileDrawer.classList.contains('active')) {
        mobileDrawer.classList.remove('active');
        document.body.style.overflow = '';
      }
      closeAllModals();
    }
  });

  // --------------------------------------------------------------------------
  // 3. Category Explorer (Home Section 3)
  // --------------------------------------------------------------------------
  const categoryBtns = document.querySelectorAll('.category-tab-btn');
  const categoryPanels = document.querySelectorAll('.category-panel');

  if (categoryBtns.length > 0) {
    categoryBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-category');
        categoryBtns.forEach(b => b.classList.remove('active'));
        categoryPanels.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        const targetPanel = document.getElementById(`cat-panel-${cat}`);
        if (targetPanel) targetPanel.classList.add('active');
      });
    });
  }

  // --------------------------------------------------------------------------
  // Services Interactive Selector Switcher
  // --------------------------------------------------------------------------
  const serviceSelectItems = document.querySelectorAll('.service-select-item');
  const serviceDetailTitle = document.getElementById('serviceDetailTitle');
  const serviceDetailDesc = document.getElementById('serviceDetailDesc');
  const serviceDetailImage = document.getElementById('serviceDetailImage');
  const serviceDuration = document.getElementById('serviceDuration');
  const serviceOutcome = document.getElementById('serviceOutcome');
  const serviceHighlights = document.getElementById('serviceHighlights');
  const serviceBookBtn = document.getElementById('serviceBookBtn');

  const serviceDetailsMap = {
    fitting: {
      title: "Precision Bike Fitting",
      desc: "Full biomechanical assessment adjusting saddle height, fore/aft, reach, handlebar drop, and cleat positioning for peak power and comfort.",
      img: "assets/images/motion-analysis-step.png",
      duration: "90 Minutes",
      outcome: "Rider PDF History",
      highlights: ["Laser Motion Tracking", "Hamstring Flex Angle", "Saddle Pressure Map", "Pedal Axis Alignment"],
      btnText: "BOOK BIKE FITTING"
    },
    gait: {
      title: "Gait & Cleat Pressure Analysis",
      desc: "Dynamic foot pressure mapping and cleat wedging to eliminate hot spots, knee wobble, and foot arch fatigue during high-cadence efforts.",
      img: "assets/images/fitting-lab.webp",
      duration: "60 Minutes",
      outcome: "Pressure Map Chart",
      highlights: ["Foot Arch Support", "Cleat Angle Rotation", "Knee Trajectory Track", "Plantar Wedge Alignment"],
      btnText: "BOOK GAIT ANALYSIS"
    },
    performance: {
      title: "Rider Performance Testing",
      desc: "Ergometer power profiling, VO2 max estimation, cadence torque analysis, and aerobic threshold mapping in our performance lab.",
      img: "assets/images/ergometer-power-lab.png",
      duration: "75 Minutes",
      outcome: "Watt & Cadence Matrix",
      highlights: ["FTP Power Curve", "VO2 Max Estimation", "Pedal Stroke Smoothness", "Heart Rate Zones"],
      btnText: "BOOK PERFORMANCE TEST"
    },
    position: {
      title: "Aerodynamic Position Assessment",
      desc: "Screening rider flexibility and torso inclination to balance aerodynamic drag reduction with sustained muscular power.",
      img: "assets/images/fitting-lab-studio.png",
      duration: "60 Minutes",
      outcome: "Aero Profile Score",
      highlights: ["Torso Angle Screen", "Cda Drag Reduction", "Neck/Shoulder Relief", "Endurance Geometry"],
      btnText: "BOOK POSITION ASSESSMENT"
    },
    followup: {
      title: "Post-Mileage Follow-Up Adjustment",
      desc: "30-day post-fit checkup evaluating real-world mileage data, fine-tuning cockpit millimeters, and confirming zero joint pain.",
      img: "assets/images/bike-fitting.webp",
      duration: "45 Minutes",
      outcome: "Final Calibration Log",
      highlights: ["30-Day Checkup", "Millimeter Fine-Tuning", "Real-World Review", "Component Lock-In"],
      btnText: "BOOK FOLLOW-UP SESSION"
    }
  };

  if (serviceSelectItems.length > 0) {
    serviceSelectItems.forEach(item => {
      item.addEventListener('click', () => {
        const serviceKey = item.getAttribute('data-service');
        serviceSelectItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        const data = serviceDetailsMap[serviceKey];
        if (data) {
          if (serviceDetailTitle) serviceDetailTitle.textContent = data.title;
          if (serviceDetailDesc) serviceDetailDesc.textContent = data.desc;
          if (serviceDetailImage) {
            serviceDetailImage.src = data.img;
            serviceDetailImage.alt = data.title;
          }
          if (serviceDuration) serviceDuration.textContent = data.duration;
          if (serviceOutcome) serviceOutcome.textContent = data.outcome;
          if (serviceBookBtn) {
            serviceBookBtn.setAttribute('onclick', `openAppointmentModal('${data.title}')`);
            serviceBookBtn.innerHTML = `<span>${data.btnText}</span> <span>→</span>`;
          }
          if (serviceHighlights) {
            serviceHighlights.innerHTML = data.highlights
              .map(h => `<span class="highlight-pill">✓ ${h}</span>`)
              .join('');
          }
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // Pricing FAQ Accordion Toggle Logic
  // --------------------------------------------------------------------------
  const faqQuestions = document.querySelectorAll('.faq-question');
  if (faqQuestions.length > 0) {
    faqQuestions.forEach(question => {
      question.addEventListener('click', () => {
        const item = question.parentElement;
        const isActive = item.classList.contains('active');

        // Close all faq items for clean single accordion toggle
        document.querySelectorAll('.faq-item').forEach(i => {
          i.classList.remove('active');
          const btn = i.querySelector('.faq-question');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });

        // Toggle current item if it wasn't already active
        if (!isActive) {
          item.classList.add('active');
          question.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 4. Performance Bar Scroll Animations
  // --------------------------------------------------------------------------
  const perfBars = document.querySelectorAll('.perf-bar-fill');
  if (perfBars.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const targetWidth = fill.getAttribute('data-width');
          fill.style.width = targetWidth;
        }
      });
    }, { threshold: 0.2 });

    perfBars.forEach(bar => observer.observe(bar));
  }

  // --------------------------------------------------------------------------
  // 5. Product Filtering (Products Page)
  // --------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-bar .filter-btn');
  const productCards = document.querySelectorAll('.product-card-item');

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        productCards.forEach(card => {
          const category = card.getAttribute('data-category') || '';
          const categoriesList = category.split(' ');
          if (filter === 'all' || categoriesList.includes(filter)) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // --------------------------------------------------------------------------
  // 6. Riding Type Selector (Products Section 4)
  // --------------------------------------------------------------------------
  const riderTypeSelects = document.querySelectorAll('.rider-type-btn');
  const riderTypeContent = document.getElementById('riderTypeContent');

  const riderTypeData = {
    city: {
      title: "City Commuter Setup",
      desc: "Optimized for daily urban mobility, stop-and-go traffic, integrated lights, fenders, and comfortable upright posture.",
      specs: ["Recommended E-Bike: Volterra City X", "Motor: 250W Silent Hub Drive", "Est. Range: Up to 70 km", "Position Goal: Upright & Visible"]
    },
    weekend: {
      title: "Weekend & Trail Rider Setup",
      desc: "Versatile geometry designed for paved bike paths, rolling hills, and mixed terrain comfort.",
      specs: ["Recommended E-Bike: Volterra Trail E", "Motor: 500W High Torque Mid-Drive", "Est. Range: Up to 95 km", "Position Goal: Balanced Control"]
    },
    longdistance: {
      title: "Long-Distance Endurance Setup",
      desc: "Aerodynamic position paired with high-capacity battery power to minimize fatigue over 100+ km rides.",
      specs: ["Recommended E-Bike: Volterra Sport X", "Motor: 250W Ultra-Smooth Mid-Drive", "Est. Range: Up to 130 km", "Position Goal: Efficient Power Output"]
    },
    performance: {
      title: "Performance & Speed Setup",
      desc: "Aggressive drop-bar posture, stiffness optimization, and precision pedaling biomechanics.",
      specs: ["Recommended E-Bike: Volterra R1", "Motor: 350W Race-Tuned Drive", "Est. Range: Up to 110 km", "Position Goal: Max Watt Efficiency"]
    },
    cargo: {
      title: "Utility & Cargo Setup",
      desc: "Heavy load stability, low center of gravity, dual kickstand alignment, and reinforced saddle support.",
      specs: ["Recommended E-Bike: Volterra Cargo S", "Motor: 750W Heavy-Duty Mid-Drive", "Est. Range: Up to 85 km", "Position Goal: Load Balance & Comfort"]
    }
  };

  if (riderTypeSelects.length > 0 && riderTypeContent) {
    riderTypeSelects.forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.getAttribute('data-type');
        riderTypeSelects.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const data = riderTypeData[type];
        if (data) {
          riderTypeContent.innerHTML = `
            <div class="matchmaker-card">
              <div class="matchmaker-info">
                <span class="matchmaker-badge">RECOMMENDED PROFILE</span>
                <h3 class="matchmaker-title">${data.title}</h3>
                <p class="matchmaker-desc">${data.desc}</p>

                <div class="matchmaker-specs-grid">
                  ${data.specs.map(s => `
                    <div class="matchmaker-spec-item">
                      <span class="matchmaker-spec-lbl">${s.split(':')[0]}</span>
                      <span class="matchmaker-spec-val">${s.split(':')[1]}</span>
                    </div>
                  `).join('')}
                </div>

                <button class="btn btn-primary btn-matchmaker-action" onclick="openAppointmentModal('General Fitting', '${data.title}')">
                  <span>BOOK A FITTING FOR THIS RIDE</span>
                  <span>→</span>
                </button>
              </div>

              <div class="matchmaker-visual">
                <img src="assets/images/recommended-fit-match.png" alt="Fit Matchmaker Recommendation" class="img-fluid matchmaker-img">
                <div class="matchmaker-overlay">
                  <span class="pulse-dot"></span>
                  <span>BIOMECHANICALLY MATCHED</span>
                </div>
              </div>
            </div>
          `;
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 7. Service Selector (Services Page)
  // --------------------------------------------------------------------------
  const serviceItems = document.querySelectorAll('.service-select-item');
  const serviceImage = document.getElementById('serviceDetailImage');
  const serviceTitle = document.getElementById('serviceDetailTitle');
  const serviceDesc = document.getElementById('serviceDetailDesc');

  const serviceData = {
    fitting: {
      title: "Precision Bike Fitting",
      desc: "Full biomechanical assessment adjusting saddle height, fore/aft, reach, handlebar drop, and cleat positioning for peak power and comfort.",
      img: "assets/images/motion-analysis-step.png",
      duration: "90 Minutes",
      outcome: "Rider PDF History"
    },
    gait: {
      title: "Gait & Footprint Analysis",
      desc: "High-resolution pressure mapping and motion capture analyzing leg extension, foot arch support, and cleat rotation forces.",
      img: "assets/images/bike-fitting.webp",
      duration: "60 Minutes",
      outcome: "Cleat Alignment Data"
    },
    performance: {
      title: "Rider Performance Testing",
      desc: "Ergometer power profiling, VO2 max estimation, cadence torque analysis, and aerobic threshold mapping in our performance lab.",
      img: "assets/images/bike-fitting.webp",
      duration: "75 Minutes",
      outcome: "Watt & Cadence Matrix"
    },
    position: {
      title: "Position Assessment",
      desc: "Aerodynamic drag evaluation and spinal flexibility screening for sport, commuter, and endurance riding postures.",
      img: "assets/images/motion-analysis-step.png",
      duration: "45 Minutes",
      outcome: "Postural Geometry PDF"
    },
    followup: {
      title: "Follow-Up Adjustments",
      desc: "30-day post-fit evaluation fine-tuning components after initial road mileage and rider feedback.",
      img: "assets/images/bike-fitting.webp",
      duration: "30 Minutes",
      outcome: "Final Calibration Seal"
    }
  };

  if (serviceItems.length > 0) {
    serviceItems.forEach(item => {
      item.addEventListener('click', () => {
        const key = item.getAttribute('data-service');
        serviceItems.forEach(s => s.classList.remove('active'));
        item.classList.add('active');

        const data = serviceData[key];
        if (data) {
          if (serviceImage) serviceImage.src = data.img;
          if (serviceTitle) serviceTitle.textContent = data.title;
          if (serviceDesc) serviceDesc.textContent = data.desc;
          const durEl = document.getElementById('serviceDuration');
          const outEl = document.getElementById('serviceOutcome');
          if (durEl) durEl.textContent = data.duration;
          if (outEl) outEl.textContent = data.outcome;
          const bookBtn = document.getElementById('serviceBookBtn');
          if (bookBtn) {
            bookBtn.onclick = () => openAppointmentModal(data.title);
          }
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 8. FAQ Accordion
  // --------------------------------------------------------------------------
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        faqItems.forEach(i => {
          i.classList.remove('active');
          const content = i.querySelector('.faq-content');
          if (content) content.style.maxHeight = null;
        });

        if (!isOpen) {
          item.classList.add('active');
          const content = item.querySelector('.faq-content');
          if (content) content.style.maxHeight = content.scrollHeight + 'px';
        }
      });
    }
  });

  // --------------------------------------------------------------------------
  // 9. Modals Logic (Appointment Modal & Product Details Modal)
  // --------------------------------------------------------------------------
  const appointmentModal = document.getElementById('appointmentModal');
  const productModal = document.getElementById('productModal');

  window.openAppointmentModal = (serviceName = '', note = '') => {
    closeAllModals();
    if (appointmentModal) {
      appointmentModal.classList.add('active');
      document.body.style.overflow = 'hidden';

      const serviceSelect = document.getElementById('modalServiceSelect');
      if (serviceSelect && serviceName) serviceSelect.value = serviceName;

      const noteField = document.getElementById('modalNotes');
      if (noteField && note) noteField.value = `Interest in: ${note}`;
    }
  };

  window.openProductDetailsModal = (title, category, motor, range, weight, desc, triggerEl) => {
    closeAllModals();
    if (productModal) {
      document.getElementById('productModalTitle').textContent = title;
      document.getElementById('productModalCategory').textContent = category;
      document.getElementById('productModalMotor').textContent = motor;
      document.getElementById('productModalRange').textContent = range;
      document.getElementById('productModalWeight').textContent = weight;
      document.getElementById('productModalDesc').textContent = desc;

      let imgSrc = '';
      if (typeof triggerEl === 'string') {
        imgSrc = triggerEl;
      } else if (triggerEl && triggerEl.closest) {
        const cardImg = triggerEl.closest('.category-panel, .product-card-item, .product-card')?.querySelector('img');
        if (cardImg) imgSrc = cardImg.getAttribute('src') || cardImg.src;
      }
      if (imgSrc) {
        const imgEl = document.getElementById('productModalImage');
        if (imgEl) imgEl.src = imgSrc;
      }

      const ctaBtn = document.getElementById('productModalBookBtn');
      if (ctaBtn) {
        ctaBtn.onclick = () => openAppointmentModal('E-Bike Fitting', title);
      }

      productModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  window.closeAllModals = () => {
    document.querySelectorAll('.modal-backdrop').forEach(modal => {
      modal.classList.remove('active');
    });
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.modal-backdrop').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAllModals();
    });
  });

  // --------------------------------------------------------------------------
  // 10. Form Validation & Toast Notification System
  // --------------------------------------------------------------------------
  const appointmentForm = document.getElementById('appointmentForm');
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const name = document.getElementById('apptName');
      const email = document.getElementById('apptEmail');
      const service = document.getElementById('modalServiceSelect');
      const date = document.getElementById('apptDate');
      const time = document.getElementById('apptTime');

      [name, email, service, date, time].forEach(field => {
        if (!field || !field.value.trim()) {
          isValid = false;
          if (field) field.parentElement.classList.add('has-error');
        } else {
          if (field) field.parentElement.classList.remove('has-error');
        }
      });

      if (isValid) {
        closeAllModals();
        showToast('Appointment request prepared successfully! Check your inbox for confirmation.');
        appointmentForm.reset();
      } else {
        showToast('Please complete all required fields.', 'error');
      }
    });
  }

  // Contact Page Online Inquiry Form Handler
  const contactPageForm = document.getElementById('contactPageForm');
  if (contactPageForm) {
    contactPageForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const name = document.getElementById('contactName');
      const email = document.getElementById('contactEmail');
      const topic = document.getElementById('contactTopic');
      const message = document.getElementById('contactMessage');

      [name, email, topic, message].forEach(field => {
        if (!field || !field.value.trim()) {
          isValid = false;
          if (field) field.parentElement.classList.add('has-error');
        } else {
          if (field) field.parentElement.classList.remove('has-error');
        }
      });

      if (isValid) {
        showToast('Thank you! Your message has been sent to Volterra Mobility HQ.');
        contactPageForm.reset();
      } else {
        showToast('Please complete all required fields.', 'error');
      }
    });
  }

  // --------------------------------------------------------------------------
  // 11. Authentication Handlers (login.html & register.html)
  // --------------------------------------------------------------------------
  document.querySelectorAll('.password-field-wrapper').forEach(wrapper => {
    const btn = wrapper.querySelector('.password-toggle-btn');
    const input = wrapper.querySelector('input');
    if (btn && input) {
      btn.addEventListener('click', () => {
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';

        const openEye = btn.querySelector('.eye-open');
        const closedEye = btn.querySelector('.eye-closed');
        if (openEye && closedEye) {
          openEye.style.display = isPassword ? 'none' : 'block';
          closedEye.style.display = isPassword ? 'block' : 'none';
        }
      });
    }
  });

  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      const passwordInput = document.getElementById('loginPassword');
      const password = passwordInput ? passwordInput.value.trim() : '';
      const errorNotice = document.getElementById('loginErrorNotice');

      if (email && password) {
        showToast('Welcome back! Redirecting to Rider Portal...');
        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 1000);
      } else {
        if (errorNotice) {
          errorNotice.style.display = 'block';
          errorNotice.textContent = 'Please check your email and password.';
        }
        showToast('Please enter your email and password.', 'error');
      }
    });
  }

  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pass = document.getElementById('regPassword').value;
      const confirmPass = document.getElementById('regConfirmPassword').value;

      if (pass !== confirmPass) {
        showToast('Passwords do not match. Please re-enter.', 'error');
        return;
      }

      showToast('Account created successfully! Redirecting to Rider Portal...');
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1000);
    });
  }

  window.handleSocialAuth = (provider) => {
    showToast(`Authenticating with ${provider}... Redirecting...`);
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1000);
  };

  // --------------------------------------------------------------------------
  // 12. Home 2 Interactive Handlers
  // --------------------------------------------------------------------------
  
  // Model Showcase Switcher (Home 2 Section 1)
  const modelBtns = document.querySelectorAll('.model-tab-btn');
  const modelSpecSpeed = document.getElementById('modelSpecSpeed');
  const modelSpecTorque = document.getElementById('modelSpecTorque');
  const modelSpecRange = document.getElementById('modelSpecRange');
  const modelSpecWeight = document.getElementById('modelSpecWeight');
  const modelTitleEl = document.getElementById('hero2ModelTitle');

  const modelData = {
    hyper: {
      title: "APEX HYPER-COMMUTER",
      speed: "45 km/h",
      torque: "85 Nm",
      range: "120 km",
      weight: "18.5 kg"
    },
    stealth: {
      title: "URBAN STEALTH GT",
      speed: "35 km/h",
      torque: "65 Nm",
      range: "95 km",
      weight: "15.2 kg"
    },
    racer: {
      title: "RACE PRO ENDURANCE",
      speed: "55 km/h",
      torque: "95 Nm",
      range: "140 km",
      weight: "14.8 kg"
    }
  };

  if (modelBtns.length > 0) {
    modelBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-model');
        modelBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const data = modelData[key];
        if (data) {
          if (modelTitleEl) modelTitleEl.textContent = data.title;
          if (modelSpecSpeed) modelSpecSpeed.textContent = data.speed;
          if (modelSpecTorque) modelSpecTorque.textContent = data.torque;
          if (modelSpecRange) modelSpecRange.textContent = data.range;
          if (modelSpecWeight) modelSpecWeight.textContent = data.weight;
        }
      });
    });
  }

  // Hotspot Explorer Pins (Home 2 Section 2)
  const hotspotPins = document.querySelectorAll('.hotspot-pin');
  const hotspotCards = document.querySelectorAll('.hotspot-info-card');

  if (hotspotPins.length > 0) {
    hotspotPins.forEach(pin => {
      pin.addEventListener('click', () => {
        const spotId = pin.getAttribute('data-spot');
        hotspotPins.forEach(p => p.classList.remove('active'));
        hotspotCards.forEach(c => c.classList.remove('active'));

        pin.classList.add('active');
        const targetCard = document.getElementById(`hotspot-card-${spotId}`);
        if (targetCard) {
          targetCard.classList.add('active');
          targetCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    });
  }

  // Interactive Range & Battery Calculator (Home 2 Section 4)
  const sliderWeight = document.getElementById('calcWeight');
  const sliderMode = document.getElementById('calcMode');
  const sliderIncline = document.getElementById('calcIncline');

  const valWeight = document.getElementById('valWeight');
  const valMode = document.getElementById('valMode');
  const valIncline = document.getElementById('valIncline');

  const resEstRange = document.getElementById('resEstRange');
  const resDrainRate = document.getElementById('resDrainRate');
  const resMaxSpeed = document.getElementById('resMaxSpeed');

  const modeNames = ["ECO", "TOUR", "SPORT", "TURBO"];
  const modeFactors = [1.3, 1.0, 0.75, 0.55]; // range multiplier based on assistance mode

  const calculateRange = () => {
    if (!sliderWeight || !sliderMode || !sliderIncline) return;

    const weight = parseInt(sliderWeight.value);
    const modeIdx = parseInt(sliderMode.value);
    const incline = parseInt(sliderIncline.value);

    valWeight.textContent = `${weight} kg`;
    valMode.textContent = modeNames[modeIdx];
    valIncline.textContent = `${incline}%`;

    // Calculation algorithm
    const baseRange = 110; // base km at 70kg, TOUR mode, 0% incline
    const weightFactor = 1 - ((weight - 70) * 0.005);
    const modeFactor = modeFactors[modeIdx];
    const inclineFactor = 1 - (incline * 0.04);

    let finalRange = Math.round(baseRange * weightFactor * modeFactor * inclineFactor);
    if (finalRange < 25) finalRange = 25;

    let drain = (100 / (finalRange / 10)).toFixed(1);
    let speed = Math.round(25 + (modeIdx * 6) - (incline * 0.5));

    if (resEstRange) resEstRange.textContent = finalRange;
    if (resDrainRate) resDrainRate.textContent = `${drain}% / 10km`;
    if (resMaxSpeed) resMaxSpeed.textContent = `${speed} km/h`;
  };

  if (sliderWeight && sliderMode && sliderIncline) {
    [sliderWeight, sliderMode, sliderIncline].forEach(s => s.addEventListener('input', calculateRange));
    calculateRange(); // initial calculation
  }

  // Toast Utility
  window.showToast = (message, type = 'success') => {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    if (type === 'error') toast.style.borderInlineStartColor = '#E54D42';
    toast.innerHTML = `<span>⚡</span> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  };

  // --------------------------------------------------------------------------
  // Back to Top Button Handler
  // --------------------------------------------------------------------------
  const initBackToTop = () => {
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (!backToTopBtn) return;

    const toggleVisibility = () => {
      if (window.scrollY > 250) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  };

  initBackToTop();
});
