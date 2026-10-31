/**
 * SIMHA Group — Official Company Directory Data
 * Source of truth for group directory, regional hubs, and portfolio.
 * 21 Confirmed official group companies coordinated from Dubai HQ.
 */
const SIMHA_COMPANIES = [
  {
    id: "uae-investments",
    slug: "simha-investments-llc-uae",
    name: "Simha Investments L.L.C",
    country: "U.A.E",
    region: "United Arab Emirates",
    city: "Dubai",
    segment: "Investment / Equity",
    role: "Parent Investment & Corporate Holding",
    description: "Group parent entity and strategic investment holding company coordinating global operations, treasury, and capital allocation across all international establishments."
  },
  {
    id: "uae-trading",
    slug: "simha-general-trading-llc-uae",
    name: "Simha General Trading L.L.C",
    country: "U.A.E",
    region: "United Arab Emirates",
    city: "Dubai",
    segment: "Trading & International Commerce",
    role: "Global Trading Hub",
    description: "Central commercial trading arm managing high-volume cross-border import and export flows, commodities distribution, and international trade finance documentation."
  },
  {
    id: "uae-metals",
    slug: "simha-metals-minerals-trading-fzc-uae",
    name: "Simha Metals & Minerals Trading FZC",
    country: "U.A.E",
    region: "United Arab Emirates",
    city: "Dubai / Sharjah",
    segment: "Metals, Minerals & Bullion",
    role: "Metals Sourcing & Offtake",
    description: "Free zone enterprise specializing in physical trading of copper ore, iron ore, industrial metals, and smelting contracts connecting African and Asian mines."
  },
  {
    id: "uae-bullion",
    slug: "simha-bullion-trading-uae",
    name: "Simha Bullion Trading",
    country: "U.A.E",
    region: "United Arab Emirates",
    city: "Dubai",
    segment: "Metals, Minerals & Bullion",
    role: "Precious Metals & Bullion",
    description: "Physical bullion trading, institutional precious metals clearing, and Loco Dubai wholesale allocation adhering to UAE Good Delivery benchmarks."
  },
  {
    id: "uae-infobiz",
    slug: "simha-infobiz-llc-uae",
    name: "Simha Infobiz LLC",
    country: "U.A.E",
    region: "United Arab Emirates",
    city: "Dubai",
    segment: "Technology / Infobiz",
    role: "Enterprise Tech & Cloud",
    description: "Regional technology solutions provider delivering enterprise cloud infrastructure, cybersecurity SOC monitoring, and AI/ML predictive analytics."
  },
  {
    id: "uae-equity",
    slug: "simha-equity-investment-llc-uae",
    name: "Simha Equity Investment LLC",
    country: "U.A.E",
    region: "United Arab Emirates",
    city: "Dubai",
    segment: "Investment / Equity",
    role: "Venture & Growth Capital",
    description: "Private equity vehicle taking strategic minority and majority stakes in high-growth companies across logistics, agro-processing, and industrial tech."
  },
  {
    id: "uae-hr",
    slug: "simha-vantage-human-resources-consultancies-llc-uae",
    name: "Simha Vantage Human Resources Consultancies LLC",
    country: "U.A.E",
    region: "United Arab Emirates",
    city: "Dubai",
    segment: "Human Resources",
    role: "Global Talent & Workforce",
    description: "Executive talent acquisition, specialized engineering recruitment, and cross-border HR advisory for large-scale mining, trade, and infrastructure operations."
  },
  {
    id: "india-international",
    slug: "simha-international-private-limited-india",
    name: "Simha International Private Limited",
    country: "India",
    region: "India",
    city: "Ahmedabad / Mumbai",
    segment: "Trading & International Commerce",
    role: "South Asia Commodities Hub",
    description: "Major South Asian trading conduit managing grain exports, iron ore procurement (62% Fe), and bilateral commodity corridors between India, Africa, and the Middle East."
  },
  {
    id: "india-logistics",
    slug: "simha-logistics-private-limited-india",
    name: "Simha Logistics Private Limited",
    country: "India",
    region: "India",
    city: "Kandla / Mumbai",
    segment: "Logistics",
    role: "Port Logistics & Freight",
    description: "Multimodal logistics, customs house brokerage, freight forwarding, and bulk cargo handling across principal western Indian ports."
  },
  {
    id: "india-infobiz",
    slug: "simha-infobiz-private-limited-india",
    name: "Simha Infobiz Private Limited",
    country: "India",
    region: "India",
    city: "Ahmedabad / Bengaluru",
    segment: "Technology / Infobiz",
    role: "Software Engineering & R&D",
    description: "Technology development center engineering enterprise ERP systems, supply chain tracking software, and automated trade execution platforms."
  },
  {
    id: "zambia-limited",
    slug: "simha-zambia-limited-zambia",
    name: "Simha Zambia Limited",
    country: "Zambia",
    region: "Africa",
    city: "Lusaka / Copperbelt",
    segment: "Trading & International Commerce",
    role: "Copper Mining & Sourcing",
    description: "Direct concession operations and offtake management across the Zambian Copperbelt, securing high-grade copper ore (20–35% Cu) with SGS inspection."
  },
  {
    id: "congo-drc",
    slug: "simha-drc-sarl-congo",
    name: "Simha DRC SARL",
    country: "Congo",
    region: "Africa",
    city: "Lubumbashi / Kolwezi",
    segment: "Trading & International Commerce",
    role: "DRC Mineral Concessions",
    description: "Contract mining operations, primary crushing, and export compliance for copper and cobalt ores, ensuring conflict-free chain of custody and OECD alignment."
  },
  {
    id: "rwanda-limited",
    slug: "simha-rwanda-limited-rwanda",
    name: "Simha Rwanda Limited",
    country: "Rwanda",
    region: "Africa",
    city: "Kigali",
    segment: "Trading & International Commerce",
    role: "East Africa Agri Hub",
    description: "Smallholder cooperative aggregation, grain conditioning, and export logistics for non-GMO soybeans and pulses across the Great Lakes region."
  },
  {
    id: "ghana-limited",
    slug: "simha-ghana-limited-ghana",
    name: "Simha Ghana Limited",
    country: "Ghana",
    region: "Africa",
    city: "Accra / Tema",
    segment: "Trading & International Commerce",
    role: "West Africa Gateway",
    description: "Commodity distribution, bonded port warehousing at Tema, and trade corridor logistics connecting Sahelian landlocked states with maritime routes."
  },
  {
    id: "cameroon-limited",
    slug: "simha-cameroon-limited-cameroon",
    name: "Simha Cameroon Limited",
    country: "Cameroon",
    region: "Africa",
    city: "Douala",
    segment: "Trading & International Commerce",
    role: "Central Africa Commerce",
    description: "Agricultural commodity procurement, timber and raw materials trade, and port clearance operations serving the CEMAC economic zone."
  },
  {
    id: "usa-global-inc",
    slug: "simha-global-inc-usa",
    name: "Simha Global Inc",
    country: "U.S.A",
    region: "United States of America",
    city: "New York / Delaware",
    segment: "Investment / Equity",
    role: "Americas Trade Finance",
    description: "North American financial structuring arm managing institutional investor relations, structured letters of credit, and transatlantic commodity syndication."
  },
  {
    id: "usa-equity",
    slug: "simha-equity-investments-llc-usa",
    name: "Simha Equity Investments LLC",
    country: "U.S.A",
    region: "United States of America",
    city: "Houston / New York",
    segment: "Investment / Equity",
    role: "Energy & Infrastructure Assets",
    description: "Direct investment vehicle targeting energy transition assets, logistics warehousing, and industrial technologies across the Americas."
  },
  {
    id: "poland-fintech",
    slug: "simha-fintech-spzoo-poland",
    name: "Simha FinTech SP.ZOO",
    country: "Poland",
    region: "Europe",
    city: "Warsaw",
    segment: "FinTech",
    role: "European Trade FinTech",
    description: "European financial technology arm developing automated invoice discounting, trade receivables financing, and digital settlement protocols for EU trade."
  },
  {
    id: "hk-trading",
    slug: "simha-international-trading-limited-hong-kong",
    name: "Simha International Trading Limited",
    country: "Hong Kong",
    region: "Asia-Pacific",
    city: "Hong Kong",
    segment: "Trading & International Commerce",
    role: "Asian Treasury & Trade",
    description: "Offshore trade finance, multicurrency treasury operations, and maritime freight scheduling connecting Chinese industrial buyers with global resource nodes."
  },
  {
    id: "china-trading",
    slug: "simha-international-trading-co-limited-china",
    name: "Simha International Trading Co Limited",
    country: "China",
    region: "Asia-Pacific",
    city: "Shanghai / Guangzhou",
    segment: "Trading & International Commerce",
    role: "Procurement & Smelter Contracts",
    description: "Industrial equipment sourcing, direct smelter offtake coordination for copper and iron ore, and bilateral Sino-African commodity transactions."
  },
  {
    id: "singapore-equity",
    slug: "simha-equity-investments-pte-singapore",
    name: "Simha Equity Investments PTE",
    country: "Singapore",
    region: "Asia-Pacific",
    city: "Singapore",
    segment: "Investment / Equity",
    role: "Southeast Asia Hub",
    description: "Regional commodity clearing, refined oil product bunkering contracts, and equity investments across high-yield Southeast Asian supply chains."
  }
];

const SIMHA_REGIONS = [
  "United Arab Emirates",
  "India",
  "Africa",
  "United States of America",
  "Europe",
  "Asia-Pacific"
];

const SIMHA_SEGMENTS = [
  "Trading & International Commerce",
  "Metals, Minerals & Bullion",
  "Investment / Equity",
  "Technology / Infobiz",
  "Logistics",
  "FinTech",
  "Human Resources"
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { SIMHA_COMPANIES, SIMHA_REGIONS, SIMHA_SEGMENTS };
}
