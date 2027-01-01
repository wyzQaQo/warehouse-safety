import type { Locale } from "@/lib/i18n";

export interface SiteDictionary {
  nav: {
    amr: string;
    rack: string;
    barrier: string;
    bollard: string;
    resources: string;
    about: string;
    contact: string;
    requestQuote: string;
    menuAria: string;
    langSwitchAria: string;
    logoAlt: string;
  };
  popover: {
    triggerLabel: string;
    triggerSub: string;
    badge: string;
    title: string;
    subtitle: string;
    emailBtn: string;
    whatsappBtn: string;
    rfqBtn: string;
    responseNote: string;
    closeAria: string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    contactTitle: string;
    standardsTitle: string;
    privacyLabel: string;
    termsLabel: string;
    rights: string;
    directDesk: string;
  };
  stats: { value: string; label: string }[];
  home: {
    heroBadge: string;
    heroLine1: string;
    heroHighlight: string;
    heroLine3: string;
    heroDesc: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    heroStatusLabel: string;
    heroStatusValue: string;
    heroZoneLabel: string;
    heroZoneValue: string;
    heroImageAlt: string;
    blueOceanBadge: string;
    blueOceanTitle: string;
    blueOceanDesc: string;
    blueOceanCta: string;
    linesBadge: string;
    linesTitle1: string;
    linesTitle2: string;
    linesDesc: string;
    viewAllLine: string;
    viewProduct: string;
    whyBadge: string;
    whyTitle1: string;
    whyTitle2: string;
    features: { code: string; title: string; desc: string }[];
    segmentsBadge: string;
    segmentsTitle1: string;
    segmentsTitle2: string;
    segmentsDesc: string;
    challengesLabel: string;
    processBadge: string;
    processTitle1: string;
    processTitle2: string;
    processDesc: string;
    processCta: string;
    reasons: { title: string; desc: string }[];
    ctaBadge: string;
    ctaTitle1: string;
    ctaTitle2: string;
    ctaTitle3: string;
    ctaDesc: string;
    ctaBtn: string;
  };
  productsPage: {
    badge: string;
    h1: string;
    subtitle: string;
    allTab: string;
    blueOceanTag: string;
    applicationsLabel: string;
    requestQuote: string;
    viewDetails: string;
    emptyTitle: string;
    emptySubtitle: string;
    specBadge: string;
    specTitle: string;
    specColLabel: string;
    specFootnote: string;
    priceBadge: string;
    priceTitle: string;
    priceIntro: string;
    faqBadge: string;
    faqTitle: string;
    customBadge: string;
    customTitle1: string;
    customTitle2: string;
    customDesc: string;
    customCta: string;
  };
  productDetail: {
    breadcrumbHome: string;
    breadcrumbProducts: string;
    blueOceanPill: string;
    standardLabel: string;
    specsTitle: string;
    applicationsTitle: string;
    mountingTitle: string;
    requestQuoteBtn: string;
    whatsappBtn: string;
    emailBtn: string;
    relatedTitle: string;
    backToCatalog: string;
  };
  about: {
    badge: string;
    h1: string;
    subtitle: string;
    engineeringBadge: string;
    engineeringTitle1: string;
    engineeringTitle2: string;
    engineeringDesc: string;
    capabilities: string[];
    facilityImgAlt: string;
    standardsBadge: string;
    industriesBadge: string;
    industries: string[];
    solutionsBadge: string;
    faqBadge: string;
    faqTitle1: string;
    faqTitle2: string;
  };
  contact: {
    badge: string;
    h1: string;
    subtitle: string;
    invalidBanner: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    productLabel: string;
    productDefault: string;
    productCustom: string;
    qtyLabel: string;
    qtyPlaceholder: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    submitBtn: string;
    successBadge: string;
    successTitle1: string;
    successTitle2: string;
    successDesc: string;
    successActionEmail: string;
    successActionWa: string;
    directContactTitle: string;
    deskTitle: string;
    originLine: string;
    hoursTitle: string;
    hoursLines: string[];
    waCardTitle: string;
    waCardSub: string;
    browseLinesBadge: string;
    faqBadge: string;
    faqTitle1: string;
    faqTitle2: string;
    faqs: { q: string; a: string }[];
  };
  resources: {
    badge: string;
    h1Part1: string;
    h1Part2: string;
    subtitle: string;
    guides: {
      tag: string;
      title: string;
      summary: string;
      bullets: string[];
      note: string;
    }[];
    ctaProducts: string;
    ctaQuote: string;
    ctaAbout: string;
  };
  legal: {
    privacyBadge: string;
    privacyTitle: string;
    privacyUpdated: string;
    privacySections: { heading: string; body: string }[];
    termsBadge: string;
    termsTitle: string;
    termsUpdated: string;
    termsSections: { heading: string; body: string }[];
  };
}

export const TRANSLATIONS: Record<Locale, SiteDictionary> = {
  en: {
    nav: {
      amr: "AMR/AGV POLYMER",
      rack: "RACK PROTECTOR",
      barrier: "WAREHOUSE BARRIER",
      bollard: "SAFETY BOLLARD",
      resources: "GUIDES",
      about: "ABOUT",
      contact: "CONTACT",
      requestQuote: "REQUEST QUOTE",
      menuAria: "Toggle navigation menu",
      langSwitchAria: "Select site language",
      logoAlt: "AEGIS Industrial Safety logo",
    },
    popover: {
      triggerLabel: "QUICK RFQ",
      triggerSub: "24h Desk",
      badge: "DIRECT ENGINEERING DESK",
      title: "Need a Quote or CAD Check?",
      subtitle: "Reach our warehouse protection engineers directly for rack guards, AMR/AGV polymer barriers, and anchor specs.",
      emailBtn: "Email sales@100guards.com",
      whatsappBtn: "WhatsApp +1 (786) 408-2951",
      rfqBtn: "Open Full RFQ Form",
      responseNote: "Typical engineering response within 24 business hours.",
      closeAria: "Close quick inquiry card",
    },
    footer: {
      tagline: "AMR/AGV memory-polymer guardrails, Q345 steel rack protectors, modular barriers, and PE100 safety bollards for global warehouses.",
      navTitle: "NAVIGATION",
      contactTitle: "DIRECT CONTACT",
      standardsTitle: "ENGINEERING REFERENCES",
      privacyLabel: "PRIVACY POLICY",
      termsLabel: "TERMS & LEGAL NOTICE",
      rights: "ALL RIGHTS RESERVED.",
      directDesk: "Export Engineering Desk — US / EU / Global FOB, CIF & DDP",
    },
    stats: [
      { value: "9.2–20 kJ", label: "PAS 13 Impact Energy Band" },
      { value: "-40°C", label: "Cold-Chain Polymer Rating" },
      { value: "4 Lines", label: "AMR · Rack · Barrier · Bollard" },
      { value: "24 h", label: "Engineering RFQ Response" },
    ],
    home: {
      heroBadge: "INDUSTRIAL WAREHOUSE PROTECTION",
      heroLine1: "AMR POLYMER &",
      heroHighlight: "RACK PROTECTOR",
      heroLine3: "WAREHOUSE SAFETY SYSTEMS",
      heroDesc:
        "Memory-polymer AMR/AGV corridor guardrails, Q345 structural steel rack protectors, modular crash barriers, and PE100 safety bollards engineered to PAS 13 and OSHA 1910.176 references.",
      heroCtaPrimary: "GET ENGINEERING QUOTE",
      heroCtaSecondary: "EXPLORE 4 PRODUCT LINES",
      heroStatusLabel: "ENGINEERING STANDARDS",
      heroStatusValue: "PAS 13 · OSHA 1910.176 · ANSI MH16.1",
      heroZoneLabel: "BLUE-OCEAN LINE",
      heroZoneValue: "AMR/AGV MEMORY-POLYMER READY",
      heroImageAlt: "Flexible memory-polymer safety guardrail protecting an automated industrial warehouse corridor",
      blueOceanBadge: "NEW SPECIALIST LINE · AUTOMATED LOGISTICS",
      blueOceanTitle: "AMR/AGV Corridor Memory-Polymer Guardrails & Elastic Bollards",
      blueOceanDesc:
        "Purpose-built for Goods-to-Person robotics and autonomous fulfillment centers: 9.2–16.4 kJ PAS 13 energy absorption, LiDAR-clear rail heights, >95% elastic rebound, and up to 80% lower floor-anchor shear force to protect precision QR/SLAM concrete slabs.",
      blueOceanCta: "VIEW AMR/AGV POLYMER SPECS",
      linesBadge: "FOUR CORE PROTECTION LINES",
      linesTitle1: "FOUR LINES.",
      linesTitle2: "COMPLETE FACILITY DEFENSE.",
      linesDesc:
        "From autonomous AMR corridors to high-bay pallet racking, loading docks, and -40°C cold-chain freezers — compare engineering specs and anchor requirements across every zone.",
      viewAllLine: "EXPLORE LINE",
      viewProduct: "SPECS & CAD",
      whyBadge: "ENGINEERING FUNDAMENTALS",
      whyTitle1: "BUILT FOR REAL",
      whyTitle2: "WAREHOUSE IMPACTS",
      features: [
        {
          code: "01",
          title: "FLOOR-PROTECTING POLYMER FLEX",
          desc: "Memory-polymer elastomers absorb kinetic energy along the rail and internal post core, reducing M16 anchor pull-out on laser-leveled concrete slabs.",
        },
        {
          code: "02",
          title: "Q345 STEEL & ASTM A123 FINISH",
          desc: "6–12 mm structural steel column guards and 100 x 100 x 5 mm modular barriers finished with hot-dip galvanizing or RAL 1021 powder coat.",
        },
        {
          code: "03",
          title: "BOLT-ON & NO-DRILL DEPLOYMENT",
          desc: "Modular bolt-together rails and clip-on PE100 rack sleeves install between shifts without welding, hot-work permits, or rack disassembly.",
        },
        {
          code: "04",
          title: "COLD-CHAIN & CUSTOM RAL OEM",
          desc: "Virgin PE100 polymer stays impact-resilient down to -40°C. Custom bay lengths, gate widths, and corporate RAL colors available per CAD layout.",
        },
      ],
      segmentsBadge: "APPLICATION ENVIRONMENTS",
      segmentsTitle1: "ENGINEERED FOR",
      segmentsTitle2: "YOUR FACILITY TYPE",
      segmentsDesc:
        "Different warehouse zones carry different impact energy, sensor clearance, and temperature constraints. Match steel and memory-polymer systems to each zone.",
      challengesLabel: "OPERATIONAL CHALLENGES",
      processBadge: "DIRECT MANUFACTURING WORKFLOW",
      processTitle1: "HOW GLOBAL TEAMS",
      processTitle2: "SPECIFY WITH AEGIS",
      processDesc:
        "Send your aisle counts, AMR layout, or rack upright profile. Our export engineering desk prepares a complete bill of materials, anchor kit count, and container-optimized shipping quote.",
      processCta: "START CAD & QUOTE REVIEW",
      reasons: [
        {
          title: "IN-HOUSE STEEL & POLYMER PRODUCTION",
          desc: "CNC laser cutting, robotic welding, hot-dip galvanizing, powder coating, and virgin PE100/MDPE polymer molding under ISO 9001 quality traceability.",
        },
        {
          title: "PAS 13 & OSHA REFERENCE DOCUMENTATION",
          desc: "Clear engineering datasheets covering impact energy references (kJ / lbs), deflection clearance, concrete slab minimums, and M16 anchor spacing.",
        },
        {
          title: "48-HOUR CAD LAYOUT & BOM CHECK",
          desc: "Share your PDF or DWG warehouse drawing to verify AMR LiDAR rail elevations, rack upright clearances, and self-closing pedestrian gate placement.",
        },
        {
          title: "GLOBAL FCL / LCL & DDP EXPORT",
          desc: "Container-optimized crating shipped from Ningbo and Shanghai under FOB, CIF, or DDP terms to North America, Europe, and international hubs.",
        },
      ],
      ctaBadge: "INITIATE RFQ",
      ctaTitle1: "READY TO",
      ctaTitle2: "PROTECT YOUR",
      ctaTitle3: "WAREHOUSE ZONES?",
      ctaDesc:
        "Send your rack counts, AMR corridor meters, or CAD floor plan. Receive an itemized quote, anchor spec, and lead time within 24 hours.",
      ctaBtn: "REQUEST ENGINEERING REVIEW",
    },
    productsPage: {
      badge: "INDUSTRIAL PRODUCT CATALOG",
      h1: "AMR Polymer Barriers, Rack Protectors & Safety Bollards",
      subtitle:
        "Compare all four warehouse collision protection lines with PAS 13 energy references, anchor specs, and cold-chain temperature ratings.",
      allTab: "ALL PRODUCTS",
      blueOceanTag: "AMR/AGV BLUE OCEAN",
      applicationsLabel: "TYPICAL APPLICATIONS",
      requestQuote: "REQUEST QUOTE",
      viewDetails: "VIEW FULL SPECS",
      emptyTitle: "NO PRODUCTS IN THIS FILTER",
      emptySubtitle: "Select another protection line above to view specifications.",
      specBadge: "SIDE-BY-SIDE COMPARISON",
      specTitle: "AMR Polymer, Rack Protectors, Barriers & Bollards Compared",
      specColLabel: "Parameter",
      specFootnote:
        "Representative engineering specifications drawn from standard AEGIS configurations. Confirm exact deflection clearance and slab anchor requirements with our engineers prior to ordering.",
      priceBadge: "MARKET PRICE BENCHMARK",
      priceTitle: "Observed Distributor Price Reference (Non-Quote Benchmark)",
      priceIntro:
        "Public distributor price ranges observed for warehouse protection equipment. AEGIS supplies factory-direct project quotes scaled by specification and volume.",
      faqBadge: "ENGINEERING & COMPLIANCE FAQ",
      faqTitle: "Standards, Energy Ratings & Material Selection Questions",
      customBadge: "CUSTOM FABRICATION & OEM",
      customTitle1: "NEED CUSTOM",
      customTitle2: "CORRIDOR OR RACK SIZES?",
      customDesc:
        "Send us your warehouse CAD layout, AMR chassis dimensions, or rack upright profile. We customize rail heights, corner angles, and RAL finishes.",
      customCta: "CONTACT ENGINEERING DESK",
    },
    productDetail: {
      breadcrumbHome: "Home",
      breadcrumbProducts: "Products",
      blueOceanPill: "AMR/AGV SPECIALIST SERIES",
      standardLabel: "REFERENCE STANDARD",
      specsTitle: "TECHNICAL SPECIFICATIONS",
      applicationsTitle: "RECOMMENDED APPLICATIONS",
      mountingTitle: "INSTALLATION & ANCHORING NOTES",
      requestQuoteBtn: "REQUEST QUOTE FOR THIS SKU",
      whatsappBtn: "ASK VIA WHATSAPP",
      emailBtn: "EMAIL ENGINEERING DESK",
      relatedTitle: "RELATED PROTECTION SYSTEMS",
      backToCatalog: "BACK TO FULL CATALOG",
    },
    about: {
      badge: "ABOUT AEGIS INDUSTRIAL SAFETY",
      h1: "Warehouse Collision Protection Manufacturer & Export Engineering Desk",
      subtitle:
        "Dedicated to Q345 structural steel rack guards, modular crash barriers, PE100 flexible bollards, and memory-polymer AMR/AGV corridor protection for global distribution hubs.",
      engineeringBadge: "FABRICATION & QUALITY CONTROL",
      engineeringTitle1: "INTEGRATED STEEL &",
      engineeringTitle2: "POLYMER ENGINEERING",
      engineeringDesc:
        "From structural steel fabrication and hot-dip galvanizing to virgin MDPE/PE100 polymer extrusion and molding, every production batch follows ISO 9001 material traceability, dimensional verification, and export-grade packaging.",
      capabilities: [
        "CNC LASER PLATE CUTTING",
        "ROBOTIC STRUCTURAL WELDING",
        "HOT-DIP GALVANIZING (ASTM A123)",
        "RAL 1021 POWDER COATING",
        "VIRGIN PE100 / MDPE EXTRUSION",
        "MEMORY-POLYMER MOLDING",
        "DIMENSIONAL & ANCHOR QC",
        "48H CAD LAYOUT SUPPORT",
      ],
      facilityImgAlt: "Industrial warehouse aisle protected with heavy-duty steel and polymer collision guardrails",
      standardsBadge: "STANDARDS & DESIGN REFERENCES",
      industriesBadge: "LOGISTICS SECTORS SERVED",
      industries: [
        "AMR / AGV AUTOMATED HUBS",
        "E-COMMERCE FULFILLMENT",
        "COLD-CHAIN FREEZERS (-40°C)",
        "3PL & CROSS-DOCK CENTERS",
        "AUTOMOTIVE PARTS DC",
        "PHARMA & CLEAN LOGISTICS",
        "FOOD & BEVERAGE STORAGE",
        "MANUFACTURING PLANTS",
      ],
      solutionsBadge: "EXPLORE ALL FOUR PROTECTION LINES",
      faqBadge: "FREQUENTLY ASKED QUESTIONS",
      faqTitle1: "WAREHOUSE SAFETY",
      faqTitle2: "ENGINEERING FAQ",
    },
    contact: {
      badge: "DIRECT RFQ & CAD REVIEW",
      h1: "Request a Warehouse Safety Quote",
      subtitle:
        "Share your aisle lengths, rack upright dimensions, or AMR corridor layout. Our engineers respond within 24 hours with itemized pricing, anchor specs, and lead times.",
      invalidBanner: "Please complete the highlighted required fields before submitting your RFQ.",
      nameLabel: "FULL NAME",
      namePlaceholder: "Alex Morgan",
      emailLabel: "WORK EMAIL",
      emailPlaceholder: "name@company-domain.com",
      companyLabel: "COMPANY / FACILITY",
      companyPlaceholder: "Company or distribution center name",
      phoneLabel: "PHONE / WHATSAPP",
      phonePlaceholder: "International phone or WhatsApp number",
      productLabel: "PRIMARY PRODUCT INTEREST",
      productDefault: "Select product line or SKU",
      productCustom: "Custom Multi-Zone / OEM Layout",
      qtyLabel: "EST. QUANTITY OR METERS",
      qtyPlaceholder: "e.g. 120 m AMR barrier + 200 rack guards",
      detailsLabel: "PROJECT & LAYOUT DETAILS",
      detailsPlaceholder:
        "Describe your warehouse zone (AMR/AGV corridor, selective rack aisles, loading docks, cold storage temp), floor slab condition, and target delivery port...",
      submitBtn: "SUBMIT ENGINEERING RFQ",
      successBadge: "RFQ LOGGED",
      successTitle1: "INQUIRY",
      successTitle2: "READY TO REVIEW",
      successDesc:
        "Thank you. To attach CAD drawings or receive an immediate response from our export desk, email sales@100guards.com or message our WhatsApp engineering line directly.",
      successActionEmail: "SEND LAYOUT TO sales@100guards.com",
      successActionWa: "MESSAGE WHATSAPP +1 (786) 408-2951",
      directContactTitle: "DIRECT EXPORT DESK",
      deskTitle: "SUPPLY & SHIPPING ORIGIN",
      originLine: "Our Q345 structural steel rack guards are pressed, welded, and hot-dip galvanized here, and PE100 safety bollards are molded in the same Ningbo plant before container loading.",
      hoursTitle: "RESPONSE SCHEDULE",
      hoursLines: [
        "MON–FRI: 08:00 – 18:00 (GMT+8)",
        "EMAIL & WHATSAPP MONITORED FOR US / EU TIME ZONES",
        "STANDARD RFQ TURNAROUND: WITHIN 24 HOURS",
      ],
      waCardTitle: "WHATSAPP ENGINEERING DESK",
      waCardSub: "DIRECT CHAT: +1 (786) 408-2951",
      browseLinesBadge: "COMPARE PROTECTION LINES",
      faqBadge: "ORDERING & EXPORT FAQ",
      faqTitle1: "QUOTING &",
      faqTitle2: "SHIPPING DETAILS",
      faqs: [
        {
          q: "What details help produce the fastest engineering quotation?",
          a: "Share your target zones (AMR corridors, pallet rack uprights, loading docks), approximate linear meters or unit counts, cold-storage temperature if below 0°C, and destination port or city for FOB/CIF/DDP freight estimates.",
        },
        {
          q: "Can you review our warehouse CAD drawing before we order?",
          a: "Yes. Send your PDF or DWG layout to sales@100guards.com. We verify barrier post spacing, corner junctions, deflection zones behind polymer guardrails, and M16 anchor kit totals within 48 hours.",
        },
        {
          q: "What shipping terms and container options do you support?",
          a: "We ship LCL and FCL containers from Ningbo and Shanghai under FOB, CIF, and DDP terms to North America, Europe, and global hubs, including packing lists, material certificates, and installation sheets.",
        },
        {
          q: "Do you offer samples or custom RAL color matching?",
          a: "Standard sample sections can ship via express courier for engineering evaluation. Custom RAL powder-coat shades and through-colored polymer runs are available for project quantities.",
        },
      ],
    },
    resources: {
      badge: "ENGINEERING KNOWLEDGE BASE",
      h1Part1: "WAREHOUSE SAFETY &",
      h1Part2: " PAS 13 GUIDES",
      subtitle:
        "Practical engineering references for specifying AMR/AGV memory-polymer barriers, BSI PAS 13 impact ratings, OSHA 1910.176 pallet rack guarding, and cold-chain polymer selection. Always verify site obligations with your qualified safety officer.",
      guides: [
        {
          tag: "GUIDE 01 · AUTOMATED LOGISTICS",
          title: "AMR/AGV Corridor Segregation & LiDAR Clearance Design",
          summary:
            "Autonomous Mobile Robots and AGVs introduce low-chassis impact profiles and strict floor-flatness tolerances that traditional rigid steel rails often degrade.",
          bullets: [
            "Match lower impact beam elevations (180–350 mm) to AMR bumper heights while verifying horizontal safety LiDAR scan planes remain unobstructed.",
            "Specify memory-polymer guardrails (9.2–16.4 kJ) to cut M16 floor-anchor shear forces by up to 80%, preventing slab spalling around QR and SLAM navigation grids.",
            "Leave at least 120–150 mm deflection clearance between the rear face of flexible polymer barriers and racks, conveyors, or charging docks.",
          ],
          note: "Reference: BSI PAS 13:2017 deflection-zone principles for flexible workplace barriers.",
        },
        {
          tag: "GUIDE 02 · IMPACT ENERGY",
          title: "Understanding BSI PAS 13:2017 Impact Energy Ratings (Joules)",
          summary:
            "Modern warehouse barrier specifications evaluate kinetic impact energy in Joules (E = 0.5 × m × v² × sin²θ) rather than steel thickness alone.",
          bullets: [
            "Calculate worst-case vehicle + load mass (kg), operating aisle speed (m/s), and realistic strike angle (45° glancing aisle impacts vs. 90° dock-end strikes).",
            "Use 9.2–16.4 kJ memory-polymer barriers for AMR fleets, pallet jacks, and mixed pedestrian walkways; step up to 20,000 J modular steel or concrete-filled bollards for heavy counterbalance forklifts.",
            "Verify floor slab thickness (typically ≥150 mm C25/30 concrete) so anchor pull-out strength matches the rated barrier energy.",
          ],
          note: "General engineering guidance; confirm project calculations with your structural or EHS engineer.",
        },
        {
          tag: "GUIDE 03 · PALLET RACKING",
          title: "OSHA 1910.176 & ANSI MH16.1 Pallet Rack Protection Checklist",
          summary:
            "Protecting selective, drive-in, and VNA pallet racking starts with isolating column guards from rack baseplates and maintaining routine damage inspections.",
          bullets: [
            "Anchor Q345 steel column guards independently into the floor slab using 4x M16 bolts so impact loads do not bend the upright footplate.",
            "Install continuous steel end-of-aisle barriers across double-row rack ends where turning reach trucks concentrate strike frequency.",
            "In leased facilities restricting slab drilling, deploy wrap-around PE100 HDPE column sleeves that absorb glancing fork impacts with zero anchors.",
          ],
          note: "Informational reference only — confirm compliance obligations with OSHA guidance and your rack OEM.",
        },
        {
          tag: "GUIDE 04 · COLD CHAIN & MATERIAL SELECTION",
          title: "Cold-Chain (-40°C) Polymer vs. Hot-Dip Galvanized Steel",
          summary:
            "Sub-zero blast freezers and wet washdown food facilities expose cheap PVC and painted carbon steel to embrittlement and rapid corrosion.",
          bullets: [
            "Specify virgin PE100 HDPE or cold-grade memory-polymer elastomer rated down to -30°C / -40°C to avoid brittle shattering under winter impacts.",
            "For steel rack guards and dock barriers in humid cold-dock airlocks, select ASTM A123 hot-dip galvanizing plus stainless 304/316 anchor hardware.",
            "Use through-colored RAL 1021 polymers in food and pharma halls to eliminate paint flaking near open packaging lines.",
          ],
          note: "Request cold-room material datasheets and stainless baseplate options with your RFQ.",
        },
      ],
      ctaProducts: "EXPLORE PROTECTION CATALOG",
      ctaQuote: "REQUEST A LAYOUT QUOTE",
      ctaAbout: "ABOUT AEGIS ENGINEERING",
    },
    legal: {
      privacyBadge: "PRIVACY POLICY",
      privacyTitle: "Privacy Policy — 100guards.com",
      privacyUpdated: "Last updated: December 29, 2026",
      privacySections: [
        {
          heading: "1. Controller & Contact",
          body: "This website (https://100guards.com) is operated by AEGIS Industrial Safety. For any privacy inquiry, data access request, or deletion request, contact sales@100guards.com or WhatsApp +1 (786) 408-2951.",
        },
        {
          heading: "2. Business Inquiry (RFQ) Data",
          body: "When you submit an RFQ form or send drawings by email/WhatsApp, we process your business contact details (name, work email, company, phone, and project specifications) solely to prepare technical quotations, CAD reviews, and commercial fulfillment.",
        },
        {
          heading: "3. Analytics & Technical Logs",
          body: "We use Google Analytics 4 (GA4) and standard server access logs to monitor page availability, diagnose technical issues, and understand B2B product interest. We do not sell personal data to third-party data brokers.",
        },
        {
          heading: "4. Retention & Your Rights",
          body: "Commercial inquiry records are retained only as long as necessary to support active projects or comply with statutory trade record obligations. You may request access, correction, or erasure of your business contact details at any time via sales@100guards.com.",
        },
      ],
      termsBadge: "TERMS & SUPPLIER NOTICE",
      termsTitle: "Terms of Service & Legal Notice",
      termsUpdated: "Last updated: December 29, 2026",
      termsSections: [
        {
          heading: "1. Supplier Identification",
          body: "AEGIS Industrial Safety — Export Engineering Desk, Hangzhou Bay Industrial Zone, Zhejiang, China. Direct email: sales@100guards.com | Telephone / WhatsApp: +1 (786) 408-2951 | Domain: https://100guards.com.",
        },
        {
          heading: "2. B2B Quotations & Specifications",
          body: "All product descriptions, PAS 13 / OSHA engineering references, and market price benchmarks published on 100guards.com are provided for commercial planning and do not constitute a binding offer. Final dimensions, anchor kits, impact ratings, and Incoterms (FOB/CIF/DDP) are confirmed in your written formal quotation.",
        },
        {
          heading: "3. Engineering & Site Compliance Responsibility",
          body: "Warehouse safety barrier selection depends on vehicle mass, operating speed, concrete slab strength, and local regulatory codes. Buyers must verify final layout suitability and installation anchoring with a qualified facility safety engineer.",
        },
        {
          heading: "4. Intellectual Property",
          body: "All technical copy, layout tables, and product documentation published on 100guards.com remain the property of AEGIS Industrial Safety unless otherwise attributed.",
        },
      ],
    },
  },

  de: {
    nav: {
      amr: "AMR/AGV POLYMER",
      rack: "REGALSCHUTZ",
      barrier: "SCHUTZGELÄNDER",
      bollard: "POLLER",
      resources: "LEITFADEN",
      about: "ÜBER UNS",
      contact: "KONTAKT",
      requestQuote: "ANGEBOT ANFORDERN",
      menuAria: "Navigationsmenü umschalten",
      langSwitchAria: "Website-Sprache wählen",
      logoAlt: "AEGIS Industrial Safety Logo",
    },
    popover: {
      triggerLabel: "SCHNELL-ANFRAGE",
      triggerSub: "24 Std.",
      badge: "DIREKTER TECHNIK-KONTAKT",
      title: "Angebot oder CAD-Prüfung benötigt?",
      subtitle: "Kontaktieren Sie unser Engineering-Team direkt für Regalanfahrschutz, AMR-/FTF-Polymerbarrieren und Dübeldaten.",
      emailBtn: "E-Mail an sales@100guards.com",
      whatsappBtn: "WhatsApp +1 (786) 408-2951",
      rfqBtn: "Zum Anfrageformular",
      responseNote: "Technische Rückmeldung in der Regel innerhalb von 24 Werkstunden.",
      closeAria: "Schnellanfrage schließen",
    },
    footer: {
      tagline: "AMR/AGV Memory-Polymer-Rammschutzgeländer, Q345-Stahl-Regalanfahrschutz, modulare Schutzplanken und PE100-Poller für Lagerhallen.",
      navTitle: "NAVIGATION",
      contactTitle: "DIREKTKONTAKT",
      standardsTitle: "NORMEN & REFERENZEN",
      privacyLabel: "DATENSCHUTZ",
      termsLabel: "IMPRESSUM & AGB",
      rights: "ALLE RECHTE VORBEHALTEN.",
      directDesk: "Export-Engineering-Desk — EU / US / Weltweit FOB, CIF & DDP",
    },
    stats: [
      { value: "9,2–20 kJ", label: "PAS 13 Energiebereich" },
      { value: "-40 °C", label: "Tiefkühl-Polymer-Eignung" },
      { value: "4 Linien", label: "AMR · Regal · Geländer · Poller" },
      { value: "24 Std.", label: "Technische Angebotsantwort" },
    ],
    home: {
      heroBadge: "INDUSTRIELLER LAGER-RAMMSCHUTZ",
      heroLine1: "AMR-POLYMER &",
      heroHighlight: "REGALANFAHRSCHUTZ",
      heroLine3: "FÜR MODERNE LAGERHALLEN",
      heroDesc:
        "Flexible Memory-Polymer-Geländer für AMR-/FTF-Fahrwege, Q345-Stahl-Regalschutz, modulare Schutzplanken und PE100-Poller — ausgelegt nach BSI PAS 13 und OSHA 1910.176 Referenzen.",
      heroCtaPrimary: "ANGEBOT ANFORDERN",
      heroCtaSecondary: "4 PRODUKTLINIEN ENTDECKEN",
      heroStatusLabel: "TECHNISCHE REFERENZEN",
      heroStatusValue: "PAS 13 · OSHA 1910.176 · ANSI MH16.1",
      heroZoneLabel: "SPEZIAL-LINIE",
      heroZoneValue: "AMR/AGV MEMORY-POLYMER",
      heroImageAlt: "Flexibles gelbes Memory-Polymer-Rammschutzgeländer entlang eines automatisierten Lagerfahrwegs",
      blueOceanBadge: "SPEZIALPROGRAMM · AUTOMATISIERTE LOGISTIK",
      blueOceanTitle: "AMR/AGV-Fahrweg Memory-Polymer-Geländer & Elastische Poller",
      blueOceanDesc:
        "Entwickelt für Goods-to-Person-Robotik und FTF-Gassen: 9,2–16,4 kJ Energieaufnahme nach PAS 13-Referenz, LiDAR-freundliche Holmhöhen, >95 % Rückstellung und bis zu 80 % geringere Bodenanker-Belastung zum Schutz von QR-/SLAM-Industrieböden.",
      blueOceanCta: "AMR/AGV-SPEZIFIKATIONEN ANSEHEN",
      linesBadge: "VIER RAMMSCHUTZ-PRODUKTLINIEN",
      linesTitle1: "VIER LINIEN.",
      linesTitle2: "GANZHEITLICHER LAGERSCHUTZ.",
      linesDesc:
        "Von autonomen AMR-Fahrwegen über Hochregallager bis zu Verladerampen und -40 °C Tiefkühlhallen — vergleichen Sie Energieklassen und Befestigungsdaten je Lagerzone.",
      viewAllLine: "PRODUKTLINIE ÖFFNEN",
      viewProduct: "DATEN & CAD",
      whyBadge: "ENGINEERING-PRINZIPIEN",
      whyTitle1: "KONSTRUIERT FÜR",
      whyTitle2: "REALEN LAGERBETRIEB",
      features: [
        {
          code: "01",
          title: "BODENSCHONENDE POLYMER-ELASTIZITÄT",
          desc: "Memory-Polymer-Verbundsysteme bauen Stoßenergie im Holm und Pfostenkern ab und verringern die Auszugskräfte an M16-Bodenankern deutlich.",
        },
        {
          code: "02",
          title: "Q345-STAHL & ASTM A123 VERZINKUNG",
          desc: "6–12 mm Stahl-Regalschutz und 100 x 100 x 5 mm modulare Schutzgeländer mit Feuerverzinkung oder RAL 1021 Pulverbeschichtung.",
        },
        {
          code: "03",
          title: "SCHNELLMONTAGE OHNE SCHWEISSEN",
          desc: "Geschraubte Systemelemente und bohrfreie PE100-Regalmanschetten lassen sich ohne Heißarbeiten oder Regaldemontage zwischen Schichten montieren.",
        },
        {
          code: "04",
          title: "TIEFKÜHL- & RAL-SONDERFERTIGUNG",
          desc: "Reines PE100-Polymer bleibt bis -40 °C schlagzäh. Feldlängen, Türbreiten und Unternehmens-RAL-Farben fertigen wir passgenau nach Ihrem Plan.",
        },
      ],
      segmentsBadge: "EINSATZUMGEBUNGEN",
      segmentsTitle1: "ABGESTIMMT AUF",
      segmentsTitle2: "IHRE LOGISTIKPROZESSE",
      segmentsDesc:
        "Jede Hallenzone stellt eigene Anforderungen an Aufprallenergie, Sensorfreiheit und Temperaturbeständigkeit. Kombinieren Sie Stahl und Memory-Polymer bedarfsgerecht.",
      challengesLabel: "TYPISCHE HERAUSFORDERUNGEN",
      processBadge: "DIREKTE PROJEKTABWICKLUNG",
      processTitle1: "SO PLANEN TEAMS",
      processTitle2: "MIT AEGIS SAFETY",
      processDesc:
        "Senden Sie uns Stückzahlen, AMR-Fahrweglängen oder Ihren Hallenplan. Unser Export-Engineering erstellt Stückliste, Dübelbedarf und ein frachtoptimiertes Direktangebot.",
      processCta: "CAD- & ANGEBOTSPRÜFUNG STARTEN",
      reasons: [
        {
          title: "EIGENE STAHL- & POLYMERFERTIGUNG",
          desc: "CNC-Laserschnitt, Roboterschweißen, Feuerverzinkung, Pulverbeschichtung und PE100-/MDPE-Polymerverarbeitung unter ISO 9001 Qualitätsrückverfolgbarkeit.",
        },
        {
          title: "PAS 13 & OSHA DATENBLÄTTER",
          desc: "Klare technische Angaben zu Aufprallenergie-Referenzen (kJ / lbs), Durchbiegungsraum, Mindestbetondicke und M16-Ankerbildern.",
        },
        {
          title: "48-STD.-CAD- & STÜCKLISTENPRÜFUNG",
          desc: "Prüfung Ihrer PDF- oder DWG-Pläne auf AMR-LiDAR-Holmhöhen, Regalabstände und selbstschließende Fußgängertüren.",
        },
        {
          title: "WELTWEITER FCL-/LCL- & DDP-VERSAND",
          desc: "Containeroptimierte Exportverpackung ab Ningbo/Shanghai mit FOB-, CIF- oder DDP-Lieferbedingungen nach Europa und Nordamerika.",
        },
      ],
      ctaBadge: "PROJEKTANFRAGE STARTEN",
      ctaTitle1: "BEREIT FÜR",
      ctaTitle2: "SICHERE",
      ctaTitle3: "LAGERBEREICHE?",
      ctaDesc:
        "Senden Sie uns Regalanzahl, AMR-Laufmeter oder Ihr CAD-Layout. Sie erhalten binnen 24 Stunden ein gegliedertes Angebot inkl. Dübelangaben.",
      ctaBtn: "TECHNISCHE PRÜFUNG ANFORDERN",
    },
    productsPage: {
      badge: "INDUSTRIELLER PRODUKTKATALOG",
      h1: "AMR-Polymerbarrieren, Regalanfahrschutz & Poller",
      subtitle:
        "Vergleichen Sie alle vier Rammschutz-Linien mit BSI PAS 13 Energie-Referenzen, Ankerdaten und Tiefkühl-Temperaturbereichen.",
      allTab: "ALLE PRODUKTE",
      blueOceanTag: "AMR/AGV SPEZIAL",
      applicationsLabel: "TYPISCHE EINSATZBEREICHE",
      requestQuote: "ANGEBOT ANFORDERN",
      viewDetails: "DETAILS & DATEN",
      emptyTitle: "KEINE PRODUKTE IN DIESER AUSWAHL",
      emptySubtitle: "Bitte wählen Sie oben eine andere Produktlinie aus.",
      specBadge: "SYSTEMVERGLEICH",
      specTitle: "AMR-Polymer, Regalschutz, Schutzgeländer & Poller im Vergleich",
      specColLabel: "Kenngröße",
      specFootnote:
        "Repräsentative Richtwerte aus Standard-Konfigurationen von AEGIS. Bitte stimmen Sie Durchbiegungsabstände und Bodenqualität vor Bestellung mit unserem Engineering ab.",
      priceBadge: "MARKTPREIS-ORIENTIERUNG",
      priceTitle: "Beobachtete Großhandels-Preisspannen (Marktreferenz)",
      priceIntro:
        "Öffentlich beobachtete Händler-Richtpreise im Markt. AEGIS erstellt projektspezifische Direktangebote ab Werk je nach Ausführung und Stückzahl.",
      faqBadge: "TECHNIK- & NORMEN-FAQ",
      faqTitle: "Fragen zu Normen, Energieklassen & Werkstoffwahl",
      customBadge: "SONDERFERTIGUNG & OEM",
      customTitle1: "SONDERMASSE FÜR",
      customTitle2: "AMR-GASSEN ODER REGALE?",
      customDesc:
        "Senden Sie uns Ihr Hallenlayout, FTF-Abmessungen oder Regalprofile. Wir passen Holmhöhen, Winkel und RAL-Farbtöne nach Projektvorgabe an.",
      customCta: "ENGINEERING KONTAKTIEREN",
    },
    productDetail: {
      breadcrumbHome: "Startseite",
      breadcrumbProducts: "Produkte",
      blueOceanPill: "AMR/AGV SPEZIALSERIE",
      standardLabel: "REFERENZNORM",
      specsTitle: "TECHNISCHE SPEZIFIKATIONEN",
      applicationsTitle: "EMPFOHLENE EINSATZBEREICHE",
      mountingTitle: "MONTAGE- & VERANKERUNGSHINWEISE",
      requestQuoteBtn: "ANGEBOT FÜR DIESEN ARTIKEL",
      whatsappBtn: "PER WHATSAPP ANFRAGEN",
      emailBtn: "E-MAIL AN ENGINEERING",
      relatedTitle: "WEITERE RAMMSCHUTZ-SYSTEME",
      backToCatalog: "ZURÜCK ZUM KATALOG",
    },
    about: {
      badge: "ÜBER AEGIS INDUSTRIAL SAFETY",
      h1: "Hersteller für industriellen Lager-Rammschutz & Export-Engineering",
      subtitle:
        "Spezialisiert auf Q345-Stahl-Regalanfahrschutz, modulare Schutzgeländer, flexible PE100-Poller und Memory-Polymer-Barrieren für AMR-/FTF-Korridore.",
      engineeringBadge: "FERTIGUNG & QUALITÄTSSICHERUNG",
      engineeringTitle1: "INTEGRIERTE STAHL- &",
      engineeringTitle2: "POLYMERTECHNIK",
      engineeringDesc:
        "Von CNC-Stahlbearbeitung und Feuerverzinkung bis zur Extrusion und Formgebung von reinem PE100-/MDPE-Polymer folgt jede Charge der ISO 9001 Materialrückverfolgbarkeit, Maßprüfung und exportgerechten Verpackung.",
      capabilities: [
        "CNC-LASERSCHNEIDEN",
        "ROBOTERSCHWEISSEN",
        "FEUERVERZINKUNG (ASTM A123)",
        "RAL 1021 PULVERBESCHICHTUNG",
        "PE100 / MDPE EXTRUSION",
        "MEMORY-POLYMER-FORMBAU",
        "MASS- & ANKERPRÜFUNG",
        "48-STD.-CAD-LAYOUTPRÜFUNG",
      ],
      facilityImgAlt: "Industrieller Lagerfahrweg geschützt durch Schwerlast-Stahl- und Polymer-Rammschutz",
      standardsBadge: "NORMEN & KONSTRUKTIONSREFERENZEN",
      industriesBadge: "BRANCHEN & LOGISTIKBEREICHE",
      industries: [
        "AMR- / FTF-AUTOMATIONSLAGER",
        "E-COMMERCE-FULFILLMENT",
        "TIEFKÜHLLAGER (-40 °C)",
        "3PL & CROSS-DOCKING",
        "AUTOMOTIVE-TEILELAGER",
        "PHARMA- & REINRAUMLOGISTIK",
        "LEBENSMITTEL-DISTRIBUTION",
        "INDUSTRIEPRODUKTION",
      ],
      solutionsBadge: "ALLE VIER PRODUKTLINIEN ENTDECKEN",
      faqBadge: "HÄUFIGE FRAGEN",
      faqTitle1: "LAGER-RAMMSCHUTZ",
      faqTitle2: "ENGINEERING-FAQ",
    },
    contact: {
      badge: "ANGEBOT & CAD-PRÜFUNG",
      h1: "Angebot für Lager-Rammschutz anfordern",
      subtitle:
        "Nennen Sie uns Laufmeter, Regalstützen-Anzahl oder Ihr AMR-Layout. Sie erhalten innerhalb von 24 Stunden ein technisches Angebot inkl. Dübelspezifikation und Lieferzeit.",
      invalidBanner: "Bitte füllen Sie die markierten Pflichtfelder vor dem Absenden vollständig aus.",
      nameLabel: "IHR NAME",
      namePlaceholder: "Vor- und Nachname",
      emailLabel: "GESCHÄFTLICHE E-MAIL",
      emailPlaceholder: "name@unternehmen.de",
      companyLabel: "UNTERNEHMEN / STANDORT",
      companyPlaceholder: "Firmenname oder Logistikstandort",
      phoneLabel: "TELEFON / WHATSAPP",
      phonePlaceholder: "Internationale Rufnummer oder WhatsApp",
      productLabel: "GEWÜNSCHTE PRODUKTGRUPPE",
      productDefault: "Produktlinie oder Artikel wählen",
      productCustom: "Komplettprojekt / OEM-Sonderlösung",
      qtyLabel: "CA. MENGE ODER LAUFMETER",
      qtyPlaceholder: "z. B. 120 m AMR-Barriere + 200 Regalschützer",
      detailsLabel: "PROJEKT- & HALLENDATEN",
      detailsPlaceholder:
        "Beschreiben Sie Ihre Lagerbereiche (AMR-/FTF-Gassen, Palettenregale, Verladerampen, Tiefkühltemperatur), Bodenbeschaffenheit und Zielort...",
      submitBtn: "TECHNISCHE ANFRAGE SENDEN",
      successBadge: "ANFRAGE ERFASST",
      successTitle1: "IHRE ANFRAGE",
      successTitle2: "IST BEREIT",
      successDesc:
        "Vielen Dank. Um CAD-Pläne anzuhängen oder direkt mit unserem Export-Engineering zu sprechen, senden Sie Ihre Unterlagen bitte an sales@100guards.com oder per WhatsApp.",
      successActionEmail: "PLAN AN sales@100guards.com SENDEN",
      successActionWa: "WHATSAPP +1 (786) 408-2951 ÖFFNEN",
      directContactTitle: "DIREKTER EXPORT-KONTAKT",
      deskTitle: "FERTIGUNG & EXPORTVERSAND",
      originLine: "Unser Q345-Stahl-Regalanfahrschutz wird hier gepresst, geschweißt und feuerverzinkt; flexible PE100-Poller werden im selben Werk in Ningbo gefertigt und vor der Containerverladung geprüft.",
      hoursTitle: "ERREICHBARKEIT",
      hoursLines: [
        "MO–FR: 08:00 – 18:00 (GMT+8)",
        "E-MAIL & WHATSAPP FÜR DACH-, EU- & US-ZEITZONEN",
        "REGEL-ANTWORTZEIT: INNERHALB VON 24 STUNDEN",
      ],
      waCardTitle: "WHATSAPP ENGINEERING-DESK",
      waCardSub: "DIREKTKONTAKT: +1 (786) 408-2951",
      browseLinesBadge: "PRODUKTLINIEN VERGLEICHEN",
      faqBadge: "BESTELLUNG & EXPORT-FAQ",
      faqTitle1: "ANGEBOT &",
      faqTitle2: "LIEFERBEDINGUNGEN",
      faqs: [
        {
          q: "Welche Angaben beschleunigen Ihr technisches Angebot?",
          a: "Hilfreich sind Einsatzbereich (AMR-Fahrwege, Palettenregale, Rampen), ungefähre Stückzahlen bzw. Laufmeter, eventuelle Tiefkühltemperaturen sowie Ihr Zielhafen oder Lieferort für FOB/CIF/DDP.",
        },
        {
          q: "Prüfen Sie vorhandene Hallenpläne vor der Bestellung?",
          a: "Ja. Senden Sie Ihren PDF- oder DWG-Plan an sales@100guards.com. Wir prüfen Pfostenabstände, Durchbiegungszonen und den genauen M16-Dübelbedarf innerhalb von 48 Stunden.",
        },
        {
          q: "Welche Lieferbedingungen für Europa bieten Sie an?",
          a: "Wir liefern LCL- und FCL-Sendungen ab Ningbo/Shanghai nach FOB, CIF oder DDP in die DACH-Region und die gesamte EU inklusive Packlisten, Werkstoffdokumenten und Montagehinweisen.",
        },
        {
          q: "Sind Musterabschnitte oder Sonder-RAL-Farben möglich?",
          a: "Standard-Musterabschnitte versenden wir per Expresskurier zur Bemusterung. Sonder-RAL-Beschichtungen und projektbezogene Durchfärbungen sind ab Projektmengen möglich.",
        },
      ],
    },
    resources: {
      badge: "TECHNISCHE WISSENSBASIS",
      h1Part1: "LAGER-RAMMSCHUTZ &",
      h1Part2: " PAS 13 LEITFADEN",
      subtitle:
        "Praxisnahe Planungshilfen zu AMR-/FTF-Memory-Polymer-Barrieren, BSI PAS 13 Aufprallenergie in Joule, Regalanfahrschutz und Tiefkühl-Werkstoffen. Stimmen Sie standortspezifische Vorschriften stets mit Ihrer Fachkraft für Arbeitssicherheit ab.",
      guides: [
        {
          tag: "LEITFADEN 01 · AUTOMATIONSLOGISTIK",
          title: "AMR-/FTF-Fahrwegschutz & LiDAR-Freiraum richtig planen",
          summary:
            "Autonome mobile Roboter (AMR) und FTF stellen besondere Anforderungen an niedrige Anprallzonen, optische Sensoren und unbeschädigte Präzisionsböden.",
          bullets: [
            "Passen Sie untere Holmhöhen (180–350 mm) an das Roboter-Chassis an und halten Sie die horizontale LiDAR-Schutzfeldebene störungsfrei.",
            "Memory-Polymer-Geländer (9,2–16,4 kJ) senken die Scherlast auf M16-Bodenanker um bis zu 80 % und schützen QR- und SLAM-Navigationsflächen.",
            "Planen Sie mindestens 120–150 mm Durchbiegungsraum zwischen flexibler Barriere und Regalen, Fördertechnik oder Ladestationen ein.",
          ],
          note: "Referenz: BSI PAS 13:2017 Grundsätze zu Durchbiegungszonen flexibler Schutzsysteme.",
        },
        {
          tag: "LEITFADEN 02 · AUFPRALLENERGIE",
          title: "BSI PAS 13:2017 Aufprallenergie in Joule richtig verstehen",
          summary:
            "Eine fundierte Auslegung bewertet die reale kinetische Energie (E = 0,5 × m × v² × sin²θ) statt allein die Stahlblechdicke zu vergleichen.",
          bullets: [
            "Berücksichtigen Sie Gesamtmasse (Fahrzeug + Last), reale Fahrgeschwindigkeit und realistischen Anprallwinkel (45° Streifstoß im Gang vs. 90° an Rampen).",
            "Nutzen Sie 9,2–16,4 kJ Memory-Polymer für AMR-Flotten, Hubwagen und Gehwege sowie 20.000 J Stahlbarrieren für schwere Gegengewichtsstapler.",
            "Prüfen Sie die Betondecke (empfohlen ≥150 mm C25/30), damit die Verankerung zur gewählten Energieklasse passt.",
          ],
          note: "Allgemeiner Engineering-Leitfaden; projektspezifische Bemessung bitte vor Ort freigeben lassen.",
        },
        {
          tag: "LEITFADEN 03 · PALETTENREGALE",
          title: "Checkliste für Regalanfahrschutz an Hochregalstützen",
          summary:
            "Wirksamer Regalanfahrschutz entkoppelt Aufpralllasten konsequent von den tragenden Stützen und erleichtert wiederkehrende Regalprüfungen.",
          bullets: [
            "Verankern Sie Q345-Stahl-Stützenschützer getrennt vom Regalfuß mit 4x M16 Schwerlastankern direkt im Hallenboden.",
            "Sichern Sie exponierte Doppelregal-Stirnseiten an Hauptfahrwegen mit durchgehenden Stahl-Regalendenschutzbügeln.",
            "Verwenden Sie in Mietobjekten ohne Bohrgenehmigung bohrfreie PE100-HDPE-Schutzmanschetten zur schnellen Nachrüstung.",
          ],
          note: "Orientierungshilfe nach OSHA 1910.176 / ANSI MH16.1 sowie geltenden betrieblichen Regalprüfvorgaben.",
        },
        {
          tag: "LEITFADEN 04 · TIEFKÜHLLAGER",
          title: "Tiefkühl-Polymer (-40 °C) vs. feuerverzinkter Stahl",
          summary:
            "Bei -25 °C bis -40 °C sowie in Nassreinigungsbereichen versagen einfache Kunststoffe und ungeschützte Lackierungen deutlich schneller.",
          bullets: [
            "Wählen Sie reines PE100-HDPE oder kältefestes Memory-Polymer (-30 °C / -40 °C), damit Schutzprofile bei Kälte elastisch bleiben.",
            "Setzen Sie in feuchten Schleusenbereichen auf feuerverzinkten Stahl nach ASTM A123 kombiniert mit Edelstahl-Ankern (304/316).",
            "Durchgefärbte RAL-1021-Polymere vermeiden abplatzende Lackpartikel in Lebensmittel- und Pharmalagern.",
          ],
          note: "Materialdatenblätter und Edelstahl-Fußplattenoptionen erhalten Sie direkt mit Ihrem Angebot.",
        },
      ],
      ctaProducts: "PRODUKTKATALOG ÖFFNEN",
      ctaQuote: "PROJEKTANGEBOT ANFORDERN",
      ctaAbout: "ÜBER AEGIS ENGINEERING",
    },
    legal: {
      privacyBadge: "DATENSCHUTZHINWEISE",
      privacyTitle: "Datenschutzhinweise — 100guards.com",
      privacyUpdated: "Stand: 29. Dezember 2026",
      privacySections: [
        {
          heading: "1. Verantwortliche Stelle & Kontakt",
          body: "Diese Website (https://100guards.com) wird von AEGIS Industrial Safety betrieben. Bei Fragen zum Datenschutz oder zu Auskunfts- und Löschwünschen wenden Sie sich bitte an sales@100guards.com oder WhatsApp +1 (786) 408-2951.",
        },
        {
          heading: "2. Verarbeitung von B2B-Angebotsanfragen",
          body: "Wenn Sie uns über das Formular, per E-Mail oder per WhatsApp kontaktieren, verarbeiten wir Ihre geschäftlichen Angaben (Name, Firmen-E-Mail, Unternehmen, Telefonnummer, Projektspezifikationen) ausschließlich zur Erstellung von Angeboten, CAD-Prüfungen und zur Auftragsabwicklung.",
        },
        {
          heading: "3. Technische Zugriffsdaten & Analyse",
          body: "Zur Sicherstellung der technischen Verfügbarkeit und Auswertung der B2B-Produktnachfrage setzen wir Server-Zugriffsprotokolle sowie Google Analytics 4 (GA4) ein. Ein Verkauf personenbezogener Daten an Dritte erfolgt nicht.",
        },
        {
          heading: "4. Speicherdauer & Betroffenenrechte",
          body: "Geschäftliche Anfragedaten werden nur so lange gespeichert, wie dies für laufende Projekte oder gesetzliche Handels- und Aufbewahrungspflichten erforderlich ist. Auskunfts-, Berichtigungs- oder Löschbegehren richten Sie bitte an sales@100guards.com.",
        },
      ],
      termsBadge: "IMPRESSUM & ANBIETERKENNZEICHNUNG (§ 5 DDG)",
      termsTitle: "Impressum, Anbieterkennzeichnung & B2B-Hinweise",
      termsUpdated: "Stand: 29. Dezember 2026",
      termsSections: [
        {
          heading: "1. Anbieterkennzeichnung (§ 5 DDG)",
          body: "AEGIS Industrial Safety — Export Engineering Desk, Hangzhou Bay Industrial Zone, Zhejiang, China. E-Mail: sales@100guards.com | Telefon / WhatsApp: +1 (786) 408-2951 | Internet: https://100guards.com.",
        },
        {
          heading: "2. Unverbindlichkeit & B2B-Angebote",
          body: "Alle Angaben auf 100guards.com richten sich ausschließlich an gewerbliche Kunden (B2B). Technische Daten, PAS 13-/OSHA-Referenzen und Marktpreis-Richtwerte stellen kein verbindliches Angebot dar; verbindlich sind ausschließlich schriftliche Projektangebote inkl. Lieferbedingungen (FOB/CIF/DDP).",
        },
        {
          heading: "3. Fachgerechte Auslegung & Montage",
          body: "Die endgültige Auswahl und Verankerung von Rammschutzsystemen hängt von Fahrzeuggewicht, Geschwindigkeit, Betondecke und örtlichen Sicherheitsvorschriften ab und ist vor Montage durch eine fachkundige Stelle vor Ort zu prüfen.",
        },
        {
          heading: "4. Urheberrecht",
          body: "Texte, Tabellen und technische Übersichten auf 100guards.com unterliegen dem Urheberrecht von AEGIS Industrial Safety, sofern nicht anders gekennzeichnet.",
        },
      ],
    },
  },

  fr: {
    nav: {
      amr: "POLYMÈRE AMR/AGV",
      rack: "PROTECTION RACK",
      barrier: "BARRIÈRE ENTREPÔT",
      bollard: "POTELETS",
      resources: "GUIDES",
      about: "À PROPOS",
      contact: "CONTACT",
      requestQuote: "DEMANDER UN DEVIS",
      menuAria: "Ouvrir ou fermer le menu",
      langSwitchAria: "Choisir la langue du site",
      logoAlt: "Logo AEGIS Industrial Safety",
    },
    popover: {
      triggerLabel: "DEVIS RAPIDE",
      triggerSub: "Sous 24 h",
      badge: "BUREAU TECHNIQUE DIRECT",
      title: "Besoin d'un devis ou d'une étude CAO ?",
      subtitle: "Contactez nos ingénieurs pour vos protections de rayonnage, barrières polymère AMR/AGV et fiches d'ancrage.",
      emailBtn: "Écrire à sales@100guards.com",
      whatsappBtn: "WhatsApp +1 (786) 408-2951",
      rfqBtn: "Ouvrir le formulaire complet",
      responseNote: "Réponse technique habituelle sous 24 heures ouvrées.",
      closeAria: "Fermer la carte de contact rapide",
    },
    footer: {
      tagline: "Barrières polymère à mémoire de forme pour couloirs AMR/AGV, sabots acier Q345, garde-corps modulaires et potelets PE100 pour entrepôts.",
      navTitle: "NAVIGATION",
      contactTitle: "CONTACT DIRECT",
      standardsTitle: "RÉFÉRENCES TECHNIQUES",
      privacyLabel: "CONFIDENTIALITÉ",
      termsLabel: "MENTIONS LÉGALES & CGV",
      rights: "TOUS DROITS RÉSERVÉS.",
      directDesk: "Bureau Ingénierie Export — UE / US / International FOB, CIF & DDP",
    },
    stats: [
      { value: "9,2–20 kJ", label: "Plage énergie réf. PAS 13" },
      { value: "-40 °C", label: "Tenue polymère grand froid" },
      { value: "4 Gammes", label: "AMR · Rack · Barrière · Potelet" },
      { value: "24 h", label: "Réponse devis technique" },
    ],
    home: {
      heroBadge: "SÉCURITÉ INDUSTRIELLE EN ENTREPÔT",
      heroLine1: "POLYMÈRE AMR &",
      heroHighlight: "PROTECTION RACK",
      heroLine3: "SYSTÈMES ANTICHOC ENTREPÔT",
      heroDesc:
        "Barrières polymère à mémoire de forme pour couloirs AMR/AGV, sabots de rayonnage acier Q345, garde-corps modulaires et potelets PE100 conçus selon les références PAS 13 et OSHA 1910.176.",
      heroCtaPrimary: "DEMANDER UN DEVIS",
      heroCtaSecondary: "VOIR LES 4 GAMMES",
      heroStatusLabel: "RÉFÉRENCES INGÉNIERIE",
      heroStatusValue: "PAS 13 · OSHA 1910.176 · ANSI MH16.1",
      heroZoneLabel: "GAMME SPÉCIALISÉE",
      heroZoneValue: "POLYMÈRE MÉMOIRE AMR/AGV",
      heroImageAlt: "Barrière flexible jaune en polymère à mémoire de forme protégeant une allée d'entrepôt automatisé",
      blueOceanBadge: "GAMME SPÉCIALISÉE · LOGISTIQUE AUTOMATISÉE",
      blueOceanTitle: "Barrières Polymère à Mémoire & Potelets pour Couloirs AMR/AGV",
      blueOceanDesc:
        "Conçues pour la robotique Goods-to-Person et les hubs automatisés : absorption 9,2 à 16,4 kJ (réf. PAS 13), hauteurs compatibles LiDAR, retour élastique >95 % et jusqu'à 80 % d'effort en moins sur les ancrages de dalles QR/SLAM.",
      blueOceanCta: "VOIR LES SPÉCIFICATIONS AMR/AGV",
      linesBadge: "QUATRE GAMMES DE PROTECTION",
      linesTitle1: "QUATRE GAMMES.",
      linesTitle2: "PROTECTION INTÉGRALE.",
      linesDesc:
        "Des couloirs robotisés AMR aux rayonnages grande hauteur, quais de chargement et chambres froides à -40 °C : comparez chaque niveau d'énergie et mode d'ancrage.",
      viewAllLine: "VOIR LA GAMME",
      viewProduct: "FICHE & CAO",
      whyBadge: "FONDAMENTAUX D'INGÉNIERIE",
      whyTitle1: "CONÇUS POUR LES",
      whyTitle2: "CHOCS RÉELS EN ENTREPÔT",
      features: [
        {
          code: "01",
          title: "FLEXION POLYMÈRE PRÉSERVANT LA DALLE",
          desc: "Les polymères à mémoire de forme absorbent l'énergie le long des lisses et du noyau interne, réduisant l'arrachement des chevilles M16.",
        },
        {
          code: "02",
          title: "ACIER Q345 & GALVANISATION ASTM A123",
          desc: "Sabots acier 6 à 12 mm et garde-corps modulaires 100 x 100 x 5 mm galvanisés à chaud ou thermolaqués jaune sécurité RAL 1021.",
        },
        {
          code: "03",
          title: "POSE RAPIDE SANS SOUDURE",
          desc: "Lisses modulaires boulonnées et manchons PE100 sans perçage permettant un déploiement entre équipes sans permis de feu ni démontage de racks.",
        },
        {
          code: "04",
          title: "GRAND FROID -40 °C & SUR-MESURE RAL",
          desc: "Le PE100 vierge reste souple jusqu'à -40 °C. Entraxes, portillons auto-fermants et teintes RAL personnalisés selon vos plans CAO.",
        },
      ],
      segmentsBadge: "ENVIRONNEMENTS D'EXPLOITATION",
      segmentsTitle1: "ADAPTÉS À",
      segmentsTitle2: "VOTRE SITE LOGISTIQUE",
      segmentsDesc:
        "Chaque zone d'entrepôt impose ses propres contraintes d'énergie d'impact, de capteurs optiques et de température. Associez acier et polymère de façon ciblée.",
      challengesLabel: "ENJEUX OPÉRATIONNELS",
      processBadge: "APPROVISIONNEMENT DIRECT USINE",
      processTitle1: "COMMENT SPÉCIFIER",
      processTitle2: "AVEC AEGIS SAFETY",
      processDesc:
        "Transmettez vos quantités, métrés de couloirs AMR ou votre plan d'implantation. Notre équipe établit la nomenclature, le volume d'ancrages et une offre logistique optimisée.",
      processCta: "LANCER UNE ÉTUDE CAO / DEVIS",
      reasons: [
        {
          title: "PRODUCTION INTÉGRÉE ACIER & POLYMÈRE",
          desc: "Découpe laser CNC, soudure robotisée, galvanisation à chaud, thermolaquage et extrusion/moulage PE100-MDPE sous traçabilité qualité ISO 9001.",
        },
        {
          title: "DOCUMENTATION RÉFÉRENCÉE PAS 13 & OSHA",
          desc: "Fiches techniques précises indiquant les niveaux d'énergie (kJ / lbs), zones de déflexion, épaisseurs de dalle et entraxes M16.",
        },
        {
          title: "REVUE DE PLAN CAO SOUS 48 HEURES",
          desc: "Vérification de vos plans PDF ou DWG pour les hauteurs LiDAR AMR, dégagements de racks et implantations de portillons piétons.",
        },
        {
          title: "EXPÉDITION INTERNATIONALE FOB / CIF / DDP",
          desc: "Conditionnement optimisé pour conteneurs FCL/LCL au départ de Ningbo et Shanghai vers l'Europe, l'Amérique du Nord et l'international.",
        },
      ],
      ctaBadge: "DEMANDE DE CHIFFRAGE",
      ctaTitle1: "PRÊT À",
      ctaTitle2: "SÉCURISER VOS",
      ctaTitle3: "ZONES D'ENTREPÔT ?",
      ctaDesc:
        "Envoyez-nous vos quantités de montants, longueurs de couloirs AMR ou votre plan CAO. Recevez un devis détaillé avec ancrages et délais sous 24 heures.",
      ctaBtn: "DEMANDER UNE REVUE TECHNIQUE",
    },
    productsPage: {
      badge: "CATALOGUE INDUSTRIEL",
      h1: "Barrières Polymère AMR, Protections Rack & Potelets",
      subtitle:
        "Comparez nos quatre gammes de protection antichoc avec repères d'énergie PAS 13, spécifications d'ancrage et tenues grand froid.",
      allTab: "TOUS LES PRODUITS",
      blueOceanTag: "SPÉCIAL AMR/AGV",
      applicationsLabel: "APPLICATIONS TYPES",
      requestQuote: "DEMANDER UN DEVIS",
      viewDetails: "VOIR LA FICHE",
      emptyTitle: "AUCUN PRODUIT DANS CE FILTRE",
      emptySubtitle: "Sélectionnez une autre gamme de protection ci-dessus.",
      specBadge: "COMPARATIF TECHNIQUE",
      specTitle: "Polymère AMR, Protections Rack, Barrières & Potelets",
      specColLabel: "Paramètre",
      specFootnote:
        "Valeurs représentatives issues des configurations standards AEGIS. Confirmez la zone de déflexion et la qualité de dalle avec nos ingénieurs avant commande.",
      priceBadge: "REPÈRES DE PRIX MARCHÉ",
      priceTitle: "Fourchettes Distributeurs Observées (Benchmark Hors Devis)",
      priceIntro:
        "Prix publics distributeurs observés sur le marché des équipements d'entrepôt. AEGIS établit des devis directs usine selon vos volumes et spécifications.",
      faqBadge: "FAQ INGÉNIERIE & NORMES",
      faqTitle: "Normes, Énergies d'Impact & Choix des Matériaux",
      customBadge: "FABRICATION SUR MESURE & OEM",
      customTitle1: "BESOIN DE DIMENSIONS",
      customTitle2: "SPÉCIFIQUES ?",
      customDesc:
        "Transmettez votre plan CAO, les dimensions de vos robots AMR ou profils de racks. Nous adaptons hauteurs de lisses, angles et coloris RAL.",
      customCta: "CONTACTER L'INGÉNIERIE",
    },
    productDetail: {
      breadcrumbHome: "Accueil",
      breadcrumbProducts: "Produits",
      blueOceanPill: "SÉRIE SPÉCIALISÉE AMR/AGV",
      standardLabel: "NORME DE RÉFÉRENCE",
      specsTitle: "SPÉCIFICATIONS TECHNIQUES",
      applicationsTitle: "APPLICATIONS RECOMMANDÉES",
      mountingTitle: "CONSEILS DE POSE & D'ANCRAGE",
      requestQuoteBtn: "DEVIS POUR CETTE RÉFÉRENCE",
      whatsappBtn: "QUESTION SUR WHATSAPP",
      emailBtn: "ÉCRIRE AU BUREAU TECHNIQUE",
      relatedTitle: "AUTRES SYSTÈMES DE PROTECTION",
      backToCatalog: "RETOUR AU CATALOGUE",
    },
    about: {
      badge: "À PROPOS D'AEGIS INDUSTRIAL SAFETY",
      h1: "Fabricant de Protections Antichoc & Bureau Ingénierie Export",
      subtitle:
        "Spécialiste des sabots acier Q345, garde-corps modulaires, potelets PE100 flexibles et barrières polymère à mémoire pour couloirs AMR/AGV.",
      engineeringBadge: "FABRICATION & CONTRÔLE QUALITÉ",
      engineeringTitle1: "INGÉNIERIE ACIER &",
      engineeringTitle2: "POLYMÈRE INTÉGRÉE",
      engineeringDesc:
        "De la découpe laser et galvanisation à chaud jusqu'à l'extrusion de polymères vierges PE100/MDPE, chaque lot est suivi selon notre démarche qualité ISO 9001 avec contrôle dimensionnel et emballage export.",
      capabilities: [
        "DÉCOUPE LASER CNC",
        "SOUDURE ROBOTISÉE",
        "GALVANISATION À CHAUD (ASTM A123)",
        "THERMOLAQUAGE RAL 1021",
        "EXTRUSION PE100 / MDPE",
        "MOULAGE POLYMÈRE MÉMOIRE",
        "CONTRÔLE ANCRAGES & COTES",
        "REVUE DE PLAN CAO 48 H",
      ],
      facilityImgAlt: "Allée d'entrepôt protégée par des garde-corps industriels en acier et polymère",
      standardsBadge: "NORMES & RÉFÉRENCES DE CONCEPTION",
      industriesBadge: "SECTEURS LOGISTIQUES ÉQUIPÉS",
      industries: [
        "HUBS AUTOMATISÉS AMR / AGV",
        "FULFILLMENT E-COMMERCE",
        "CHAMBRES FROIDES (-40 °C)",
        "PLATEFORMES 3PL & CROSS-DOCK",
        "LOGISTIQUE AUTOMOBILE",
        "PHARMA & SALLES PROPRES",
        "AGROALIMENTAIRE",
        "SITES INDUSTRIELS",
      ],
      solutionsBadge: "DÉCOUVRIR NOS QUATRE GAMMES",
      faqBadge: "QUESTIONS FRÉQUENTES",
      faqTitle1: "SÉCURITÉ ENTREPÔT",
      faqTitle2: "FAQ TECHNIQUE",
    },
    contact: {
      badge: "DEVIS & ÉTUDE CAO",
      h1: "Demander un Devis Protection Entrepôt",
      subtitle:
        "Indiquez vos longueurs d'allées, profils de rayonnage ou plans AMR. Nos ingénieurs vous répondent sous 24 heures avec chiffrage détaillé, ancrages et délais.",
      invalidBanner: "Veuillez renseigner les champs obligatoires signalés avant d'envoyer votre demande.",
      nameLabel: "NOM COMPLET",
      namePlaceholder: "Prénom et nom",
      emailLabel: "E-MAIL PROFESSIONNEL",
      emailPlaceholder: "nom@entreprise.fr",
      companyLabel: "ENTREPRISE / SITE",
      companyPlaceholder: "Nom de l'entreprise ou de l'entrepôt",
      phoneLabel: "TÉLÉPHONE / WHATSAPP",
      phonePlaceholder: "Numéro international ou WhatsApp",
      productLabel: "GAMME RECHERCHÉE",
      productDefault: "Sélectionnez une gamme ou référence",
      productCustom: "Projet multi-zones / Sur-mesure OEM",
      qtyLabel: "QUANTITÉ OU MÉTRAGE ESTIMÉ",
      qtyPlaceholder: "ex. 120 m barrière AMR + 200 sabots rack",
      detailsLabel: "DÉTAILS DU PROJET & IMPLANTATION",
      detailsPlaceholder:
        "Décrivez vos zones (couloirs AMR/AGV, racks à palettes, quais, température négative), l'état de la dalle et votre destination...",
      submitBtn: "ENVOYER LA DEMANDE DE DEVIS",
      successBadge: "DEMANDE ENREGISTRÉE",
      successTitle1: "VOTRE DEMANDE",
      successTitle2: "EST PRÊTE",
      successDesc:
        "Merci. Pour joindre un plan CAO ou échanger immédiatement avec notre bureau export, écrivez à sales@100guards.com ou contactez notre ligne WhatsApp.",
      successActionEmail: "ENVOYER VOTRE PLAN À sales@100guards.com",
      successActionWa: "WHATSAPP +1 (786) 408-2951",
      directContactTitle: "CONTACT EXPORT DIRECT",
      deskTitle: "ORIGINE FABRICATION & EXPÉDITION",
      originLine: "Nos sabots acier Q345 sont emboutis, soudés et galvanisés à chaud ici, et les potelets PE100 flexibles sont moulés dans la même usine de Ningbo avant le chargement en conteneur.",
      hoursTitle: "HORAIRES DE RÉPONSE",
      hoursLines: [
        "LUN–VEN : 08 h 00 – 18 h 00 (GMT+8)",
        "SUIVI E-MAIL & WHATSAPP SUR FUSEAUX EUROPE / AMÉRIQUE",
        "DÉLAI STANDARD DE RÉPONSE : SOUS 24 HEURES",
      ],
      waCardTitle: "LIGNE WHATSAPP INGÉNIERIE",
      waCardSub: "ÉCHANGE DIRECT : +1 (786) 408-2951",
      browseLinesBadge: "COMPARER NOS GAMMES",
      faqBadge: "FAQ COMMANDE & EXPORT",
      faqTitle1: "DEVIS &",
      faqTitle2: "EXPÉDITION",
      faqs: [
        {
          q: "Quelles informations accélèrent l'établissement de votre devis ?",
          a: "Précisez vos zones cibles (couloirs AMR, montants de racks, quais), vos quantités ou mètres linéaires estimés, la température en zone froide et le port ou la ville de livraison (FOB/CIF/DDP).",
        },
        {
          q: "Pouvez-vous vérifier notre plan CAO avant commande ?",
          a: "Oui. Envoyez votre plan PDF ou DWG à sales@100guards.com. Nous contrôlons les entraxes de poteaux, les zones de déflexion polymère et le nombre exact de chevilles M16 sous 48 heures.",
        },
        {
          q: "Quels Incoterms proposez-vous pour l'Europe et l'Amérique du Nord ?",
          a: "Nous expédions en LCL et FCL depuis Ningbo et Shanghai en FOB, CIF ou DDP avec listes de colisage, certificats matière et fiches de montage.",
        },
        {
          q: "Proposez-vous des échantillons ou des teintes RAL personnalisées ?",
          a: "Des sections d'échantillons standards peuvent être expédiées par courrier express. Les coloris RAL sur mesure sont disponibles sur quantités projet.",
        },
      ],
    },
    resources: {
      badge: "BASE TECHNIQUE",
      h1Part1: "SÉCURITÉ ENTREPÔT &",
      h1Part2: " GUIDES PAS 13",
      subtitle:
        "Repères d'ingénierie pratiques sur les barrières polymère AMR/AGV, l'énergie d'impact BSI PAS 13, la protection des rayonnages et les polymères grand froid. Validez toujours la conformité finale avec votre responsable HSE.",
      guides: [
        {
          tag: "GUIDE 01 · LOGISTIQUE AUTOMATISÉE",
          title: "Séparation des Couloirs AMR/AGV & Dégagement LiDAR",
          summary:
            "Les robots mobiles autonomes imposent des hauteurs d'impact basses et une planéité stricte de la dalle béton que l'acier rigide peut compromettre en cas de choc.",
          bullets: [
            "Alignez les lisses basses (180–350 mm) sur le châssis des robots tout en préservant la fenêtre de balayage des capteurs LiDAR.",
            "Privilégiez les barrières polymère à mémoire (9,2 à 16,4 kJ) pour réduire jusqu'à 80 % l'effort sur les ancrages M16 et protéger les repères QR/SLAM.",
            "Conservez 120 à 150 mm de zone de déflexion libre derrière la barrière devant les racks, convoyeurs ou bornes de charge.",
          ],
          note: "Référence : principes BSI PAS 13:2017 relatifs aux zones de déflexion des barrières flexibles.",
        },
        {
          tag: "GUIDE 02 · ÉNERGIE D'IMPACT",
          title: "Lire les Niveaux d'Énergie BSI PAS 13:2017 en Joules",
          summary:
            "Le dimensionnement moderne s'appuie sur l'énergie cinétique réelle (E = 0,5 × m × v² × sin²θ) plutôt que sur la seule épaisseur d'acier.",
          bullets: [
            "Intégrez la masse véhicule + charge (kg), la vitesse réelle en allée (m/s) et l'angle d'impact probable (45° en allée vs 90° en bout de quai).",
            "Utilisez 9,2–16,4 kJ en polymère pour flottes AMR, transpalettes et piétons ; passez à 20 000 J acier pour les chariots frontaux lourds.",
            "Vérifiez l'épaisseur de dalle béton (≥150 mm C25/30 recommandé) afin d'assurer la tenue des ancrages sous choc nominal.",
          ],
          note: "Repère technique général ; confirmez les calculs avec votre bureau d'études.",
        },
        {
          tag: "GUIDE 03 · RAYONNAGES PALETTES",
          title: "Points Clés OSHA 1910.176 & ANSI MH16.1 pour Vos Racks",
          summary:
            "La protection efficace des rayonnages repose sur le découplage entre sabot et pied d'échelle ainsi que sur des inspections périodiques documentées.",
          bullets: [
            "Boulonnez les sabots acier Q345 directement dans la dalle (4x M16) sans solidariser le sabot au pied du montant.",
            "Protégez l'ensemble des têtes d'allées dos-à-dos par des barrières tubulaires continues contre les virages de chariots.",
            "Sur sites loués interdisant le perçage, équipez les montants de manchons enveloppants PE100 sanglés sans cheville.",
          ],
          note: "Information générale — vérifiez les exigences locales et recommandations de votre fabricant de racks.",
        },
        {
          tag: "GUIDE 04 · GRAND FROID",
          title: "Polymère Grand Froid (-40 °C) vs Acier Galvanisé à Chaud",
          summary:
            "Les tunnels de surgélation et zones agroalimentaires lavées fragilisent les plastiques standards et accélèrent la corrosion des aciers peints.",
          bullets: [
            "Spécifiez du PE100 vierge ou un polymère à mémoire qualifié -30 °C / -40 °C pour éviter toute rupture fragile au froid.",
            "Pour les sabots et barrières acier en sas humides, choisissez la galvanisation à chaud ASTM A123 avec boulonnerie inox 304/316.",
            "Les polymères teintés masse RAL 1021 suppriment les risques d'écaillage de peinture en zones agroalimentaires ou pharmaceutiques.",
          ],
          note: "Demandez nos fiches matière grand froid et options platines inox lors de votre devis.",
        },
      ],
      ctaProducts: "EXPLORER LE CATALOGUE",
      ctaQuote: "DEMANDER UN DEVIS",
      ctaAbout: "À PROPOS D'AEGIS",
    },
    legal: {
      privacyBadge: "POLITIQUE DE CONFIDENTIALITÉ",
      privacyTitle: "Politique de Confidentialité — 100guards.com",
      privacyUpdated: "Dernière mise à jour : 29 décembre 2026",
      privacySections: [
        {
          heading: "1. Responsable de traitement & Contact",
          body: "Le site https://100guards.com est édité par AEGIS Industrial Safety. Pour toute demande relative à vos données personnelles, écrivez à sales@100guards.com ou contactez le +1 (786) 408-2951 (WhatsApp).",
        },
        {
          heading: "2. Données de demandes de devis B2B",
          body: "Les coordonnées professionnelles communiquées via le formulaire, par e-mail ou par WhatsApp (nom, adresse e-mail professionnelle, société, téléphone, spécifications) sont traitées exclusivement pour préparer vos devis techniques, revues CAO et expéditions.",
        },
        {
          heading: "3. Mesure d'audience & journaux serveurs",
          body: "Nous utilisons Google Analytics 4 (GA4) et des journaux techniques standards pour assurer la fiabilité du site et évaluer l'intérêt pour nos gammes B2B. Nous ne vendons aucune donnée à des tiers.",
        },
        {
          heading: "4. Conservation & Exercice de vos droits",
          body: "Les échanges commerciaux sont conservés pendant la durée nécessaire au suivi des projets et aux obligations légales commerciales. Vous pouvez demander l'accès, la rectification ou la suppression de vos coordonnées via sales@100guards.com.",
        },
      ],
      termsBadge: "MENTIONS LÉGALES & CONDITIONS B2B",
      termsTitle: "Mentions Légales & Conditions de Devis B2B",
      termsUpdated: "Dernière mise à jour : 29 décembre 2026",
      termsSections: [
        {
          heading: "1. Éditeur & Fournisseur",
          body: "AEGIS Industrial Safety — Export Engineering Desk, Hangzhou Bay Industrial Zone, Zhejiang, Chine. E-mail : sales@100guards.com | Téléphone / WhatsApp : +1 (786) 408-2951 | Site : https://100guards.com.",
        },
        {
          heading: "2. Portée des devis et spécifications",
          body: "Le site 100guards.com s'adresse exclusivement aux acheteurs professionnels (B2B). Les spécifications, références PAS 13 / OSHA et repères de prix distributeurs sont fournis à titre indicatif ; seules les offres écrites précisent les dimensions finales, ancrages et Incoterms (FOB/CIF/DDP).",
        },
        {
          heading: "3. Responsabilité d'implantation sur site",
          body: "Le choix final d'une barrière dépend des charges roulantes, vitesses, caractéristiques de dalle et règles locales. L'acheteur valide l'adéquation et la pose avec son équipe HSE ou ingénierie.",
        },
        {
          heading: "4. Propriété intellectuelle",
          body: "Les contenus techniques, tableaux comparatifs et documentations publiés sur 100guards.com sont la propriété d'AEGIS Industrial Safety sauf mention contraire.",
        },
      ],
    },
  },

  nl: {
    nav: {
      amr: "AMR/AGV POLYMEER",
      rack: "STELLINGBESCHERMING",
      barrier: "AANRIJDHEKWERK",
      bollard: "VEILIGHEIDSPALEN",
      resources: "KENNISBANK",
      about: "OVER ONS",
      contact: "CONTACT",
      requestQuote: "OFFERTE AANVRAGEN",
      menuAria: "Navigatiemenu openen of sluiten",
      langSwitchAria: "Selecteer websitetaal",
      logoAlt: "AEGIS Industrial Safety logo",
    },
    popover: {
      triggerLabel: "SNELLE OFFERTE",
      triggerSub: "24 uur",
      badge: "DIRECT ENGINEERING CONTACT",
      title: "Offerte of CAD-check nodig?",
      subtitle: "Neem direct contact op met onze engineers voor stellingbescherming, AMR/AGV polymeer barrières en ankerspecificaties.",
      emailBtn: "Mail sales@100guards.com",
      whatsappBtn: "WhatsApp +1 (786) 408-2951",
      rfqBtn: "Open volledig offerteformulier",
      responseNote: "Technische reactie doorgaans binnen 24 werkuren.",
      closeAria: "Snelle aanvraagkaart sluiten",
    },
    footer: {
      tagline: "AMR/AGV memory-polymeer aanrijdbeveiliging, Q345 stalen stellingbeschermers, modulaire hekwerken en PE100 veiligheidspalen.",
      navTitle: "NAVIGATIE",
      contactTitle: "DIRECT CONTACT",
      standardsTitle: "RICHTLIJNEN & REFERENTIES",
      privacyLabel: "PRIVACYVERKLARING",
      termsLabel: "VOORWAARDEN & GEGEVENS",
      rights: "ALLE RECHTEN VOORBEHOUDEN.",
      directDesk: "Export Engineering Desk — Benelux / EU / Wereldwijd FOB, CIF & DDP",
    },
    stats: [
      { value: "9,2–20 kJ", label: "PAS 13 impactbereik" },
      { value: "-40 °C", label: "Vriesbestendig polymeer" },
      { value: "4 Lijnen", label: "AMR · Stelling · Hek · Paal" },
      { value: "24 uur", label: "Technische offerte-reactie" },
    ],
    home: {
      heroBadge: "MAGAZIJN AANRIJDBEVEILIGING",
      heroLine1: "AMR POLYMEER &",
      heroHighlight: "STELLINGBESCHERMING",
      heroLine3: "VOOR VEILIGE MAGAZIJNEN",
      heroDesc:
        "Flexibele memory-polymeer AMR/AGV-barrières, Q345 stalen stellingbescherming, modulaire aanrijdhekken en PE100 veiligheidspalen ontworpen met PAS 13 en OSHA 1910.176 referenties.",
      heroCtaPrimary: "OFFERTE AANVRAGEN",
      heroCtaSecondary: "BEKIJK 4 PRODUCTLIJNEN",
      heroStatusLabel: "TECHNISCHE REFERENTIES",
      heroStatusValue: "PAS 13 · OSHA 1910.176 · ANSI MH16.1",
      heroZoneLabel: "SPECIALISTISCHE LIJN",
      heroZoneValue: "AMR/AGV MEMORY-POLYMEER",
      heroImageAlt: "Gele flexibele memory-polymeer veiligheidsbarrière langs een geautomatiseerd magazijnpad",
      blueOceanBadge: "NIEUWE SPECIALISTISCHE LIJN · AUTOMATISERING",
      blueOceanTitle: "AMR/AGV-Rijpad Memory-Polymeer Barrières & Elastische Palen",
      blueOceanDesc:
        "Speciaal voor Goods-to-Person robotica en geautomatiseerde distributiecentra: 9,2–16,4 kJ PAS 13 energie-opname, LiDAR-vriendelijke balkhoogtes, >95 % vormherstel en tot 80 % lagere belasting op M16-vloerankers in QR/SLAM-vloeren.",
      blueOceanCta: "BEKIJK AMR/AGV SPECIFICATIES",
      linesBadge: "VIER KERNLIJNEN",
      linesTitle1: "VIER LIJNEN.",
      linesTitle2: "COMPLETE MAGAZIJNBESCHERMING.",
      linesDesc:
        "Van autonome AMR-rijpaden tot hoogbouw palletstellingen, laaddocks en -40 °C vrieshuizen — vergelijk per zone de juiste energieklasse en verankering.",
      viewAllLine: "BEKIJK LIJN",
      viewProduct: "SPECS & CAD",
      whyBadge: "ENGINEERING BASIS",
      whyTitle1: "GEBOUWD VOOR",
      whyTitle2: "DAGELIJKSE IMPACT",
      features: [
        {
          code: "01",
          title: "VLOERSPARENDE POLYMEERFLEX",
          desc: "Memory-polymeer elastomeren dempen aanrijdenergie over balk en paalkern, waardoor M16-vloerankers in vlakke betonvloeren heel blijven.",
        },
        {
          code: "02",
          title: "Q345 STAAL & ASTM A123 VERZINKT",
          desc: "6–12 mm stalen stijlbeschermers en 100 x 100 x 5 mm modulaire vangrails met thermische verzinking of RAL 1021 poedercoating.",
        },
        {
          code: "03",
          title: "SNELLE MONTAGE ZONDER LASWERK",
          desc: "Boutbare modules en boorvrije PE100 stellinghoezen installeer je tussen ploegendiensten zonder heetwerkvergunning of demontage.",
        },
        {
          code: "04",
          title: "VRIESHUIS -40 °C & MAATWERK RAL",
          desc: "Virgin PE100 blijft taai tot -40 °C. Modulelengtes, zelfsluitende poorten en bedrijfskleuren leveren we op maat volgens jouw CAD-plan.",
        },
      ],
      segmentsBadge: "TOEPASSINGSGEBIEDEN",
      segmentsTitle1: "AFGESTEMD OP",
      segmentsTitle2: "JOUW MAGAZIJNTYPE",
      segmentsDesc:
        "Elke magazijnzone heeft eigen eisen voor impactenergie, sensoren en temperatuur. Combineer staal en memory-polymeer doelgericht per rijpad.",
      challengesLabel: "OPERATIONELE UITDAGINGEN",
      processBadge: "DIRECTE FABRIEKSAANPAK",
      processTitle1: "ZO SPECIFICEREN TEAMS",
      processTitle2: "MET AEGIS SAFETY",
      processDesc:
        "Stuur je stellingaantallen, AMR-meters of CAD-plattegrond door. Onze export-engineers maken binnen 24 uur een stuklijst, ankeradvies en scherpe fabrieksofferte.",
      processCta: "START CAD- & OFFERTECHECK",
      reasons: [
        {
          title: "EIGEN STAAL- & POLYMEERPRODUCTIE",
          desc: "CNC-lasersnijden, robotlassen, thermisch verzinken, poedercoaten en PE100/MDPE-verwerking met ISO 9001 batch-traceerbaarheid.",
        },
        {
          title: "PAS 13 & OSHA TECHNISCHE BLADEN",
          desc: "Heldere specificaties met impactenergie-referenties (kJ / lbs), doorbuigingsruimte, minimale vloerdikte en M16-ankerpatroon.",
        },
        {
          title: "48-UURS CAD- & STUKLIJSTCHECK",
          desc: "Controle van jouw PDF- of DWG-tekening op AMR LiDAR-balkhoogtes, stellingvrijheid en plaatsing van zelfsluitende looppoorten.",
        },
        {
          title: "WERELDWIJDE FCL / LCL & DDP LEVERING",
          desc: "Container-geoptimaliseerde exportverpakking vanuit Ningbo en Shanghai onder FOB, CIF of DDP naar Rotterdam, Antwerpen en wereldwijd.",
        },
      ],
      ctaBadge: "OFFERTE STARTEN",
      ctaTitle1: "KLAAR OM JE",
      ctaTitle2: "MAGAZIJNZONES",
      ctaTitle3: "VEILIG IN TE RICHTEN?",
      ctaDesc:
        "Stuur je stellingaantallen, AMR-meters of plattegrond. Je ontvangt binnen 24 uur een gespecificeerde offerte inclusief ankeradvies.",
      ctaBtn: "VRAAG TECHNISCHE REVIEW AAN",
    },
    productsPage: {
      badge: "INDUSTRIËLE PRODUCTCATALOGUS",
      h1: "AMR Polymeer Barrières, Stellingbescherming & Palen",
      subtitle:
        "Vergelijk alle vier aanrijdbeveiligingslijnen met PAS 13 energiereferenties, verankering en vriesgeschikte temperatuurbereiken.",
      allTab: "ALLE PRODUCTEN",
      blueOceanTag: "AMR/AGV SPECIALIST",
      applicationsLabel: "TOEPASSINGEN",
      requestQuote: "OFFERTE AANVRAGEN",
      viewDetails: "BEKIJK SPECIFICATIES",
      emptyTitle: "GEEN PRODUCTEN IN DIT FILTER",
      emptySubtitle: "Kies hierboven een andere productlijn om specificaties te bekijken.",
      specBadge: "SPECIFICATIEVERGELIJKING",
      specTitle: "AMR Polymeer, Stellingbescherming, Hekwerk & Palen naast elkaar",
      specColLabel: "Kenmerk",
      specFootnote:
        "Representatieve waarden van standaard AEGIS uitvoeringen. Stem exacte doorbuigingsruimte en betonvloereisen vooraf af met onze engineers.",
      priceBadge: "MARKTPRIJS-BENCHMARK",
      priceTitle: "Waargenomen Distributeursprijzen (Geen AEGIS Offerte)",
      priceIntro:
        "Publiek waargenomen richtprijzen in de groothandel. AEGIS levert directe fabrieksoffertes op maat op basis van specificatie en projectvolume.",
      faqBadge: "ENGINEERING & NORMEN FAQ",
      faqTitle: "Vragen over Richtlijnen, Impactenergie & Materiaalkeuze",
      customBadge: "MAATWERK & OEM",
      customTitle1: "AFWIJKENDE MATEN",
      customTitle2: "OF RAL-KLEUR NODIG?",
      customDesc:
        "Stuur je magazijn-CAD, AMR-afmetingen of staanderprofiel. Wij passen balkhoogtes, hoekoplossingen en RAL-afwerkingen aan op jouw project.",
      customCta: "MAIL ENGINEERING DESK",
    },
    productDetail: {
      breadcrumbHome: "Home",
      breadcrumbProducts: "Producten",
      blueOceanPill: "AMR/AGV SPECIALIST SERIE",
      standardLabel: "REFERENTIENORM",
      specsTitle: "TECHNISCHE SPECIFICATIES",
      applicationsTitle: "AANBEVOLEN TOEPASSINGEN",
      mountingTitle: "MONTAGE- & VERANKERINGSADVIES",
      requestQuoteBtn: "OFFERTE VOOR DIT PRODUCT",
      whatsappBtn: "VRAAG VIA WHATSAPP",
      emailBtn: "MAIL ENGINEERING DESK",
      relatedTitle: "GERELATEERDE BEVEILIGINGSSYSTEMEN",
      backToCatalog: "TERUG NAAR CATALOGUS",
    },
    about: {
      badge: "OVER AEGIS INDUSTRIAL SAFETY",
      h1: "Fabrikant Magazijn Aanrijdbeveiliging & Export Engineering",
      subtitle:
        "Gespecialiseerd in Q345 stalen stellingbeschermers, modulaire vangrails, flexibele PE100 aanrijdpalen en memory-polymeer AMR/AGV-barrières.",
      engineeringBadge: "PRODUCTIE & KWALITEITSBORGING",
      engineeringTitle1: "GEÏNTEGREERDE STAAL- &",
      engineeringTitle2: "POLYMEERPRODUCTIE",
      engineeringDesc:
        "Van CNC-staalbewerking en thermisch verzinken tot extrusie en vormgeving van virgin PE100/MDPE-polymeer: elke productierun volgt ISO 9001 materiaaltraceerbaarheid en maatcontrole.",
      capabilities: [
        "CNC-LASERSNIJDEN",
        "ROBOTLASSEN",
        "THERMISCH VERZINKEN (ASTM A123)",
        "RAL 1021 POEDERCOATING",
        "PE100 / MDPE EXTRUSIE",
        "MEMORY-POLYMEER PRODUCTIE",
        "MAAT- & ANKERCONTROLE",
        "48-UURS CAD-LAYOUT CHECK",
      ],
      facilityImgAlt: "Industrieel distributiecentrum beveiligd met stalen en polymeer aanrijdbeveiliging",
      standardsBadge: "RICHTLIJNEN & ONTWERPREFERENTIES",
      industriesBadge: "LOGISTIEKE SECTOREN",
      industries: [
        "AMR / AGV AUTOMATISERING",
        "E-COMMERCE FULFILMENT",
        "KOEL- & VRIESHUIZEN (-40 °C)",
        "3PL & CROSS-DOCKING",
        "AUTOMOTIVE DISTRIBUTIE",
        "FARMA & CLEAN LOGISTIEK",
        "FOOD & BEVERAGE OPSLAG",
        "PRODUCTIEHALLEN",
      ],
      solutionsBadge: "ONTDEK ALLE VIER PRODUCTLIJNEN",
      faqBadge: "VEELGESTELDE VRAGEN",
      faqTitle1: "MAGAZIJNVEILIGHEID",
      faqTitle2: "ENGINEERING FAQ",
    },
    contact: {
      badge: "OFFERTE & CAD-ADVIES",
      h1: "Offerte Magazijn Aanrijdbeveiliging Aanvragen",
      subtitle:
        "Deel je rijpadlengtes, stellingstaanders of AMR-plattegrond. Binnen 24 uur ontvang je een gespecificeerde offerte inclusief ankeradvies en levertijd.",
      invalidBanner: "Vul eerst de gemarkeerde verplichte velden in voordat je de aanvraag verzendt.",
      nameLabel: "NAAM",
      namePlaceholder: "Voor- en achternaam",
      emailLabel: "ZAKELIJK E-MAILADRES",
      emailPlaceholder: "naam@bedrijf.nl",
      companyLabel: "BEDRIJF / LOCATIE",
      companyPlaceholder: "Bedrijfsnaam of magazijnlocatie",
      phoneLabel: "TELEFOON / WHATSAPP",
      phonePlaceholder: "Internationaal nummer of WhatsApp",
      productLabel: "GEWENSTE PRODUCTLIJN",
      productDefault: "Kies productlijn of artikel",
      productCustom: "Compleet magazijnproject / OEM maatwerk",
      qtyLabel: "GESCHAT AANTAL OF METERS",
      qtyPlaceholder: "bijv. 120 m AMR-barrière + 200 stijlbeschermers",
      detailsLabel: "PROJECT- & MAGAZIJNDETAILS",
      detailsPlaceholder:
        "Omschrijf je magazijnzones (AMR/AGV-paden, palletstellingen, laaddocks, vriestemperatuur), vloerdikte en gewenste leverplaats...",
      submitBtn: "OFFERTE-AANVRAAG VERZENDEN",
      successBadge: "AANVRAAG GEREED",
      successTitle1: "JE AANVRAAG",
      successTitle2: "IS ONTVANGEN",
      successDesc:
        "Bedankt. Wil je direct een CAD-tekening meesturen of snel schakelen met onze export-engineers? Mail naar sales@100guards.com of stuur een WhatsApp-bericht.",
      successActionEmail: "TEKENING MAILEN NAAR sales@100guards.com",
      successActionWa: "WHATSAPP +1 (786) 408-2951",
      directContactTitle: "DIRECT EXPORT CONTACT",
      deskTitle: "PRODUCTIE & VERSCHEPING",
      originLine: "Onze Q345 stalen stellingbeschermers worden hier geperst, gelast en thermisch verzinkt; flexibele PE100 aanrijdpalen worden in dezelfde fabriek in Ningbo gespoten vóór containerverlading.",
      hoursTitle: "BEREIKBAARHEID",
      hoursLines: [
        "MA–VR: 08:00 – 18:00 (GMT+8)",
        "E-MAIL & WHATSAPP AFGESTEMD OP EU / BENELUX / US",
        "STANDAARD REACTIETIJD: BINNEN 24 UUR",
      ],
      waCardTitle: "WHATSAPP ENGINEERING DESK",
      waCardSub: "DIRECT BEREIKBAAR: +1 (786) 408-2951",
      browseLinesBadge: "VERGELIJK PRODUCTLIJNEN",
      faqBadge: "BESTELLEN & EXPORT FAQ",
      faqTitle1: "OFFERTE &",
      faqTitle2: "LEVERINGSVOORWAARDEN",
      faqs: [
        {
          q: "Welke gegevens zorgen voor de snelste offerte?",
          a: "Vermeld de gewenste zones (AMR-rijpaden, palletstellingen, laaddocks), geschatte aantallen of strekkende meters, eventuele vriestemperatuur en je leverhaven of plaats (FOB/CIF/DDP).",
        },
        {
          q: "Kijken jullie vooraf mee met onze magazijn-CAD?",
          a: "Ja. Mail je PDF- of DWG-plattegrond naar sales@100guards.com. Binnen 48 uur controleren we paalafstanden, doorbuigingszones en het benodigde aantal M16-vloerankers.",
        },
        {
          q: "Welke leveringscondities bieden jullie richting Nederland en België?",
          a: "Wij verschepen LCL en FCL vanaf Ningbo en Shanghai op basis van FOB, CIF of DDP richting Rotterdam, Antwerpen en direct op locatie, inclusief paklijst en materiaaldocumentatie.",
        },
        {
          q: "Zijn proefstukken of eigen RAL-kleuren leverbaar?",
          a: "Standaard monstersecties versturen we per koerier ter beoordeling. Projectmatige RAL-poedercoating en doorgekleurd polymeer zijn op aanvraag beschikbaar.",
        },
      ],
    },
    resources: {
      badge: "TECHNISCHE KENNISBANK",
      h1Part1: "MAGAZIJNVEILIGHEID &",
      h1Part2: " PAS 13 GIDS",
      subtitle:
        "Praktische richtlijnen voor AMR/AGV memory-polymeer barrières, BSI PAS 13 impactenergie in Joule, stellingbescherming en vrieshuis-materialen. Controleer lokale wettelijke eisen altijd met je veiligheidskundige.",
      guides: [
        {
          tag: "GIDS 01 · AUTOMATISERING",
          title: "AMR/AGV-Rijpad Scheiding & LiDAR-Vrijheid Ontwerpen",
          summary:
            "Autonome robots rijden laag bij de vloer en vragen om een onbeschadigde, supervlakke betonvloer die door star staal snel beschadigd raakt.",
          bullets: [
            "Stem lage aanrijdbalken (180–350 mm) af op de robotbumper en houd het horizontale LiDAR-scanvlak vrij van obstructies.",
            "Gebruik memory-polymeer barrières (9,2–16,4 kJ) om M16-vloerankerkrachten tot 80 % te verlagen en QR-/SLAM-vloeren te beschermen.",
            "Houd minimaal 120–150 mm doorbuigingsruimte aan tussen de achterzijde van flexibele barrières en stellingen of laadstations.",
          ],
          note: "Referentie: BSI PAS 13:2017 principes voor doorbuigingszones bij flexibele barrières.",
        },
        {
          tag: "GIDS 02 · IMPACTENERGIE",
          title: "BSI PAS 13:2017 Impactenergie in Joule Begrijpen",
          summary:
            "Moderne magazijnbeveiliging reken je uit op kinetische impactenergie (E = 0,5 × m × v² × sin²θ) in plaats van alleen staaldikte.",
          bullets: [
            "Reken met voertuiggewicht + lading (kg), rijsnelheid (m/s) en realistische aanrijdhoek (45° schampaanrijding versus 90° bij docks).",
            "Kies 9,2–16,4 kJ memory-polymeer voor AMR-vloten, palletwagens en looppaden; gebruik 20.000 J staal voor zware heftrucks.",
            "Controleer of de betonvloer (aanbevolen ≥150 mm C25/30) past bij de ankerbelasting van de gekozen barrière.",
          ],
          note: "Algemene engineering-richtlijn; laat projectberekeningen altijd ter plaatse beoordelen.",
        },
        {
          tag: "GIDS 03 · PALLETSTELLINGEN",
          title: "Checklist Stellingbescherming (OSHA 1910.176 & ANSI MH16.1)",
          summary:
            "Effectieve bescherming voorkomt dat aanrijdkrachten via de staandervoet de volledige palletstelling verzwakken.",
          bullets: [
            "Veranker Q345 stalen stijlbeschermers met 4x M16 ankers los van de stellingvoet direct in de vloer.",
            "Plaats doorlopende kopse stellingbeschermers voor dubbele rijen waar reachtrucks frequent draaien.",
            "Gebruik boorvrije PE100 HDPE-hoezen in huurmagazijnen waar boren in de betonvloer niet is toegestaan.",
          ],
          note: "Algemene informatie — stem definitieve keuringseisen af met je stellinginspecteur.",
        },
        {
          tag: "GIDS 04 · KOEL- & VRIESHUIZEN",
          title: "Vriesbestendig Polymeer (-40 °C) vs Thermisch Verzinkt Staal",
          summary:
            "In vriescellen en vochtige food-ruimtes worden standaard kunststoffen bros en gaat gelakt staal snel roesten.",
          bullets: [
            "Specificeer virgin PE100 HDPE of vriesgeschikt memory-polymeer (-30 °C / -40 °C) tegen brosse breuk bij koude impact.",
            "Kies in natte sluizen voor ASTM A123 thermisch verzinkt staal gecombineerd met RVS 304/316 vloerankers.",
            "Door-en-door gekleurd RAL 1021 polymeer voorkomt afbladderende verf nabij open voedings- of farmalijnen.",
          ],
          note: "Vraag bij je offerte direct naar materiaalbladen en RVS-voetplaatopties.",
        },
      ],
      ctaProducts: "BEKIJK PRODUCTCATALOGUS",
      ctaQuote: "VRAAG OFFERTE AAN",
      ctaAbout: "OVER AEGIS ENGINEERING",
    },
    legal: {
      privacyBadge: "PRIVACYVERKLARING",
      privacyTitle: "Privacyverklaring — 100guards.com",
      privacyUpdated: "Laatst bijgewerkt: 29 december 2026",
      privacySections: [
        {
          heading: "1. Verwerkingsverantwoordelijke & Contact",
          body: "Deze website (https://100guards.com) wordt beheerd door AEGIS Industrial Safety. Voor vragen over privacy, inzage of verwijdering kun je mailen naar sales@100guards.com of contact opnemen via WhatsApp +1 (786) 408-2951.",
        },
        {
          heading: "2. Zakelijke offertegegevens (B2B)",
          body: "Wanneer je een offerteformulier invult of tekeningen stuurt per e-mail of WhatsApp, gebruiken wij je zakelijke gegevens (naam, e-mail, bedrijf, telefoonnummer en projectspecificaties) uitsluitend om een technische offerte, CAD-check of levering uit te werken.",
        },
        {
          heading: "3. Analyse & serverlogs",
          body: "Wij gebruiken Google Analytics 4 (GA4) en standaard serverlogs om de website betrouwbaar te houden en zakelijke productinteresse te meten. Wij verkopen geen persoonsgegevens aan derden.",
        },
        {
          heading: "4. Bewaartermijn & jouw rechten",
          body: "Zakelijke aanvraaggegevens bewaren we niet langer dan nodig voor projectopvolging of wettelijke handelsadministratie. Je kunt op elk moment om inzage, correctie of verwijdering vragen via sales@100guards.com.",
        },
      ],
      termsBadge: "VOORWAARDEN & LEVERANCIERSGEGEVENS",
      termsTitle: "Zakelijke Voorwaarden & Leveranciersgegevens",
      termsUpdated: "Laatst bijgewerkt: 29 december 2026",
      termsSections: [
        {
          heading: "1. Leveranciersinformatie",
          body: "AEGIS Industrial Safety — Export Engineering Desk, Hangzhou Bay Industrial Zone, Zhejiang, China. E-mail: sales@100guards.com | Telefoon / WhatsApp: +1 (786) 408-2951 | Website: https://100guards.com.",
        },
        {
          heading: "2. Zakelijke offertes & specificaties",
          body: "Alle informatie op 100guards.com is gericht op zakelijke afnemers (B2B). Specificaties, PAS 13/OSHA-referenties en marktbenchmarks zijn indicatief; definitieve maatvoering, ankersets en Incoterms (FOB/CIF/DDP) worden schriftelijk in de offerte bevestigd.",
        },
        {
          heading: "3. Geschiktheid & installatie op locatie",
          body: "De definitieve keuze en verankering van aanrijdbeveiliging hangt af van voertuigmassa, snelheid, betonvloerkwaliteit en lokale veiligheidseisen. Laat het eindontwerp altijd beoordelen door een deskundige op locatie.",
        },
        {
          heading: "4. Intellectueel eigendom",
          body: "Alle teksten, vergelijkingstabellen en technische documentatie op 100guards.com blijven eigendom van AEGIS Industrial Safety tenzij anders vermeld.",
        },
      ],
    },
  },
};
