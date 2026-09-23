/* ==========================================================================
   VOLTERRA — RIDER PORTAL DASHBOARD
   Dashboard Logic (assets/js/dashboard.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. Theme & RTL Persistence Initialization
  // --------------------------------------------------------------------------
  const initThemeAndRTL = () => {
    const savedTheme = localStorage.getItem('volterra_theme') || 'dark';
    const savedDir = localStorage.getItem('volterra_dir') || 'ltr';

    document.documentElement.setAttribute('data-theme', savedTheme);
    document.documentElement.setAttribute('dir', savedDir);

    updateToggleButtons(savedTheme, savedDir);
  };

  const updateToggleButtons = (theme, dir) => {
    document.querySelectorAll('.dash-theme-btn').forEach(btn => {
      if (btn.classList.contains('btn-icon')) {
        btn.textContent = theme === 'dark' ? '☀️' : '🌙';
      } else {
        btn.textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
      }
    });
    document.querySelectorAll('.dash-rtl-btn').forEach(btn => {
      btn.textContent = dir === 'rtl' ? 'LTR' : 'RTL';
    });
  };

  window.toggleDashTheme = () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('volterra_theme', newTheme);
    updateToggleButtons(newTheme, document.documentElement.getAttribute('dir'));
    showToast(`Dashboard theme set to ${newTheme.toUpperCase()}`);
  };

  window.toggleDashRTL = () => {
    const currentDir = document.documentElement.getAttribute('dir');
    const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
    document.documentElement.setAttribute('dir', newDir);
    localStorage.setItem('volterra_dir', newDir);
    updateToggleButtons(document.documentElement.getAttribute('data-theme'), newDir);
    showToast(`Direction set to ${newDir.toUpperCase()}`);
  };

  initThemeAndRTL();

  // --------------------------------------------------------------------------
  // 2. Sidebar Navigation Router (10 Operational Views)
  // --------------------------------------------------------------------------
  const navLinks = document.querySelectorAll('.dash-nav-link');
  const viewPanels = document.querySelectorAll('.dashboard-view');
  const topbarTitle = document.getElementById('topbarPageTitle');
  const sidebar = document.getElementById('dashSidebar');

  const viewTitles = {
    overview: "Overview",
    appointments: "My Appointments",
    measurements: "Fit Measurements",
    reports: "Performance Reports",
    followups: "Follow-Up Adjustments",
    history: "Session History",
    payments: "Payments & Billing",
    notifications: "Notifications",
    profile: "Rider Profile",
    help: "Help & Support"
  };

  window.switchDashView = (targetViewId) => {
    navLinks.forEach(link => {
      if (link.getAttribute('data-view') === targetViewId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    viewPanels.forEach(panel => {
      if (panel.id === `view-${targetViewId}`) {
        panel.classList.add('active');
      } else {
        panel.classList.remove('active');
      }
    });

    if (topbarTitle && viewTitles[targetViewId]) {
      topbarTitle.textContent = viewTitles[targetViewId];
    }

    if (sidebar && sidebar.classList.contains('active')) {
      sidebar.classList.remove('active');
    }
  };

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('data-view');
      switchDashView(target);
    });
  });

  // Mobile Hamburger Toggle
  const dashHamburger = document.getElementById('dashHamburger');
  if (dashHamburger && sidebar) {
    dashHamburger.addEventListener('click', () => {
      sidebar.classList.toggle('active');
    });
  }

  // --------------------------------------------------------------------------
  // 3. Appointment Actions (Reschedule, Cancel, Book)
  // --------------------------------------------------------------------------
  window.openRescheduleModal = (apptId) => {
    const modal = document.getElementById('rescheduleModal');
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  window.confirmReschedule = (e) => {
    if (e) e.preventDefault();
    closeDashModals();
    showToast('Appointment rescheduled successfully! Confirmation email sent.');
  };

  window.openCancelModal = (apptId) => {
    if (confirm('Are you sure you want to cancel this appointment session?')) {
      showToast('Appointment cancelled.', 'error');
    }
  };

  // --------------------------------------------------------------------------
  // 4. Performance Report Details Modal
  // --------------------------------------------------------------------------
  window.openReportModal = (reportTitle, date, power, cadence, hr, distance) => {
    const modal = document.getElementById('reportModal');
    if (modal) {
      document.getElementById('reportModalTitle').textContent = reportTitle;
      document.getElementById('reportModalDate').textContent = date;
      document.getElementById('reportModalPower').textContent = `${power} W`;
      document.getElementById('reportModalCadence').textContent = `${cadence} rpm`;
      document.getElementById('reportModalHR').textContent = `${hr} bpm`;
      document.getElementById('reportModalDistance').textContent = `${distance} km`;

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  // --------------------------------------------------------------------------
  // 5. Notifications Manager (Mark Read / Delete)
  // --------------------------------------------------------------------------
  window.markNotificationRead = (btn) => {
    const card = btn.closest('.notification-item');
    if (card) {
      card.style.opacity = '0.6';
      btn.remove();
      showToast('Notification marked as read');
    }
  };

  window.deleteNotification = (btn) => {
    const card = btn.closest('.notification-item');
    if (card) {
      card.style.transform = 'scale(0.95)';
      card.style.opacity = '0';
      setTimeout(() => card.remove(), 300);
      showToast('Notification deleted');
    }
  };

  // --------------------------------------------------------------------------
  // 6. Sign Out Handler
  // --------------------------------------------------------------------------
  window.handleSignOut = () => {
    if (confirm('Sign out of Volterra Rider Portal?')) {
      showToast('Signing out...');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 800);
    }
  };

  // --------------------------------------------------------------------------
  // 7. Help & Support FAQ Accordion Toggle
  // --------------------------------------------------------------------------
  const faqTriggers = document.querySelectorAll('.faq-trigger, .faq-question');
  if (faqTriggers.length > 0) {
    faqTriggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        if (item) {
          const isActive = item.classList.contains('active');
          document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
          if (!isActive) {
            item.classList.add('active');
          }
        }
      });
    });
  }

  // Modal Closer Utility
  window.closeDashModals = () => {
    document.querySelectorAll('.modal-backdrop').forEach(modal => {
      modal.classList.remove('active');
    });
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.modal-backdrop').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeDashModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDashModals();
  });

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
});
