/**
 * SIMHA GLOBAL — Master Interactive JavaScript Engine
 * Design Style: Simha Refinery Institutional Architecture
 * Notice: ZERO raw commodity pricing in top bar.
 */

(function () {
  'use strict';

  /* ==========================================================================
     DUBAI GST CLOCK
     ========================================================================== */
  function updateClock() {
    const el = document.getElementById('gstClock');
    if (!el) return;
    const now = new Date();
    // UTC+4 for Dubai GST
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const dubaiDate = new Date(utc + (3600000 * 4));
    const hours = String(dubaiDate.getHours()).padStart(2, '0');
    const minutes = String(dubaiDate.getMinutes()).padStart(2, '0');
    const seconds = String(dubaiDate.getSeconds()).padStart(2, '0');
    el.textContent = `${hours}:${minutes}:${seconds} GST`;
  }

  /* ==========================================================================
     NAVBAR, STICKY BEHAVIOR & OFFCANVAS DRAWER
     ========================================================================== */
  function initNavigation() {
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTopBtn');

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (navbar) {
        navbar.classList.toggle('scrolled', scrollY > 40);
      }
      if (backToTop) {
        backToTop.classList.toggle('visible', scrollY > 450);
      }
    }, { passive: true });

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Drawer elements
    const toggleBtn = document.getElementById('mobileMenuToggle');
    const closeBtn = document.getElementById('drawerCloseBtn');
    const drawer = document.getElementById('mobileDrawer');
    const overlay = document.getElementById('drawerOverlay');

    function openDrawer() {
      if (!drawer || !overlay) return;
      drawer.classList.add('open');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      if (!drawer || !overlay) return;
      drawer.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
      if (toggleBtn) toggleBtn.focus();
    }

    if (toggleBtn) toggleBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) overlay.addEventListener('click', closeDrawer);

    document.querySelectorAll('.drawer-nav a').forEach(a => {
      a.addEventListener('click', closeDrawer);
    });

    // Escape key listener for modals & drawer
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeDrawer();
        closeModal();
      }
    });
  }

  /* ==========================================================================
     STATISTICS COUNTER ANIMATION
     ========================================================================== */
  function initCounters() {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseFloat(el.dataset.target);
          const prefix = el.dataset.prefix || '';
          const suffix = el.dataset.suffix || '';
          const isDecimal = String(target).includes('.');
          const duration = 1500;
          let startTime = null;

          function step(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 4); // easeOutQuart
            const current = target * ease;

            el.textContent = prefix + (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;

            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              el.textContent = prefix + (isDecimal ? target.toFixed(1) : target) + suffix;
            }
          }

          requestAnimationFrame(step);
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.stat-num[data-target]').forEach(el => observer.observe(el));
  }

  /* ==========================================================================
     COMMODITY SPECIFICATIONS MODAL
     ========================================================================== */
  function openCommodityModal(slug) {
    const modal = document.getElementById('commodityModal');
    const overlay = document.getElementById('commodityModalOverlay');
    if (!modal || !overlay) return;

    // Fetch details from API or local embedded JSON
    fetch(`/api/commodities/${encodeURIComponent(slug)}`)
      .then(res => res.json())
      .then(item => {
        if (!item || item.error) return;

        document.getElementById('modalTitle').textContent = item.title;
        document.getElementById('modalBadge').textContent = item.badge;
        document.getElementById('modalOrigin').textContent = item.origin;
        document.getElementById('modalSummary').textContent = item.overview;

        const tableBody = document.getElementById('modalSpecTableBody');
        if (tableBody) {
          tableBody.innerHTML = item.specs.map(s => `
            <tr>
              <td>${s.label}</td>
              <td>${s.value}</td>
            </tr>
          `).join('');
        }

        const rfqBtn = document.getElementById('modalRfqActionBtn');
        if (rfqBtn) {
          rfqBtn.onclick = function () {
            closeModal();
            window.location.href = `/contact?subject=${encodeURIComponent(item.rfqSubject)}&sector=${encodeURIComponent(item.category)}`;
          };
        }

        modal.classList.add('open');
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      })
      .catch(err => {
        console.error('Failed to load commodity specifications', err);
      });
  }

  function closeModal() {
    const modal = document.getElementById('commodityModal');
    const overlay = document.getElementById('commodityModalOverlay');
    if (modal) modal.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ==========================================================================
     PRODUCT FILTER TABS ON HOME / COMMODITIES PAGE
     ========================================================================== */
  function initProductFilterTabs() {
    const tabs = document.querySelectorAll('.filter-tab[data-filter]');
    const rows = document.querySelectorAll('.home-product-row[data-category]');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const cat = tab.dataset.filter;
        rows.forEach(row => {
          if (cat === 'all' || row.dataset.category === cat) {
            row.style.display = '';
          } else {
            row.style.display = 'none';
          }
        });
      });
    });
  }

  /* ==========================================================================
     OFFICIAL 21 COMPANIES DIRECTORY LIVE CLIENT FILTER
     ========================================================================== */
  function initDirectoryFilter() {
    const searchInput = document.getElementById('dirSearchInput');
    const regionSelect = document.getElementById('dirRegionSelect');
    const segmentSelect = document.getElementById('dirSegmentSelect');
    const resetBtn = document.getElementById('dirResetBtn');
    const cards = document.querySelectorAll('.company-card');
    const countLabel = document.getElementById('dirCountLabel');

    if (!cards.length) return;

    function applyFilter() {
      const q = (searchInput?.value || '').toLowerCase().trim();
      const r = regionSelect?.value || '';
      const s = segmentSelect?.value || '';
      let visibleCount = 0;

      cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        const cardRegion = card.dataset.region || '';
        const cardSegment = card.dataset.segment || '';

        const matchesQ = !q || text.includes(q);
        const matchesR = !r || cardRegion === r;
        const matchesS = !s || cardSegment === s;

        if (matchesQ && matchesR && matchesS) {
          card.style.display = '';
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      if (countLabel) {
        countLabel.textContent = `Displaying ${visibleCount} of ${cards.length} verified SIMHA portfolio companies`;
      }
    }

    if (searchInput) searchInput.addEventListener('input', applyFilter);
    if (regionSelect) regionSelect.addEventListener('change', applyFilter);
    if (segmentSelect) segmentSelect.addEventListener('change', applyFilter);

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        if (regionSelect) regionSelect.value = '';
        if (segmentSelect) segmentSelect.value = '';
        applyFilter();
      });
    }
  }

  /* ==========================================================================
     SECURE CONTACT FORM HANDLER WITH RATE-LIMIT & HONEYPOT
     ========================================================================== */
  function initContactForm() {
    const form = document.getElementById('inquiryForm');
    const statusMsg = document.getElementById('formStatusMsg');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('inquiryName')?.value.trim();
      const email = document.getElementById('inquiryEmail')?.value.trim();
      const phone = document.getElementById('inquiryPhone')?.value.trim();
      const company = document.getElementById('inquiryCompany')?.value.trim();
      const businessLine = document.getElementById('inquiryBusinessLine')?.value;
      const subject = document.getElementById('inquirySubject')?.value.trim();
      const message = document.getElementById('inquiryMessage')?.value.trim();
      const hp = document.getElementById('inquiryHpField')?.value;

      // Honeypot anti-spam verification
      if (hp) {
        return;
      }

      if (!name || !email || !message) {
        if (statusMsg) {
          statusMsg.innerHTML = '<span style="color: #b91c1c; font-weight: 600;">Please complete all required fields.</span>';
          statusMsg.style.display = 'block';
        }
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Transmitting to Global Desk...</span>';
      }

      fetch('/api/rfq', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          businessLine,
          subject,
          message,
          hp
        })
      })
      .then(res => res.json())
      .then(data => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Submit Institutional RFQ</span> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>';
        }

        if (data.success) {
          form.reset();
          const whatsappUrl = `https://wa.me/971585689509?text=${encodeURIComponent(`Hello Simha Global,\n\nName: ${name}\nCompany: ${company || 'N/A'}\nSubject: ${subject || 'Institutional Inquiries'}\n\n${message}`)}`;
          statusMsg.innerHTML = `
            <div style="padding: 1.25rem; border: 1px solid #15803d; background: rgba(21, 128, 61, 0.08); border-radius: 4px; margin-top: 1rem;">
              <h4 style="color: #15803d; margin-bottom: 0.25rem; font-family: var(--font-body); font-size: 0.95rem;">${data.message || 'RFQ Transmission Confirmed'}</h4>
              <p style="font-size: 0.88rem; color: var(--corp-text-secondary); margin-bottom: 0.75rem;">Your requirement has been logged directly with the Dubai Dealing Desk. For immediate expedited review, you may connect directly via official WhatsApp:</p>
              <a href="${whatsappUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="background:#15803d; border-color:#15803d;">
                Connect via Official WhatsApp (+971 58 568 9509) →
              </a>
            </div>
          `;
          statusMsg.style.display = 'block';
        } else {
          statusMsg.innerHTML = `<span style="color: #b91c1c; font-weight: 600;">${data.error || 'Failed to submit RFQ. Please contact hello@simhaglobal.com directly.'}</span>`;
          statusMsg.style.display = 'block';
        }
      })
      .catch(err => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Submit Institutional RFQ</span>';
        }
        statusMsg.innerHTML = '<span style="color: #b91c1c; font-weight: 600;">Network communication error. Please reach out to <a href="mailto:hello@simhaglobal.com" style="text-decoration:underline;">hello@simhaglobal.com</a> directly.</span>';
        statusMsg.style.display = 'block';
      });
    });
  }

  /* ==========================================================================
     GLOBAL INITIALIZATION
     ========================================================================== */
  function init() {
    setInterval(updateClock, 1000);
    updateClock();

    initNavigation();
    initCounters();
    initProductFilterTabs();
    initDirectoryFilter();
    initContactForm();

    const modalCloseBtn = document.getElementById('modalCloseBtn');
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    const modalOverlay = document.getElementById('commodityModalOverlay');
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.openCommodityModal = openCommodityModal;
  window.closeModal = closeModal;
})();
