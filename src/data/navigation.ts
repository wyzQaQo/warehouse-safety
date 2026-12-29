export const navLinks = [
  { key: "amr", label: "AMR/AGV POLYMER", href: "/products?category=amr-agv-corridor" },
  { key: "rack", label: "RACK PROTECTOR", href: "/products?category=rack-protector" },
  { key: "barrier", label: "WAREHOUSE BARRIER", href: "/products?category=warehouse-barrier" },
  { key: "bollard", label: "SAFETY BOLLARD", href: "/products?category=safety-bollard" },
  { key: "resources", label: "GUIDES", href: "/resources" },
  { key: "about", label: "ABOUT", href: "/about" },
  { key: "contact", label: "CONTACT", href: "/contact" },
] as const;

export const companyInfo = {
  name: "AEGIS INDUSTRIAL SAFETY",
  shortName: "AEGIS",
  domain: "100guards.com",
  siteUrl: "https://100guards.com",
  tagline: "AMR/AGV Polymer · Rack Protector · Warehouse Barrier · Safety Bollard",
  phone: "+1 (786) 408-2951",
  phoneHref: "tel:+17864082951",
  email: "sales@100guards.com",
  emailHref: "mailto:sales@100guards.com",
  whatsapp: "+1 (786) 408-2951",
  whatsappHref: "https://wa.me/17864082951",
  address: "Hangzhou Bay Industrial Zone, Zhejiang, China — Export Engineering Desk (US / EU / Global DDP)",
  certifications: ["PAS 13:2017 Reference", "OSHA 1910.176 Reference", "ANSI MH16.1 Reference", "ISO 9001 QMS"],
};

export const stats = [
  { value: 23, suffix: " kJ", label: "Peak Glancing Impact Ref." },
  { value: -40, suffix: "°C", label: "Cold-Chain Polymer Rating" },
  { value: 4, suffix: "", label: "Engineering Languages" },
  { value: 24, suffix: " h", label: "RFQ Engineering Response" },
];

export const certifications = [
  { name: "BSI PAS 13:2017", description: "Workplace Safety Barrier Impact Test Reference" },
  { name: "OSHA 1910.176", description: "Handling Materials & Storage Rack Protection Guidance" },
  { name: "ANSI MH16.1", description: "Industrial Steel Storage Racks Reference" },
  { name: "ASTM A123", description: "Hot-Dip Galvanized Zinc Coating Reference" },
  { name: "ISO 4892", description: "Polymer UV Weathering Evaluation Reference" },
  { name: "ISO 9001 QMS", description: "Documented Quality Control & Material Traceability" },
];
