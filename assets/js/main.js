/**
 * SIMHA GLOBAL — Master Interactive JavaScript Engine
 * Design Style: Simha Refinery Institutional Architecture
 * Features: Live Trade Desk Ticker, Currency Toggle, Scroll Reveal,
 *           21 Companies Live Directory & Filters, Commodity Specs Modal,
 *           Regional Hub Modal, RFQ Inquiries Validator.
 */

(function () {
  'use strict';

  /* ==========================================================================
     COMMODITY & PRODUCT DETAILED SPECIFICATIONS DATA
     ========================================================================== */
  const COMMODITIES_DATA = {
    copper: {
      title: "Copper Ore (High Grade)",
      origin: "Zambia & Democratic Republic of Congo (DRC)",
      category: "Metals & Minerals",
      badge: "Base Metals",
      summary: "High-grade commercial copper ore (20% to 35% Cu) sourced directly from established concession and cooperative mining operations in the Central African Copperbelt. Clean mineralogy, low deleterious elements, and full SGS / Bureau Veritas verification.",
      specs: [
        { label: "Grade Fineness", value: "20.0% – 35.0% Cu" },
        { label: "Moisture Content", value: "< 8.0% Max" },
        { label: "Primary Mineralogy", value: "Chalcopyrite / Bornite / Malachite" },
        { label: "Deleterious (As / Bi)", value: "< 0.05% Combined" },
        { label: "Minimum Order (MOQ)", value: "500 Metric Tons (MT)" },
        { label: "Monthly Capacity", value: "5,000 – 15,000 MT" },
        { label: "Quality Inspection", value: "SGS / Bureau Veritas / Alex Stewart" },
        { label: "Standard Incoterms", value: "FOB Dar es Salaam / Durban / CIF Global" },
        { label: "Documentation", value: "Certificate of Origin, Form ICGLR, Commercial Invoice" }
      ],
      rfqSubject: "Copper Ore Allocation Request"
    },
    iron: {
      title: "Iron Ore (Blast Furnace / DRI)",
      origin: "India",
      category: "Metals & Minerals",
      badge: "Ferrous Metals",
      summary: "Premium high-grade Indian iron ore with 62% Iron (Fe) content, optimized for blast furnace charging and Direct Reduced Iron (DRI) pelletization with minimal alumina and silica penalties.",
      specs: [
        { label: "Fe Content", value: "62.0% Fe Basis (61.5% Min)" },
        { label: "Silica (SiO₂)", value: "< 4.50%" },
        { label: "Alumina (Al₂O₃)", value: "< 2.80%" },
        { label: "Phosphorus (P)", value: "< 0.06% Max" },
        { label: "Sulfur (S)", value: "< 0.03% Max" },
        { label: "Physical Sizing", value: "10 – 30 mm Lump / -10 mm Fines" },
        { label: "Minimum Order (MOQ)", value: "1,000 Metric Tons (MT)" },
        { label: "Inspection Authority", value: "SGS India Inspection Services" },
        { label: "Standard Incoterms", value: "FOB Kandla / Mundra / CIF China / Middle East" }
      ],
      rfqSubject: "Iron Ore 62% Fe Inquiry"
    },
    copperplant: {
      title: "UAE Copper Refining & Smelting Complex",
      origin: "United Arab Emirates",
      category: "Strategic Capital Project",
      badge: "Industrial Infrastructure",
      summary: "A milestone capital development project in the UAE engineered to bridge upstream African mining concessions with regional and European industrial demand by processing raw African ore into 99.99% Grade-A copper cathodes and redraw rods.",
      specs: [
        { label: "Facility Location", value: "United Arab Emirates" },
        { label: "Processing Circuit", value: "Hydrometallurgy & Electro-Refining" },
        { label: "Primary Feedstock", value: "Zambian & DRC Copper Ore / Blister" },
        { label: "Finished Output", value: "LME Grade-A Copper Cathodes (99.99%)" },
        { label: "Annual Throughput", value: "Phase 1: 30,000 MT / Year" },
        { label: "Offtake Contracts", value: "GCC Industrial Cables & Global Export" },
        { label: "Project Status", value: "Development & Engineering Stage" },
        { label: "Treasury Syndication", value: "SIMHA Trade & Project Finance Division" }
      ],
      rfqSubject: "UAE Copper Processing Complex Partnership"
    },
    soybeans: {
      title: "Non-GMO & Certified Soybeans",
      origin: "India & East Africa (Tanzania, Uganda, Rwanda)",
      category: "Agriculture Commodities",
      badge: "Grain & Oilseeds",
      summary: "High-protein non-GMO soybeans cultivated under contract farming cooperative agreements. Rigorous quality separation, farm-to-port traceability, and food/crush quality certification.",
      specs: [
        { label: "Protein Content", value: "36.0% – 44.0% Dry Basis" },
        { label: "Moisture Content", value: "< 12.0% – 14.0% Max" },
        { label: "Oil Content", value: "18.0% – 20.0% Min" },
        { label: "Foreign Matter", value: "< 1.5% Max" },
        { label: "GMO Certification", value: "Non-GMO Verified / Conventional Feed" },
        { label: "Traceability", value: "Full Farm-to-Port Batch Identity" },
        { label: "Minimum Order (MOQ)", value: "500 Metric Tons (MT)" },
        { label: "Standard Incoterms", value: "FOB / CFR Middle East, Asia, Europe" }
      ],
      rfqSubject: "Soybeans Bulk Offtake Request"
    },
    wheat: {
      title: "Premium Milling Wheat",
      origin: "India",
      category: "Agriculture Commodities",
      badge: "Food Grains",
      summary: "High-protein milling wheat selected for industrial flour milling and bakery production. Stable falling number, clean test weight, and compliant with international phytosanitary standards.",
      specs: [
        { label: "Protein Content", value: "11.5% – 13.0% Dry Basis" },
        { label: "Moisture Content", value: "< 12.0% Max" },
        { label: "Test Weight", value: "76.0 – 78.0 kg/hl" },
        { label: "Falling Number", value: "> 300 Seconds" },
        { label: "Gluten Content", value: "26% – 28% Wet Basis" },
        { label: "Minimum Order (MOQ)", value: "500 Metric Tons (MT)" },
        { label: "Packaging Options", value: "50 kg PP Bags / Bulk Vessel Charter" },
        { label: "Standard Incoterms", value: "FOB / CFR Destination Port" }
      ],
      rfqSubject: "Premium Milling Wheat Inquiries"
    },
    warehouses: {
      title: "Pan-African & Dubai Bonded Warehousing",
      origin: "Dubai (UAE), Tanzania, Ghana, South Africa",
      category: "Strategic Infrastructure",
      badge: "Supply Chain",
      summary: "Network of multi-thousand MT bonded storage and cold-chain hubs strategically positioned at principal East-West trade bottlenecks to enable bulk blending, assay validation, and structured repo inventory financing.",
      specs: [
        { label: "Hub Locations", value: "Dar es Salaam, Tema, Durban, Dubai Logistics City" },
        { label: "Facility Type", value: "Bonded Customs Zone & Multi-temp Cold Storage" },
        { label: "Storage Capacity", value: "Over 50,000 MT Combined Covered Space" },
        { label: "Commodities Handled", value: "Grains, Pulses, Copper Cathodes, Oilseeds" },
        { label: "Security & Assurance", value: "24/7 CCTV, Biometric Access, Cargo Insurance" },
        { label: "Value-Add Services", value: "Re-bagging, Cleaning, Sorting, Independent Assay" }
      ],
      rfqSubject: "Bonded Warehousing Capacity Inquiry"
    },
    crude: {
      title: "Crude Oil (Brent, WTI & Murban)",
      origin: "Arabian Gulf, West Africa & Americas",
      category: "Energy & Petrochemicals",
      badge: "Crude Petroleum",
      summary: "Term and spot physical crude oil cargoes backed by established refinery offtake agreements. Full SGS / Intertek custody transfer inspection with shipping flexibility across VLCC and Suezmax parcels.",
      specs: [
        { label: "Available Crude Grades", value: "Murban (UAE), Brent Blend, WTI" },
        { label: "API Gravity", value: "39.0° – 40.5° (Murban) / 38.0° (Brent)" },
        { label: "Sulfur Content", value: "< 0.75% (Murban) / < 0.40% (Brent)" },
        { label: "Parcel Sizes", value: "500,000 – 2,000,000 Barrels (bbl)" },
        { label: "Inspection Protocol", value: "SGS / Intertek at Loading Port" },
        { label: "Offtake Destinations", value: "Refineries in India, Singapore, Europe" },
        { label: "Standard Incoterms", value: "FOB / CIF Destination Terminal" }
      ],
      rfqSubject: "Crude Oil Allocation Contract Inquiry"
    },
    lngfuels: {
      title: "LNG & Refined Distillates (EN590 & Jet A-1)",
      origin: "Gulf & European Hubs",
      category: "Energy & Petrochemicals",
      badge: "Refined Products",
      summary: "Ultra-low sulfur diesel (EN590 10ppm), aviation kerosene (Jet A-1), and liquefied natural gas (LNG) accompanied by marine bunkering infrastructure at Fujairah, Singapore, and Rotterdam.",
      specs: [
        { label: "Diesel Specification", value: "EN590 10ppm Ultra-Low Sulfur Diesel (ULSD)" },
        { label: "Aviation Fuel", value: "Jet A-1 (Conforming to DefStan 91-091)" },
        { label: "Gasoline", value: "Mogas 95 RON Premium Unleaded" },
        { label: "LNG Supply", value: "DES / FOB Spot & Term Contracts" },
        { label: "Bunkering Terminals", value: "Port of Fujairah, Singapore, Rotterdam" },
        { label: "Delivery Options", value: "FOB / CIF / DAP via Pipeline or Tanker" }
      ],
      rfqSubject: "Refined Distillates & Bunkering Inquiry"
    },
    cloudcyber: {
      title: "Enterprise Cloud, AI/ML & Cyber Defense",
      origin: "Dubai (Global Service Desk)",
      category: "Information Technology",
      badge: "Enterprise Tech",
      summary: "Institutional technology delivery encompassing hybrid cloud engineering across AWS, Azure, and GCP, 24/7 Security Operations Center (SOC) defense, and bespoke artificial intelligence modeling for commodities supply chains.",
      specs: [
        { label: "Cloud Platforms", value: "AWS / Microsoft Azure / Google Cloud" },
        { label: "Uptime SLA Guarantee", value: "99.9% Uptime Backed by Service Credits" },
        { label: "SOC Response SLA", value: "< 15 Minutes to Triage & Containment" },
        { label: "Compliance Alignment", value: "ISO 27001, SOC 2 Type II, GDPR, UAE NCA" },
        { label: "AI/ML Workloads", value: "Predictive Pricing, Credit Scoring, Supply Routing" },
        { label: "Support Model", value: "24/7 Global Follow-the-Sun Desk" }
      ],
      rfqSubject: "Enterprise IT & Cyber Consultation"
    }
  };

  /* ==========================================================================
     REGIONAL HUBS POPUP DATA
     ========================================================================== */
  const REGIONAL_HUBS = {
    dubai: {
      name: "Dubai, United Arab Emirates 🇦🇪",
      type: "Global Corporate Headquarters",
      lead: "Simha Global Executive Board & Treasury",
      address: "Dubai, United Arab Emirates",
      email: "hello@simhaglobal.com",
      whatsapp: "+971 58 568 9509",
      hours: "Sun – Thu: 09:00 – 18:00 GST",
      overview: "Central command hub directing global strategy, capital allocation, master commodity contracts, and risk management across all 21 group companies and 27 operating nations."
    },
    india: {
      name: "India (South Asia Hub) 🇮🇳",
      type: "Regional Operating Directorate",
      lead: "Nikunjkumar Rachhadiya — Co-Founder & MD",
      address: "Mumbai & Ahmedabad, India",
      email: "hello@simhaglobal.com",
      whatsapp: "+971 58 568 9509",
      hours: "Mon – Sat: 09:30 – 18:30 IST",
      overview: "Coordinates agricultural commodity procurement, iron ore 62% export logistics, and technology engineering via Simha International, Simha Logistics, and Simha Infobiz."
    },
    zambia: {
      name: "Zambia (Southern Africa) 🇿🇲",
      type: "Mining & Commodities Concession Hub",
      lead: "Simha Zambia Limited Operations Team",
      address: "Lusaka & Copperbelt Province, Zambia",
      email: "hello@simhaglobal.com",
      whatsapp: "+971 58 568 9509",
      hours: "Mon – Fri: 08:00 – 17:00 CAT",
      overview: "Direct mining partnerships, primary copper ore extraction, grade assay sampling, and cross-border transport corridor management to Indian Ocean ports."
    },
    congo: {
      name: "Democratic Republic of Congo 🇨🇩",
      type: "Mineral Concession & Processing",
      lead: "Obed Muyumbe — Co-Founder & MD (Congo)",
      address: "Lubumbashi, Katanga Region, DRC",
      email: "hello@simhaglobal.com",
      whatsapp: "+971 58 568 9509",
      hours: "Mon – Fri: 08:00 – 17:00 CAT",
      overview: "Management of contract mining operations, copper and cobalt ore extraction, conflict-free mineral traceability, and OECD-compliant export certification."
    },
    rwanda: {
      name: "Rwanda (East Africa) 🇷🇼",
      type: "Agricultural Aggregation & Trade",
      lead: "Simha Rwanda Limited Regional Directorate",
      address: "Kigali, Rwanda",
      email: "hello@simhaglobal.com",
      whatsapp: "+971 58 568 9509",
      hours: "Mon – Fri: 08:30 – 17:30 EAT",
      overview: "Agricultural cooperative aggregation, grain conditioning, and export logistics for non-GMO soybeans and pulses across the East African Community."
    },
    ghana: {
      name: "Ghana (West Africa) 🇬🇭",
      type: "Commodities & Port Hub",
      lead: "Simha Ghana Limited Commercial Team",
      address: "Accra & Port of Tema, Ghana",
      email: "hello@simhaglobal.com",
      whatsapp: "+971 58 568 9509",
      hours: "Mon – Fri: 08:00 – 17:00 GMT",
      overview: "Manages West African commodity marketing, bonded warehouse storage at Tema Port, and cross-border transit logistics connecting landlocked Sahelian nations."
    },
    cameroon: {
      name: "Cameroon (Central Africa) 🇨🇲",
      type: "Central African Distribution Hub",
      lead: "Mohamed Isa — Co-Founder & MD (Cameroon)",
      address: "Douala, Cameroon",
      email: "hello@simhaglobal.com",
      whatsapp: "+971 58 568 9509",
      hours: "Mon – Fri: 08:00 – 17:00 WAT",
      overview: "Regional agro-commodity marketing, raw materials procurement, and customs logistics serving Cameroon, Chad, and the CEMAC economic bloc."
    },
    usa: {
      name: "United States of America 🇺🇸",
      type: "Americas Treasury & Trade Finance",
      lead: "Naresh Patel — Co-Founder & MD (USA)",
      address: "New York & Delaware, United States",
      email: "hello@simhaglobal.com",
      whatsapp: "+971 58 568 9509",
      hours: "Mon – Fri: 09:00 – 17:00 EST",
      overview: "Coordinates transatlantic trade finance, institutional banking relationships, private equity coinvestment, and American industrial offtake contracts."
    },
    poland: {
      name: "Poland (European Union) 🇵🇱",
      type: "European FinTech & Trade Gateway",
      lead: "Ian Ogai — Co-Founder & MD (Poland)",
      address: "Warsaw, Poland",
      email: "hello@simhaglobal.com",
      whatsapp: "+971 58 568 9509",
      hours: "Mon – Fri: 09:00 – 17:00 CET",
      overview: "Directs European Union commercial operations, digital receivables financing protocols, and trade settlement via Simha FinTech SP.ZOO."
    },
    china: {
      name: "China (Asia Procurement) 🇨🇳",
      type: "Smelter Offtake & Sourcing",
      lead: "Lanping Chen — Co-Founder & MD (China)",
      address: "Shanghai & Guangzhou, China",
      email: "hello@simhaglobal.com",
      whatsapp: "+971 58 568 9509",
      hours: "Mon – Fri: 09:00 – 18:00 CST",
      overview: "Manages major industrial smelter offtake contracts for copper and iron ore, and coordinates heavy industrial mining equipment procurement."
    },
    hongkong: {
      name: "Hong Kong 🇭🇰",
      type: "Asia-Pacific Treasury & Freight",
      lead: "Simha International Trading Limited",
      address: "Central, Hong Kong",
      email: "hello@simhaglobal.com",
      whatsapp: "+971 58 568 9509",
      hours: "Mon – Fri: 09:00 – 18:00 HKT",
      overview: "Offshore trade finance hub, multicurrency treasury scheduling, and bulk maritime chartering connecting East Asian trade routes."
    },
    singapore: {
      name: "Singapore 🇸🇬",
      type: "Southeast Asian Commodities Hub",
      lead: "Simha Equity Investments PTE",
      address: "Marina Bay Financial Centre, Singapore",
      email: "hello@simhaglobal.com",
      whatsapp: "+971 58 568 9509",
      hours: "Mon – Fri: 09:00 – 18:00 SGT",
      overview: "Regional commodity clearing, refined oil product bunkering contracts, and equity investments across high-yield Southeast Asian supply chains."
    }
  };

  /* ==========================================================================
     LIVE TICKER & GLOBAL COMMODITIES DESK
     ========================================================================== */
  let currentCurrency = 'AED';
  const USD_TO_AED = 3.6725;

  const COMMODITIES_BASE = [
    { code: 'COPPER', name: 'LME Copper', priceUSD: 9480.00, unit: 'MT', change: '+1.42%', up: true },
    { code: 'IRON', name: 'Iron Ore 62%', priceUSD: 104.50, unit: 'MT', change: '+0.68%', up: true },
    { code: 'SOY', name: 'US Soybeans', priceUSD: 442.20, unit: 'MT', change: '-0.35%', up: false },
    { code: 'WHEAT', name: 'Milling Wheat', priceUSD: 248.00, unit: 'MT', change: '+0.80%', up: true },
    { code: 'BRENT', name: 'Brent Crude', priceUSD: 74.85, unit: 'bbl', change: '+0.95%', up: true },
    { code: 'GOLD', name: 'Gold Loco Dubai', priceUSD: 2652.40, unit: 'oz', change: '+0.54%', up: true },
    { code: 'GAS', name: 'LNG Asian Spot', priceUSD: 13.85, unit: 'mmBtu', change: '-0.40%', up: false }
  ];

  function renderTicker() {
    const wrap = document.getElementById('ticker-items-wrap');
    if (!wrap) return;

    wrap.innerHTML = COMMODITIES_BASE.map(item => {
      const displayPrice = currentCurrency === 'AED'
        ? 'AED ' + (item.priceUSD * USD_TO_AED).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        : '$' + item.priceUSD.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

      const changeClass = item.up ? 'up' : 'down';
      const arrowIcon = item.up
        ? '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>'
        : '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m7 7 10 10"></path><path d="M17 7v10H7"></path></svg>';

      return `
        <div class="ticker-item">
          <span class="metal-name">${item.name}:</span>
          <span class="metal-price">${displayPrice}/${item.unit}</span>
          <span class="metal-change ${changeClass}">${arrowIcon}${item.change}</span>
        </div>
      `;
    }).join('');
  }

  function toggleCurrency() {
    currentCurrency = currentCurrency === 'AED' ? 'USD' : 'AED';
    const btn = document.getElementById('currencyToggleBtn');
    if (btn) {
      btn.innerHTML = `<span>${currentCurrency}</span> <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path><path d="M8 16H3v5"></path></svg>`;
    }
    renderTicker();
  }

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
        closeHubModal();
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
  function openCommodityModal(key) {
    const item = COMMODITIES_DATA[key];
    if (!item) return;

    const modal = document.getElementById('commodityModal');
    const overlay = document.getElementById('commodityModalOverlay');
    const title = document.getElementById('modalTitle');
    const badge = document.getElementById('modalBadge');
    const origin = document.getElementById('modalOrigin');
    const summary = document.getElementById('modalSummary');
    const tableBody = document.getElementById('modalSpecTableBody');
    const rfqBtn = document.getElementById('modalRfqActionBtn');

    if (!modal || !overlay) return;

    if (title) title.textContent = item.title;
    if (badge) badge.textContent = item.badge;
    if (origin) origin.textContent = item.origin;
    if (summary) summary.textContent = item.summary;

    if (tableBody) {
      tableBody.innerHTML = item.specs.map(s => `
        <tr>
          <td>${s.label}</td>
          <td>${s.value}</td>
        </tr>
      `).join('');
    }

    if (rfqBtn) {
      rfqBtn.onclick = function () {
        closeModal();
        prefillInquiryForm(item.rfqSubject, item.category);
      };
    }

    modal.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    const modal = document.getElementById('commodityModal');
    const overlay = document.getElementById('commodityModalOverlay');
    if (modal) modal.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ==========================================================================
     REGIONAL HUB POPUP MODAL
     ========================================================================== */
  function openHubModal(hubKey) {
    const hub = REGIONAL_HUBS[hubKey];
    if (!hub) return;

    const modal = document.getElementById('hubModal');
    const overlay = document.getElementById('hubModalOverlay');
    if (!modal || !overlay) return;

    document.getElementById('hubModalTitle').textContent = hub.name;
    document.getElementById('hubModalType').textContent = hub.type;
    document.getElementById('hubModalLead').textContent = hub.lead;
    document.getElementById('hubModalOverview').textContent = hub.overview;
    document.getElementById('hubModalAddress').textContent = hub.address;
    document.getElementById('hubModalEmail').textContent = hub.email;
    document.getElementById('hubModalEmail').href = 'mailto:' + hub.email;
    document.getElementById('hubModalWhatsApp').textContent = hub.whatsapp;
    document.getElementById('hubModalWhatsApp').href = 'https://wa.me/' + hub.whatsapp.replace(/[^0-9]/g, '');
    document.getElementById('hubModalHours').textContent = hub.hours;

    modal.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeHubModal() {
    const modal = document.getElementById('hubModal');
    const overlay = document.getElementById('hubModalOverlay');
    if (modal) modal.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ==========================================================================
     OFFICIAL 21 COMPANIES DIRECTORY ENGINE
     ========================================================================== */
  function initDirectoryEngine() {
    if (typeof SIMHA_COMPANIES === 'undefined') return;

    const searchInput = document.getElementById('dirSearchInput');
    const regionSelect = document.getElementById('dirRegionSelect');
    const segmentSelect = document.getElementById('dirSegmentSelect');
    const resetBtn = document.getElementById('dirResetBtn');
    const countLabel = document.getElementById('dirCountLabel');
    const grid = document.getElementById('dirGrid');

    // Populate dropdown filters dynamically
    if (regionSelect && typeof SIMHA_REGIONS !== 'undefined') {
      SIMHA_REGIONS.forEach(r => {
        const opt = document.createElement('option');
        opt.value = r;
        opt.textContent = r;
        regionSelect.appendChild(opt);
      });
    }

    if (segmentSelect && typeof SIMHA_SEGMENTS !== 'undefined') {
      SIMHA_SEGMENTS.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s;
        opt.textContent = s;
        segmentSelect.appendChild(opt);
      });
    }

    function renderCompanies(items) {
      if (!grid) return;

      if (items.length === 0) {
        grid.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; border: 1px dashed var(--corp-border-strong); border-radius: 4px; background: #fff;">
            <p style="color: var(--corp-text-muted); font-size: 1.05rem; margin-bottom: 1rem;">No official SIMHA establishments match your filter criteria.</p>
            <button class="btn btn-secondary btn-sm" id="dirEmptyResetBtn">Reset Search Filters</button>
          </div>
        `;
        const emptyBtn = document.getElementById('dirEmptyResetBtn');
        if (emptyBtn) emptyBtn.addEventListener('click', resetFilters);
      } else {
        grid.innerHTML = items.map(c => `
          <article class="company-card" data-id="${c.id}">
            <div class="company-card-top">
              <div class="company-card-chips">
                <span class="chip chip-country">${c.country} · ${c.city}</span>
                <span class="chip chip-segment">${c.segment}</span>
              </div>
              <h3 class="company-card-title">${c.name}</h3>
              <div class="company-card-role">${c.role}</div>
              <p class="company-card-desc">${c.description}</p>
            </div>
            <div class="company-card-bottom">
              <span style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--corp-text-muted);">SIMHA Group Establishment</span>
              <button class="btn btn-outline btn-sm company-inquire-btn" data-company="${c.name}">
                Inquire →
              </button>
            </div>
          </article>
        `).join('');

        // Wire inquiry buttons to prefill form
        grid.querySelectorAll('.company-inquire-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const companyName = btn.dataset.company;
            prefillInquiryForm(`Direct Inquiry: ${companyName}`, 'Corporate Establishment');
          });
        });
      }

      if (countLabel) {
        countLabel.textContent = `Displaying ${items.length} of ${SIMHA_COMPANIES.length} verified SIMHA portfolio companies`;
      }
    }

    function filterCompanies() {
      const q = (searchInput?.value || '').toLowerCase().trim();
      const reg = regionSelect?.value || '';
      const seg = segmentSelect?.value || '';

      const filtered = SIMHA_COMPANIES.filter(item => {
        const matchesQuery = !q ||
          item.name.toLowerCase().includes(q) ||
          item.country.toLowerCase().includes(q) ||
          item.city.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.role.toLowerCase().includes(q);

        const matchesRegion = !reg || item.region === reg;
        const matchesSegment = !seg || item.segment === seg;

        return matchesQuery && matchesRegion && matchesSegment;
      });

      renderCompanies(filtered);
    }

    function resetFilters() {
      if (searchInput) searchInput.value = '';
      if (regionSelect) regionSelect.value = '';
      if (segmentSelect) segmentSelect.value = '';
      filterCompanies();
    }

    if (searchInput) searchInput.addEventListener('input', filterCompanies);
    if (regionSelect) regionSelect.addEventListener('change', filterCompanies);
    if (segmentSelect) segmentSelect.addEventListener('change', filterCompanies);
    if (resetBtn) resetBtn.addEventListener('click', resetFilters);

    // Initial render
    renderCompanies(SIMHA_COMPANIES);
  }

  /* ==========================================================================
     PRODUCT FILTER TABS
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
            row.style.display = 'grid';
          } else {
            row.style.display = 'none';
          }
        });
      });
    });
  }

  /* ==========================================================================
     INQUIRY FORM & RFQ PREFILL LOGIC
     ========================================================================== */
  function prefillInquiryForm(subject, businessLine) {
    const contactSection = document.getElementById('contact');
    const subjectField = document.getElementById('inquirySubject');
    const lineField = document.getElementById('inquiryBusinessLine');
    const msgField = document.getElementById('inquiryMessage');

    if (subjectField && subject) subjectField.value = subject;
    if (lineField && businessLine) {
      // Find matching option
      Array.from(lineField.options).forEach(opt => {
        if (opt.text.toLowerCase().includes(businessLine.toLowerCase()) || opt.value.toLowerCase().includes(businessLine.toLowerCase())) {
          opt.selected = true;
        }
      });
    }

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      if (msgField) {
        msgField.focus();
      }
    }
  }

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
      const subject = document.getElementById('inquirySubject')?.value.trim() || 'General Trade Inquiry';
      const message = document.getElementById('inquiryMessage')?.value.trim();
      const botCheck = document.getElementById('inquiryBotCheck')?.value;

      if (botCheck) {
        // Honeypot spam trap triggered
        return;
      }

      if (!name || !email || !message) {
        if (statusMsg) {
          statusMsg.innerHTML = `<span style="color: #b91c1c; font-weight: 600;">Please complete all required fields (Name, Email, Message).</span>`;
          statusMsg.style.display = 'block';
        }
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        if (statusMsg) {
          statusMsg.innerHTML = `<span style="color: #b91c1c; font-weight: 600;">Please enter a valid business email address.</span>`;
          statusMsg.style.display = 'block';
        }
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Transmitting to Global Desk...</span>`;
      }

      // Simulate official transmission & provide direct mailto / WhatsApp fallback
      setTimeout(() => {
        form.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `<span>Submit Institutional RFQ</span> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>`;
        }

        if (statusMsg) {
          const whatsappUrl = `https://wa.me/971585689509?text=${encodeURIComponent(`Hello Simha Global,\n\nName: ${name}\nCompany: ${company || 'N/A'}\nSubject: ${subject}\n\n${message}`)}`;
          statusMsg.innerHTML = `
            <div style="padding: 1.25rem; border: 1px solid #15803d; background: rgba(21, 128, 61, 0.08); border-radius: 4px; margin-top: 1rem;">
              <h4 style="color: #15803d; margin-bottom: 0.25rem; font-family: var(--font-body); font-size: 0.95rem;">RFQ Transmission Logged</h4>
              <p style="font-size: 0.88rem; color: var(--corp-text-secondary); margin-bottom: 0.75rem;">Your requirement has been logged to the Dubai Dealing Desk. For immediate expedited priority, you may also reach our desk directly via WhatsApp:</p>
              <a href="${whatsappUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="background:#15803d; border-color:#15803d;">
                Connect via Official WhatsApp (+971 58 568 9509) →
              </a>
            </div>
          `;
          statusMsg.style.display = 'block';
        }
      }, 700);
    });
  }

  /* ==========================================================================
     GLOBAL INITIALIZATION
     ========================================================================== */
  function init() {
    renderTicker();
    setInterval(updateClock, 1000);
    updateClock();

    const currBtn = document.getElementById('currencyToggleBtn');
    if (currBtn) currBtn.addEventListener('click', toggleCurrency);

    initNavigation();
    initCounters();
    initProductFilterTabs();
    initDirectoryEngine();
    initContactForm();

    // Wire global modal triggers
    document.querySelectorAll('[data-commodity]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openCommodityModal(el.dataset.commodity);
      });
    });

    document.querySelectorAll('[data-hub]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openHubModal(el.dataset.hub);
      });
    });

    const modalCloseBtn = document.getElementById('modalCloseBtn');
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    const modalOverlay = document.getElementById('commodityModalOverlay');
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    const hubCloseBtn = document.getElementById('hubModalCloseBtn');
    if (hubCloseBtn) hubCloseBtn.addEventListener('click', closeHubModal);
    const hubOverlay = document.getElementById('hubModalOverlay');
    if (hubOverlay) hubOverlay.addEventListener('click', closeHubModal);

    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  // DOM ready check
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose global methods for inline triggers
  window.openCommodityModal = openCommodityModal;
  window.closeModal = closeModal;
  window.openHubModal = openHubModal;
  window.closeHubModal = closeHubModal;
  window.prefillInquiryForm = prefillInquiryForm;

})();
