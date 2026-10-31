/**
 * SIMHA GLOBAL — Products & Services Portfolio
 * Sourced directly from official simhaglobal.com specifications.
 * ZERO raw commodity prices published.
 * Contains technical specifications, laboratory assays, origins,
 * minimum order quantities (MOQ), and commercial Incoterms.
 */

const COMMODITIES = [
  {
    slug: "copper-ore",
    title: "Copper Ore (High Grade)",
    category: "Metals & Minerals",
    badge: "Base Metals",
    origin: "Zambia & Democratic Republic of Congo (DRC)",
    overview: "High-grade commercial copper ore (20% to 35% Cu) sourced directly from established mining concessions in the Central African Copperbelt. Clean mineralogy, low deleterious impurities, accompanied by independent assay verification from SGS and Bureau Veritas.",
    specs: [
      { label: "Grade Basis", value: "20.0% – 35.0% Cu" },
      { label: "Moisture Content", value: "< 8.0% Max" },
      { label: "Primary Mineralogy", value: "Chalcopyrite / Bornite / Malachite" },
      { label: "Deleterious (As / Bi)", value: "< 0.05% Combined" },
      { label: "Minimum Order (MOQ)", value: "500 Metric Tons (MT)" },
      { label: "Monthly Capacity", value: "5,000 – 15,000 MT" },
      { label: "Inspection Authority", value: "SGS / Bureau Veritas Certified" },
      { label: "Standard Incoterms", value: "FOB Dar es Salaam / Durban / CIF Global" },
      { label: "Documentation", value: "Certificate of Origin, Form ICGLR, Commercial Invoice" }
    ],
    rfqSubject: "Copper Ore 20-35% Allocation Request"
  },
  {
    slug: "iron-ore",
    title: "Iron Ore (Blast Furnace / DRI 62% Fe)",
    category: "Metals & Minerals",
    badge: "Ferrous Metals",
    origin: "India",
    overview: "Premium high-grade Indian iron ore with 62% Iron (Fe) content, optimized for blast furnace charging and Direct Reduced Iron (DRI) pelletization with minimal alumina and silica penalties.",
    specs: [
      { label: "Fe Content Basis", value: "62.0% Fe Basis (61.5% Min)" },
      { label: "Silica (SiO₂)", value: "< 4.50%" },
      { label: "Alumina (Al₂O₃)", value: "< 2.80%" },
      { label: "Phosphorus (P)", value: "< 0.06% Max" },
      { label: "Physical Sizing", value: "10 – 30 mm Lump / -10 mm Fines" },
      { label: "Minimum Order (MOQ)", value: "1,000 Metric Tons (MT)" },
      { label: "Inspection Authority", value: "SGS India Inspection Services" },
      { label: "Standard Incoterms", value: "FOB Kandla / Mundra / CIF Global" }
    ],
    rfqSubject: "Iron Ore 62% Fe Allocation Inquiry"
  },
  {
    slug: "soybeans",
    title: "Non-GMO & Certified Soybeans",
    category: "Agriculture",
    badge: "Grain & Oilseeds",
    origin: "India & East Africa (Tanzania, Uganda, Rwanda)",
    overview: "High-protein non-GMO soybeans cultivated under contract farming cooperative agreements. Rigorous quality separation, farm-to-port traceability, and certified food/crush standards.",
    specs: [
      { label: "Protein Content", value: "36.0% – 44.0% Dry Basis" },
      { label: "Moisture Content", value: "< 12.0% – 14.0% Max" },
      { label: "Oil Content", value: "18.0% – 20.0% Min" },
      { label: "Foreign Matter", value: "< 1.5% Max" },
      { label: "GMO Status", value: "Non-GMO Verified / Conventional Feed" },
      { label: "Minimum Order (MOQ)", value: "500 Metric Tons (MT)" },
      { label: "Monthly Export", value: "Up to 10,000 MT / Month" },
      { label: "Standard Incoterms", value: "FOB / CFR Middle East, Asia, Europe" }
    ],
    rfqSubject: "Non-GMO Soybeans Bulk Allocation"
  },
  {
    slug: "premium-wheat",
    title: "Premium Milling Wheat",
    category: "Agriculture",
    badge: "Food Grains",
    origin: "India",
    overview: "High-protein milling wheat selected for industrial flour milling and bakery production. Stable falling number, clean test weight, and compliant with international phytosanitary standards.",
    specs: [
      { label: "Protein Content", value: "10.0% – 12.0% Basis" },
      { label: "Moisture Content", value: "< 12.0% Max" },
      { label: "Test Weight", value: "76.0 – 78.0 kg/hl" },
      { label: "Falling Number", value: "> 280 – 300 Seconds" },
      { label: "Gluten Content", value: "26% – 28% Wet Basis" },
      { label: "Minimum Order (MOQ)", value: "500 Metric Tons (MT)" },
      { label: "Packaging Options", value: "50 kg PP Bags / Bulk Vessel Charter" },
      { label: "Standard Incoterms", value: "FOB / CFR Destination Port" }
    ],
    rfqSubject: "Premium Milling Wheat Inquiries"
  },
  {
    slug: "crude-oil",
    title: "Crude Oil (Brent, WTI & Murban)",
    category: "Oil & Gas",
    badge: "Petroleum",
    origin: "Arabian Gulf & Africa",
    overview: "Term and spot physical crude oil parcels backed by established refinery offtake agreements. Full SGS and Intertek custody transfer inspection with shipping flexibility across VLCC and Suezmax vessels.",
    specs: [
      { label: "Crude Grades", value: "Brent Blend / WTI / Murban (UAE)" },
      { label: "API Gravity", value: "39.0° – 40.5° (Murban) / 38.0° (Brent)" },
      { label: "Sulfur Content", value: "< 0.75% (Murban) / < 0.40% (Brent)" },
      { label: "Cargo Sizing", value: "500,000 – 2,000,000 Barrels (bbl)" },
      { label: "Inspection Authority", value: "SGS / Intertek at Loading Port" },
      { label: "Delivery Options", value: "FOB / CIF Destination Terminal" },
      { label: "Settlement Instrument", value: "Irrevocable Documentary Letter of Credit" }
    ],
    rfqSubject: "Crude Oil Cargo Allocation Request"
  },
  {
    slug: "lng-refined-products",
    title: "LNG & Refined Distillates (EN590 & Jet A-1)",
    category: "Oil & Gas",
    badge: "Refined Products",
    origin: "Asia & Europe",
    overview: "Ultra-low sulfur diesel (EN590 10ppm), aviation kerosene (Jet A-1), gasoline (Mogas 95), and liquefied natural gas (LNG) accompanied by marine bunkering infrastructure at Fujairah, Singapore, and Rotterdam.",
    specs: [
      { label: "Diesel Standard", value: "EN590 10ppm Ultra-Low Sulfur Diesel" },
      { label: "Aviation Fuel", value: "Jet A-1 (DefStan 91-091 / ASTM D1655)" },
      { label: "Gasoline", value: "Mogas 95 RON Premium Unleaded" },
      { label: "LNG Delivery", value: "DES / FOB Spot & Term Contracts" },
      { label: "Bunkering Terminals", value: "Port of Fujairah, Singapore, Rotterdam" },
      { label: "Standard Delivery", value: "FOB / CIF / DAP via Pipeline or Tanker" }
    ],
    rfqSubject: "Refined Distillates & Bunkering Inquiry"
  },
  {
    slug: "cloud-data-center",
    title: "Cloud & Data Center Solutions",
    category: "Technology",
    badge: "Enterprise Infrastructure",
    origin: "Global Service (Dubai Desk Coordination)",
    overview: "Enterprise cloud migration, secure data center architecture, and managed multi-cloud services across AWS, Microsoft Azure, and Google Cloud Platform, delivering high-availability infrastructure for global operations.",
    specs: [
      { label: "Supported Platforms", value: "AWS / Microsoft Azure / Google Cloud" },
      { label: "Uptime SLA", value: "99.9% Uptime Backed by Service Credits" },
      { label: "Support Coverage", value: "24/7/365 Global Follow-the-Sun Desk" },
      { label: "Enterprise Scale", value: "50+ Enterprise Clients Served Globally" },
      { label: "Compliance Standards", value: "ISO 27001 / SOC 2 Type II Certified" },
      { label: "Service Scope", value: "Cloud Migration, Hybrid Hosting & DevOps" }
    ],
    rfqSubject: "Cloud & Data Center Enterprise Engagement"
  },
  {
    slug: "cybersecurity-ai-ml",
    title: "Cybersecurity & Enterprise AI/ML",
    category: "Technology",
    badge: "Security & Intelligence",
    origin: "Global Service (Dubai Desk Coordination)",
    overview: "24/7 Security Operations Center (SOC) monitoring, threat detection, bespoke artificial intelligence / machine learning implementations, and specialized supply chain optimization software.",
    specs: [
      { label: "SOC Incident Response", value: "< 15 Minutes to Triage & Containment" },
      { label: "Security Certifications", value: "ISO 27001 / SOC 2 Type II / UAE NCA" },
      { label: "AI/ML Workloads", value: "Predictive Pricing, Supply Routing, Risk Scoring" },
      { label: "Software Engineering", value: "Custom Enterprise ERP & Trade Portals" },
      { label: "Security Architecture", value: "Zero Trust & Endpoint Defense" },
      { label: "Consultation Model", value: "Dedicated Retainer or Project Milestone" }
    ],
    rfqSubject: "Cybersecurity & AI/ML Consultation"
  }
];

module.exports = { COMMODITIES };
