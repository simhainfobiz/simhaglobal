/**
 * Global Regional Corridors & Operating Hubs Data
 */

const REGIONAL_HUBS = [
  {
    key: "dubai",
    name: "Dubai, United Arab Emirates 🇦🇪",
    country: "United Arab Emirates",
    type: "Global Corporate Headquarters",
    lead: "Simha Global Executive Board & Treasury",
    address: "Dubai, United Arab Emirates",
    email: "hello@simhaglobal.com",
    whatsapp: "+971 58 568 9509",
    hours: "Sun – Thu: 09:00 – 18:00 GST",
    overview: "Central command hub directing global strategy, capital allocation, master commodity contracts, and risk management across all 21 group companies and 27 operating nations."
  },
  {
    key: "india",
    name: "India (South Asia Hub) 🇮🇳",
    country: "India",
    type: "Regional Operating Directorate",
    lead: "Nikunjkumar Rachhadiya — Co-Founder & MD",
    address: "Mumbai & Ahmedabad, India",
    email: "hello@simhaglobal.com",
    whatsapp: "+971 58 568 9509",
    hours: "Mon – Sat: 09:30 – 18:30 IST",
    overview: "Coordinates agricultural commodity procurement, iron ore 62% export logistics, and technology engineering via Simha International, Simha Logistics, and Simha Infobiz."
  },
  {
    key: "zambia",
    name: "Zambia (Southern Africa) 🇿🇲",
    country: "Zambia",
    type: "Mining & Commodities Concession Hub",
    lead: "Simha Zambia Limited Operations Team",
    address: "Lusaka & Copperbelt Province, Zambia",
    email: "hello@simhaglobal.com",
    whatsapp: "+971 58 568 9509",
    hours: "Mon – Fri: 08:00 – 17:00 CAT",
    overview: "Direct mining partnerships, primary copper ore extraction, grade assay sampling, and cross-border transport corridor management to Indian Ocean ports."
  },
  {
    key: "congo",
    name: "Democratic Republic of Congo 🇨🇩",
    country: "Democratic Republic of Congo",
    type: "Mineral Concession & Processing",
    lead: "Obed Muyumbe — Co-Founder & MD (Congo)",
    address: "Lubumbashi, Katanga Region, DRC",
    email: "hello@simhaglobal.com",
    whatsapp: "+971 58 568 9509",
    hours: "Mon – Fri: 08:00 – 17:00 CAT",
    overview: "Management of contract mining operations, copper and cobalt ore extraction, conflict-free mineral traceability, and OECD-compliant export certification."
  },
  {
    key: "rwanda",
    name: "Rwanda (East Africa) 🇷🇼",
    country: "Rwanda",
    type: "Agricultural Aggregation & Trade",
    lead: "Simha Rwanda Limited Regional Directorate",
    address: "Kigali, Rwanda",
    email: "hello@simhaglobal.com",
    whatsapp: "+971 58 568 9509",
    hours: "Mon – Fri: 08:30 – 17:30 EAT",
    overview: "Agricultural cooperative aggregation, grain conditioning, and export logistics for non-GMO soybeans and pulses across the East African Community."
  },
  {
    key: "ghana",
    name: "Ghana (West Africa) 🇬🇭",
    country: "Ghana",
    type: "Commodities & Port Hub",
    lead: "Simha Ghana Limited Commercial Team",
    address: "Accra & Port of Tema, Ghana",
    email: "hello@simhaglobal.com",
    whatsapp: "+971 58 568 9509",
    hours: "Mon – Fri: 08:00 – 17:00 GMT",
    overview: "Manages West African commodity marketing, bonded warehouse storage at Tema Port, and cross-border transit logistics connecting landlocked Sahelian nations."
  },
  {
    key: "cameroon",
    name: "Cameroon (Central Africa) 🇨🇲",
    country: "Cameroon",
    type: "Central African Distribution Hub",
    lead: "Mohamed Isa — Co-Founder & MD (Cameroon)",
    address: "Douala, Cameroon",
    email: "hello@simhaglobal.com",
    whatsapp: "+971 58 568 9509",
    hours: "Mon – Fri: 08:00 – 17:00 WAT",
    overview: "Regional agro-commodity marketing, raw materials procurement, and customs logistics serving Cameroon, Chad, and the CEMAC economic bloc."
  },
  {
    key: "usa",
    name: "United States of America 🇺🇸",
    country: "United States of America",
    type: "Americas Treasury & Trade Finance",
    lead: "Naresh Patel — Co-Founder & MD (USA)",
    address: "New York & Delaware, United States",
    email: "hello@simhaglobal.com",
    whatsapp: "+971 58 568 9509",
    hours: "Mon – Fri: 09:00 – 17:00 EST",
    overview: "Coordinates transatlantic trade finance, institutional banking relationships, private equity coinvestment, and American industrial offtake contracts."
  },
  {
    key: "poland",
    name: "Poland (European Union) 🇵🇱",
    country: "Poland",
    type: "European FinTech & Trade Gateway",
    lead: "Ian Ogai — Co-Founder & MD (Poland)",
    address: "Warsaw, Poland",
    email: "hello@simhaglobal.com",
    whatsapp: "+971 58 568 9509",
    hours: "Mon – Fri: 09:00 – 17:00 CET",
    overview: "Directs European Union commercial operations, digital receivables financing protocols, and trade settlement via Simha FinTech SP.ZOO."
  },
  {
    key: "china",
    name: "China (Asia Procurement) 🇨🇳",
    country: "China",
    type: "Smelter Offtake & Sourcing",
    lead: "Lanping Chen — Co-Founder & MD (China)",
    address: "Shanghai & Guangzhou, China",
    email: "hello@simhaglobal.com",
    whatsapp: "+971 58 568 9509",
    hours: "Mon – Fri: 09:00 – 18:00 CST",
    overview: "Manages major industrial smelter offtake contracts for copper and iron ore, and coordinates heavy industrial mining equipment procurement."
  },
  {
    key: "hongkong",
    name: "Hong Kong 🇭🇰",
    country: "Hong Kong",
    type: "Asia-Pacific Treasury & Freight",
    lead: "Simha International Trading Limited",
    address: "Central, Hong Kong",
    email: "hello@simhaglobal.com",
    whatsapp: "+971 58 568 9509",
    hours: "Mon – Fri: 09:00 – 18:00 HKT",
    overview: "Offshore trade finance hub, multicurrency treasury scheduling, and bulk maritime chartering connecting East Asian trade routes."
  },
  {
    key: "singapore",
    name: "Singapore 🇸🇬",
    country: "Singapore",
    type: "Southeast Asian Commodities Hub",
    lead: "Simha Equity Investments PTE",
    address: "Marina Bay Financial Centre, Singapore",
    email: "hello@simhaglobal.com",
    whatsapp: "+971 58 568 9509",
    hours: "Mon – Fri: 09:00 – 18:00 SGT",
    overview: "Regional commodity clearing, refined oil product bunkering contracts, and equity investments across high-yield Southeast Asian supply chains."
  }
];

module.exports = { REGIONAL_HUBS };
