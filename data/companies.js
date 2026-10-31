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
    description: "Group parent entity and strategic investment holding company coordinating global operations, treasury, capital allocation, and statutory governance across all 21 international establishments.",
    scope: "Global Corporate Governance & Sovereign Investment",
    keyActivities: [
      "Group-wide treasury and capital allocation management",
      "Strategic cross-border equity participation and joint ventures",
      "Master compliance and OECD responsible sourcing oversight",
      "Sovereign stakeholder and institutional investor relations"
    ]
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
    description: "Central commercial trading arm managing high-volume cross-border import and export flows, commodities distribution, and international trade finance documentation.",
    scope: "Multi-Commodity Physical Clearing & Distribution",
    keyActivities: [
      "Physical commodity export and import documentation",
      "Multilateral trade contracts and letters of credit negotiation",
      "Bulk cargo scheduling and maritime logistics coordination",
      "Loco Dubai market clearing and distribution"
    ]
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
    description: "Free zone enterprise specializing in physical trading of copper ore, iron ore, industrial metals, and smelting contracts connecting African and Asian mines with global smelters.",
    scope: "Industrial Metals & Mineral Beneficiation Contracts",
    keyActivities: [
      "High-grade copper ore (20–35% Cu) offtake agreements",
      "Indian iron ore (62% Fe) marketing and blast furnace supply",
      "Independent assay coordination with SGS and Bureau Veritas",
      "Pre-smelting concentration and supply chain financing"
    ]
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
    description: "Physical bullion trading, institutional precious metals clearing, and Loco Dubai wholesale allocation adhering to UAE Good Delivery benchmarks.",
    scope: "Institutional Bullion Clearing & Good Delivery",
    keyActivities: [
      "Investment-grade gold and silver bar wholesale allocations",
      "Loco Dubai physical clearing and institutional settlement",
      "Strict AML/CFT compliance and OECD Annex II due diligence",
      "Secure armored transport and vaulting logistics"
    ]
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
    description: "Regional technology solutions provider delivering enterprise cloud infrastructure, cybersecurity SOC monitoring, and AI/ML predictive analytics for enterprise trade operations.",
    scope: "Enterprise Infrastructure & Cyber Defense",
    keyActivities: [
      "Hybrid multi-cloud engineering across AWS, Azure, and GCP",
      "24/7 managed Security Operations Center (SOC) defense",
      "Commodity supply chain traceability and ERP integrations",
      "Predictive AI modeling for freight route and price risk"
    ]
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
    description: "Private equity vehicle taking strategic minority and majority stakes in high-growth companies across logistics, agro-processing, fintech, and industrial tech.",
    scope: "Direct Asset Participation & Private Equity",
    keyActivities: [
      "Growth capital for agro-processing and cold chain assets",
      "Direct equity participation in mining beneficiation plants",
      "Syndicated co-investments in supply chain infrastructure",
      "Portfolio risk management and exit optimization"
    ]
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
    description: "Executive talent acquisition, specialized engineering recruitment, and cross-border HR advisory for large-scale mining, trade, and infrastructure operations.",
    scope: "Workforce Mobility & Industrial Talent Advisory",
    keyActivities: [
      "Specialized mining engineers and metallurgists deployment",
      "Commodity trading desk executive search and talent placement",
      "Cross-border labor compliance across emerging markets",
      "Organizational restructuring for international entities"
    ]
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
    description: "Major South Asian trading conduit managing grain exports, iron ore procurement (62% Fe), and bilateral commodity corridors between India, Africa, and the Middle East.",
    scope: "Indian Commodities Origin & Port Transit",
    keyActivities: [
      "Bulk export of milling wheat and non-GMO soybeans",
      "Iron ore lump and fines (62% Fe) procurement for blast furnaces",
      "Phytosanitary inspection and government export clearance",
      "Port loading operations at western Indian maritime terminals"
    ]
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
    description: "Multimodal logistics, customs house brokerage, freight forwarding, and bulk cargo handling across principal western Indian ports.",
    scope: "Multimodal Freight & Customs Clearance",
    keyActivities: [
      "Customs house brokerage (CHA) for bulk and container shipments",
      "Port handling and vessel stevedoring coordination",
      "Inland rail and road container freight corridors",
      "Bonded port warehousing and cargo consolidation"
    ]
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
    description: "Technology development center engineering enterprise ERP systems, supply chain tracking software, and automated trade execution platforms.",
    scope: "Digital Platform Engineering & Trade Software",
    keyActivities: [
      "Enterprise commodity ERP and trade execution development",
      "Real-time shipment tracking and digital telemetry systems",
      "Custom analytical dashboard engineering for dealing desks",
      "Automated document generation and validation pipelines"
    ]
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
    description: "Direct concession operations and offtake management across the Zambian Copperbelt, securing high-grade copper ore (20–35% Cu) with SGS inspection.",
    scope: "Central African Copper Sourcing & Transport",
    keyActivities: [
      "Concession offtake agreements with established Copperbelt producers",
      "Primary quality assaying with international inspection agencies",
      "Export documentation and cross-border transport to coastal ports",
      "Community partnership and responsible environmental stewardship"
    ]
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
    description: "Contract mining operations, primary crushing, and export compliance for copper and cobalt ores, ensuring conflict-free chain of custody and OECD alignment.",
    scope: "Katanga Concession Mining & Traceability",
    keyActivities: [
      "Contract mining operations management and heavy equipment supply",
      "On-site mineral sorting, crushing, and high-grade concentration",
      "OECD Annex II conflict-free due diligence and ICGLR certification",
      "Corridor transport routing through Dar es Salaam and Durban"
    ]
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
    description: "Smallholder cooperative aggregation, grain conditioning, and export logistics for non-GMO soybeans and pulses across the Great Lakes region.",
    scope: "Great Lakes Agro-Aggregation & Conditioning",
    keyActivities: [
      "Direct partnerships with farmer cooperatives in Rwanda and Uganda",
      "Modern cleaning, optical sorting, and moisture conditioning",
      "Non-GMO certification and organic batch documentation",
      "East African Community regional trade corridor logistics"
    ]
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
    description: "Commodity distribution, bonded port warehousing at Tema, and trade corridor logistics connecting Sahelian landlocked states with maritime routes.",
    scope: "West African Maritime Gateway & Transit Hub",
    keyActivities: [
      "Bonded warehousing and bulk storage at the Port of Tema",
      "Transit cargo forwarding for Burkina Faso, Mali, and Niger",
      "Agricultural commodity and building material distribution",
      "Customs clearing and ECOWAS trade documentation"
    ]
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
    description: "Agricultural commodity procurement, raw materials trade, and port clearance operations serving Cameroon and the CEMAC economic zone.",
    scope: "CEMAC Regional Trade & Logistics Clearing",
    keyActivities: [
      "Commodity distribution and timber/mineral logistics in Douala",
      "Cross-border transit trade serving Chad and Central African Republic",
      "Maritime port agency and freight handling operations",
      "Bilateral trade financing for regional industrial buyers"
    ]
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
    description: "North American financial structuring arm managing institutional investor relations, structured letters of credit, and transatlantic commodity syndication.",
    scope: "Americas Treasury & Institutional Syndication",
    keyActivities: [
      "Transatlantic commodity trade finance and banking syndication",
      "Institutional investor relations and private placement structuring",
      "North American industrial buyer relationships for crude and copper",
      "Corporate treasury and cross-border currency hedging"
    ]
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
    description: "Direct investment vehicle targeting energy transition assets, logistics warehousing, and industrial technologies across the Americas.",
    scope: "Direct Asset Participation in Americas",
    keyActivities: [
      "Equity co-investment in port logistics and cold storage hubs",
      "Participation in transitional energy and petrochemical assets",
      "Venture investments in supply chain logistics software",
      "Transatlantic asset due diligence and governance"
    ]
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
    description: "European financial technology arm developing automated invoice discounting, trade receivables financing, and digital settlement protocols for EU trade.",
    scope: "European Digital Trade Settlement & FinTech",
    keyActivities: [
      "Automated cross-border trade receivables discounting platform",
      "Algorithmic credit risk modeling for international buyers",
      "EU regulatory compliance and digital KYC/AML verification",
      "Integration with European banking clearing networks"
    ]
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
    description: "Offshore trade finance, multicurrency treasury operations, and maritime freight scheduling connecting Chinese industrial buyers with global resource nodes.",
    scope: "Asian Offshore Treasury & Freight Logistics",
    keyActivities: [
      "Multicurrency trade settlements (USD, CNH, EUR, AED)",
      "Chartering and maritime scheduling for bulk cargo vessels",
      "Letters of credit issuance and discounting with Asian banks",
      "Offshore commodity trading and risk hedging"
    ]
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
    description: "Industrial equipment sourcing, direct smelter offtake coordination for copper and iron ore, and bilateral Sino-African commodity transactions.",
    scope: "China Industrial Sourcing & Smelter Offtake",
    keyActivities: [
      "Direct long-term copper ore offtake with tier-1 Chinese smelters",
      "Iron ore delivery scheduling and port customs clearance",
      "Industrial mining and agro-processing equipment procurement",
      "Bilateral trade liaison for African and Middle Eastern projects"
    ]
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
    description: "Regional commodity clearing, refined oil product bunkering contracts, and equity investments across high-yield Southeast Asian supply chains.",
    scope: "Southeast Asian Clearing & Petrochemical Offtake",
    keyActivities: [
      "Marine bunkering contracts at the Port of Singapore hub",
      "Southeast Asian agricultural and energy commodity clearing",
      "Strategic investments in regional maritime and logistics assets",
      "Treasury coordination with ASEAN institutional banking partners"
    ]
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

module.exports = {
  SIMHA_COMPANIES,
  SIMHA_REGIONS,
  SIMHA_SEGMENTS
};
