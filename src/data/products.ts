export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  specs: string[];
  applications: string[];
  image: string;
  gallery: string[];
  category: string;
  features: { label: string; value: string }[];
}

export const rackProtectorFaqs = [
  {
    question: "What are rack protectors used for?",
    answer:
      "Rack protectors and rack guards help shield pallet-rack uprights, columns, corners, and exposed rack ends from routine forklift and pallet contact. Confirm the product fit and performance with the supplier before specification.",
  },
  {
    question: "What is the difference between a column protector and an end-of-rack protector?",
    answer:
      "A column protector is generally selected for an individual rack upright or column, while an end-of-rack protector is intended for the exposed end frame or aisle entry. The correct choice depends on the rack geometry and traffic path.",
  },
  {
    question: "Are these warehouse rack protectors certified?",
    answer:
      "Certification, material, dimensions, mounting method, and impact performance are supplier confirmation items for this image-led product batch. Request current technical documents and verify compatibility before ordering.",
  },
];

export const products: Product[] = [
  // ==========================================
  // LINE 1: RACK PROTECTOR
  // ==========================================
  {
    id: "steel-rack-column-guards",
    name: "Heavy-Duty Steel Rack Column Guards",
    tagline: "OSHA-Compliant Forklift Impact Protection for Pallet Rack Uprights",
    description:
      "Engineered from 8-12mm Q345 structural steel with full-penetration welds and hot-dip galvanized finish. Designed to absorb multi-ton forklift impacts and prevent catastrophic rack collapse. Compatible with Teardrop, Interlake, Ridg-U-Rak, and all major pallet rack systems. Bolt-on installation — no welding, no rack disassembly required.",
    specs: [
      "Material: Q235 / Q345 Structural Steel",
      "Thickness: 6mm / 8mm / 10mm / 12mm",
      "Finish: Hot-Dip Galvanized ASTM A123 / Powder Coat Yellow",
      "Height: 300mm — 1200mm (custom available)",
      "Base Plate: 10mm with 4x M16 Anchor Bolts",
      "Impact Rating: 15,000 lbs @ 5 mph",
      "Compliance: OSHA 1910.176, ANSI MH16.1, ISO 9001",
    ],
    applications: [
      "Amazon FBA Mega-Distribution Centers",
      "Cold Storage & Freezer Warehouses",
      "Automotive Parts DC (Heavy Pallet Loads)",
      "3PL Cross-Dock Logistics Hubs",
      "Big-Box Retail Distribution Centers",
    ],
    image: "/images/warehouse-protection/steel-rack-column-guard.webp",
    gallery: ["/images/warehouse-protection/steel-rack-column-guard.webp", "/images/warehouse-protection/rack-protection-post.webp"],
    category: "Rack Protector",
    features: [
      { label: "Impact Rating", value: "15,000 lbs" },
      { label: "Steel Grade", value: "Q345 Structural" },
      { label: "Corrosion", value: "C5-M Marine Rated" },
      { label: "Install Time", value: "<2 min per guard" },
    ],
  },
  {
    id: "hdpe-rack-end-guards",
    name: "HDPE Shock-Absorbing Rack End Guards",
    tagline: "Flexible Impact Protection with Memory-Return Technology for Rack Legs",
    description:
      "Manufactured from 100% virgin PE100-grade HDPE with 5% carbon black UV stabilization. Proprietary double-wall corrugated core absorbs impact energy through controlled deformation and returns to original shape within seconds. Universal bolt-on bracket fits 90%+ rack brands. Ideal for narrow aisles and high-traffic pick zones.",
    specs: [
      "Material: Virgin HDPE PE100 + Carbon Black UV",
      "Wall Construction: Double-Wall Corrugated Core",
      "Height: 300mm / 450mm / 600mm",
      "Buffer Layer: 25mm Shock-Absorbing PU Insert",
      "Operating Temperature: -40°C to +80°C",
      "Impact Recovery: >95% Shape Retention",
      "Mounting: Universal 4x M16 Bolt Pattern",
      "Color: Safety Yellow / Orange / Custom RAL",
    ],
    applications: [
      "Selective Pallet Rack Aisle Entry",
      "Drive-In / Drive-Through Rack Systems",
      "Push-Back Rack Upright Protection",
      "Cantilever Rack Leg Guards",
      "Narrow Aisle & VNA Warehouse Configurations",
    ],
    image: "/images/warehouse-protection/hdpe-rack-end-guard.webp",
    gallery: ["/images/warehouse-protection/hdpe-rack-end-guard.webp", "/images/warehouse-protection/warehouse-collision-protection-post.webp"],
    category: "Rack Protector",
    features: [
      { label: "Shape Recovery", value: ">95%" },
      { label: "Temp Range", value: "-40°C to +80°C" },
      { label: "UV Life", value: "15+ Years Outdoor" },
      { label: "Rack Compatibility", value: "90%+ Brands" },
    ],
  },

  // ==========================================
  // LINE 2: WAREHOUSE BARRIER
  // ==========================================
  {
    id: "modular-steel-barriers",
    name: "Modular Steel Safety Barrier System",
    tagline: "Configurable Heavy-Duty Perimeter Protection for Warehouse Traffic",
    description:
      "100mm x 100mm x 5mm heavy-wall steel tube barrier system with 8-bolt flange joint connectors. Configure single, double, or triple rail heights. Hot-dip galvanized with optional powder coat finish. Interlocking base plates create continuous protection runs without gaps. Exceeds PAS 13 safety barrier testing standards with 20,000 Joule impact rating.",
    specs: [
      "Tube Profile: 100mm x 100mm x 5mm Steel SHS",
      "Rail Configuration: Single / Double / Triple (500mm-1500mm)",
      "Module Length: 1,500mm / 2,000mm / 2,500mm",
      "Connector: 8-Bolt Flange Joint System",
      "Base Plate: 250mm x 250mm x 12mm Steel",
      "Impact Rating: 20,000 Joules (PAS 13 Tested)",
      "Finish: Hot-Dip Galvanized + Optional RAL Powder Coat",
      "Surface Mount or Cast-In Options Available",
    ],
    applications: [
      "Loading Dock Edge Protection & Fall Prevention",
      "Mezzanine Perimeter Guarding",
      "Forklift Traffic Lane Separation",
      "Pedestrian Walkway Demarcation",
      "Machine & Hazardous Area Guarding",
    ],
    image: "/images/warehouse-protection/modular-steel-warehouse-barrier.webp",
    gallery: ["/images/warehouse-protection/modular-steel-warehouse-barrier.webp", "/images/warehouse-protection/industrial-crash-barrier.webp"],
    category: "Warehouse Barrier",
    features: [
      { label: "Impact Energy", value: "20,000 Joules" },
      { label: "Rail Heights", value: "1 / 2 / 3 Rails" },
      { label: "Module Span", value: "Up to 2.5m" },
      { label: "Certification", value: "PAS 13 + OSHA" },
    ],
  },
  {
    id: "dock-barrier-systems",
    name: "Loading Dock Barrier & Bumper Systems",
    tagline: "Heavy-Duty Dock Edge Protection & Vehicle Restraint Safety",
    description:
      "Complete loading dock safety package including laminated rubber dock bumpers (60 Shore A), steel-backed wheel chocks, and dock edge barrier rails. Engineered for repeated trailer impacts at high-volume distribution centers. Non-slip base with reflective hi-viz markings for 24/7 operations. OSHA-compliant trailer restraint safety.",
    specs: [
      "Dock Bumper: Laminated Natural Rubber (60 Shore A)",
      "Bumper Backing: 6mm Steel Plate, Zinc Plated",
      "Bumper Thickness: 100mm / 200mm / 300mm",
      "Bumper Length: 300mm / 450mm / 600mm",
      "Wheel Chock: Urethane-Rubber Composite, 8kg",
      "Barrier Rail: 100x100x5mm Steel, HDG",
      "Visibility: Retro-Reflective Hi-Viz Strips",
      "Compliance: OSHA 1910.176, ANSI MH30.3",
    ],
    applications: [
      "E-Commerce Fulfillment Center Docks",
      "Cross-Dock Logistics Transfer Stations",
      "Cold Chain Distribution Loading Bays",
      "Manufacturing Plant Receiving Docks",
      "Fleet Maintenance & Service Facilities",
    ],
    image: "/images/warehouse-protection/loading-dock-barrier.webp",
    gallery: ["/images/warehouse-protection/loading-dock-barrier.webp", "/images/warehouse-protection/warehouse-safety-guardrail.webp"],
    category: "Warehouse Barrier",
    features: [
      { label: "Rubber Hardness", value: "60 Shore A" },
      { label: "Bumper Thickness", value: "Up to 300mm" },
      { label: "Steel Backing", value: "6mm Zinc-Plated" },
      { label: "Visibility", value: "Retro-Reflective" },
    ],
  },

  // ==========================================
  // LINE 3: SAFETY BOLLARD
  // ==========================================
  {
    id: "hdpe-flexible-bollards",
    name: "HDPE Flexible Safety Bollards",
    tagline: "Energy-Absorbing Bollards with 95%+ Shape Memory Recovery",
    description:
      "Manufactured from 100% virgin HDPE (PE100 grade) with proprietary energy-absorption chamber design. Deforms on impact to dissipate kinetic energy, then returns to original shape within seconds. UV-stabilized with 5% carbon black for 15+ year outdoor service life. Ideal for loading docks, pedestrian zones, rack aisle entries, and high-traffic warehouse corridors.",
    specs: [
      "Material: Virgin HDPE, PE100 Grade",
      "Diameter: 100mm / 150mm / 200mm",
      "Height Above Ground: 900mm / 1100mm / 1300mm",
      "Wall Thickness: 8mm — 15mm",
      "UV Protection: 5% Carbon Black (ISO 4892)",
      "Operating Temperature: -40°C to +80°C",
      "Impact Recovery: >95% Shape Retention",
      "Mounting: Surface-Mount / Core-Drilled / Bolt-Down",
      "Color: Safety Yellow / Orange / Custom RAL",
    ],
    applications: [
      "Loading Dock Perimeters & Bay Separation",
      "Pedestrian Walkway & Forklift Lane Segregation",
      "Pallet Rack Aisle Entry Protection",
      "Cold Chain & Freezer Facility Traffic Control",
      "Manufacturing Plant Floor Demarcation",
    ],
    image: "/images/warehouse-protection/flexible-warehouse-bollard.webp",
    gallery: ["/images/warehouse-protection/flexible-warehouse-bollard.webp", "/images/warehouse-protection/forklift-impact-bollard.webp"],
    category: "Safety Bollard",
    features: [
      { label: "Shape Recovery", value: ">95%" },
      { label: "Diameter", value: "100-200mm" },
      { label: "UV Service Life", value: "15+ Years" },
      { label: "Install Method", value: "Surface / Core / Bolt" },
    ],
  },
  {
    id: "steel-safety-bollards",
    name: "Steel Pipe Safety Bollards",
    tagline: "Fixed Heavy-Duty Bollards for Maximum Asset & Perimeter Protection",
    description:
      "Heavy-wall structural steel pipe bollards with concrete-filled core for maximum rigidity and impact resistance. Hot-dip galvanized with optional powder coat finish in safety yellow or custom RAL colors. Ideal for protecting building columns, electrical panels, fire hydrants, mezzanine supports, and critical infrastructure from forklift strikes.",
    specs: [
      "Pipe: 114mm / 168mm OD, Schedule 40 / 80 Steel",
      "Wall Thickness: 6mm — 11mm",
      "Core Fill: Reinforced Concrete for Added Mass",
      "Height Above Ground: 900mm / 1100mm / 1300mm",
      "Embedment Depth: 300mm — 500mm Below Grade",
      "Finish: Hot-Dip Galvanized + Powder Coat",
      "Cap Style: Domed / Flat / Removable",
      "Color: Safety Yellow / Orange / Custom RAL",
      "Optional: Hi-Viz Reflective Tape Banding",
    ],
    applications: [
      "Building Column & Structural Protection",
      "Electrical Panel & Fire Hydrant Guarding",
      "Mezzanine Support Column Shielding",
      "Overhead Door & Dock Leveler Protection",
      "Outdoor Perimeter & Gate Post Bollards",
    ],
    image: "/images/warehouse-protection/steel-safety-bollard.webp",
    gallery: ["/images/warehouse-protection/steel-safety-bollard.webp", "/images/warehouse-protection/warehouse-isolation-barrier.webp"],
    category: "Safety Bollard",
    features: [
      { label: "Pipe OD", value: "114mm / 168mm" },
      { label: "Wall Thickness", value: "Up to 11mm" },
      { label: "Core Fill", value: "Reinforced Concrete" },
      { label: "Embedment", value: "Up to 500mm" },
    ],
  },

  {
    id: "heavy-duty-rack-column-protector",
    name: "Heavy-Duty Rack Column Protector",
    tagline: "Warehouse Pallet Rack Upright Impact Protection",
    description: "A heavy-duty rack protector for warehouse pallet rack uprights and columns, suited to facilities reviewing rack guards for forklift traffic. Confirm material, dimensions, mounting method, impact rating, and certification with the supplier before specification.",
    specs: ["Material: Supplier confirmation pending", "Fit: Supplier confirmation pending", "Mounting: Supplier confirmation pending", "Certification: Supplier confirmation pending"],
    applications: ["Pallet Rack Uprights", "Warehouse Aisle Entries", "Forklift Traffic Zones"],
    image: "/images/warehouse-protection/heavy-duty-rack-column-protector.webp",
    gallery: ["/images/warehouse-protection/heavy-duty-rack-column-protector.webp"],
    category: "Rack Protector",
    features: [
      { label: "Material", value: "Supplier confirmation pending" },
      { label: "Dimensions", value: "Supplier confirmation pending" },
      { label: "Mounting", value: "Supplier confirmation pending" },
      { label: "Certification", value: "Supplier confirmation pending" },
    ],
  },
  {
    id: "pvc-rack-column-protector",
    name: "PVC Rack Column Protector",
    tagline: "Flexible Warehouse Rack Upright Protection",
    description: "A flexible column protector intended for warehouse pallet rack uprights and rack guards in high-traffic aisles. Confirm PVC formulation, size range, mounting method, impact performance, and certification with the supplier.",
    specs: ["Material: Supplier confirmation pending", "Fit: Supplier confirmation pending", "Mounting: Supplier confirmation pending", "Certification: Supplier confirmation pending"],
    applications: ["Pallet Rack Columns", "Distribution Centers", "High-Traffic Aisles"],
    image: "/images/warehouse-protection/pvc-rack-column-protector.webp",
    gallery: ["/images/warehouse-protection/pvc-rack-column-protector.webp"],
    category: "Rack Protector",
    features: [
      { label: "Material", value: "Supplier confirmation pending" },
      { label: "Dimensions", value: "Supplier confirmation pending" },
      { label: "Mounting", value: "Supplier confirmation pending" },
      { label: "Certification", value: "Supplier confirmation pending" },
    ],
  },
  {
    id: "steel-rack-corner-guard",
    name: "Steel Rack Corner Guard",
    tagline: "Warehouse Rack Corner and Upright Impact Guard",
    description: "A steel rack guard for warehouse rack uprights and exposed rack corners. Confirm steel grade, thickness, dimensions, anchoring, and certification with the supplier.",
    specs: ["Material: Supplier confirmation pending", "Fit: Supplier confirmation pending", "Mounting: Supplier confirmation pending", "Certification: Supplier confirmation pending"],
    applications: ["Rack Corners", "Pallet Rack Uprights", "Forklift Impact Zones"],
    image: "/images/warehouse-protection/steel-rack-corner-guard.webp",
    gallery: ["/images/warehouse-protection/steel-rack-corner-guard.webp"],
    category: "Rack Protector",
    features: [
      { label: "Material", value: "Supplier confirmation pending" },
      { label: "Dimensions", value: "Supplier confirmation pending" },
      { label: "Mounting", value: "Supplier confirmation pending" },
      { label: "Certification", value: "Supplier confirmation pending" },
    ],
  },
  {
    id: "pvc-rack-end-guard",
    name: "PVC Rack End Guard",
    tagline: "Flexible Protection for Warehouse Rack Ends",
    description: "A flexible end-of-rack protector for warehouse aisles and exposed pallet-rack end frames. Confirm material, dimensions, mounting method, impact performance, and certification with the supplier.",
    specs: ["Material: Supplier confirmation pending", "Fit: Supplier confirmation pending", "Mounting: Supplier confirmation pending", "Certification: Supplier confirmation pending"],
    applications: ["Rack End Frames", "Aisle Entrances", "Warehouse Traffic Routes"],
    image: "/images/warehouse-protection/pvc-rack-end-guard.webp",
    gallery: ["/images/warehouse-protection/pvc-rack-end-guard.webp"],
    category: "Rack Protector",
    features: [
      { label: "Material", value: "Supplier confirmation pending" },
      { label: "Dimensions", value: "Supplier confirmation pending" },
      { label: "Mounting", value: "Supplier confirmation pending" },
      { label: "Certification", value: "Supplier confirmation pending" },
    ],
  },
  {
    id: "yellow-rack-column-protector",
    name: "Yellow Rack Column Protector",
    tagline: "High-Visibility Warehouse Rack Upright Protection",
    description: "A high-visibility protector for warehouse pallet rack columns. Confirm material, dimensions, mounting method, impact performance, and certification with the supplier.",
    specs: ["Material: Supplier confirmation pending", "Fit: Supplier confirmation pending", "Mounting: Supplier confirmation pending", "Certification: Supplier confirmation pending"],
    applications: ["Pallet Rack Uprights", "Forklift Aisles", "Warehouse Storage Zones"],
    image: "/images/warehouse-protection/yellow-rack-column-protector.webp",
    gallery: ["/images/warehouse-protection/yellow-rack-column-protector.webp"],
    category: "Rack Protector",
    features: [
      { label: "Material", value: "Supplier confirmation pending" },
      { label: "Dimensions", value: "Supplier confirmation pending" },
      { label: "Mounting", value: "Supplier confirmation pending" },
      { label: "Certification", value: "Supplier confirmation pending" },
    ],
  },
  {
    id: "steel-angle-rack-guard",
    name: "Steel Angle Rack Guard",
    tagline: "L-Profile Protection for Warehouse Rack Uprights",
    description: "An L-profile rack guard for exposed warehouse rack uprights and corners. Confirm steel grade, thickness, dimensions, anchoring, and certification with the supplier.",
    specs: ["Material: Supplier confirmation pending", "Fit: Supplier confirmation pending", "Mounting: Supplier confirmation pending", "Certification: Supplier confirmation pending"],
    applications: ["Rack Corners", "Rack Upright Bases", "Forklift Impact Zones"],
    image: "/images/warehouse-protection/steel-angle-rack-guard.webp",
    gallery: ["/images/warehouse-protection/steel-angle-rack-guard.webp"],
    category: "Rack Protector",
    features: [
      { label: "Material", value: "Supplier confirmation pending" },
      { label: "Dimensions", value: "Supplier confirmation pending" },
      { label: "Mounting", value: "Supplier confirmation pending" },
      { label: "Certification", value: "Supplier confirmation pending" },
    ],
  },
  {
    id: "warehouse-rack-upright-guard",
    name: "Warehouse Rack Upright Guard",
    tagline: "Warehouse-Aisle Protection for Rack Uprights",
    description: "A warehouse rack upright guard shown in a pallet storage environment. Confirm material, dimensions, mounting method, impact performance, and certification with the supplier.",
    specs: ["Material: Supplier confirmation pending", "Fit: Supplier confirmation pending", "Mounting: Supplier confirmation pending", "Certification: Supplier confirmation pending"],
    applications: ["Warehouse Rack Uprights", "Distribution Centers", "Forklift Traffic Areas"],
    image: "/images/warehouse-protection/warehouse-rack-upright-guard.webp",
    gallery: ["/images/warehouse-protection/warehouse-rack-upright-guard.webp"],
    category: "Rack Protector",
    features: [
      { label: "Material", value: "Supplier confirmation pending" },
      { label: "Dimensions", value: "Supplier confirmation pending" },
      { label: "Mounting", value: "Supplier confirmation pending" },
      { label: "Certification", value: "Supplier confirmation pending" },
    ],
  },
  {
    id: "yellow-pvc-rack-protector",
    name: "Yellow PVC Rack Protector",
    tagline: "High-Visibility Protection for Warehouse Rack Columns",
    description: "A high-visibility rack protector for warehouse pallet rack columns and exposed uprights. Confirm material, dimensions, mounting method, impact performance, and certification with the supplier.",
    specs: ["Material: Supplier confirmation pending", "Fit: Supplier confirmation pending", "Mounting: Supplier confirmation pending", "Certification: Supplier confirmation pending"],
    applications: ["Pallet Rack Columns", "Warehouse Aisles", "Forklift Impact Zones"],
    image: "/images/warehouse-protection/yellow-pvc-rack-protector.webp",
    gallery: ["/images/warehouse-protection/yellow-pvc-rack-protector.webp"],
    category: "Rack Protector",
    features: [
      { label: "Material", value: "Supplier confirmation pending" },
      { label: "Dimensions", value: "Supplier confirmation pending" },
      { label: "Mounting", value: "Supplier confirmation pending" },
      { label: "Certification", value: "Supplier confirmation pending" },
    ],
  },
  {
    id: "flexible-rack-column-guard",
    name: "Flexible Rack Column Guard",
    tagline: "Flexible Impact Protection for Warehouse Pallet Racks",
    description: "A flexible column guard for warehouse pallet rack uprights. Confirm material, dimensions, mounting method, impact performance, and certification with the supplier.",
    specs: ["Material: Supplier confirmation pending", "Fit: Supplier confirmation pending", "Mounting: Supplier confirmation pending", "Certification: Supplier confirmation pending"],
    applications: ["Rack Uprights", "High-Traffic Aisles", "Warehouse Distribution Centers"],
    image: "/images/warehouse-protection/flexible-rack-column-guard.webp",
    gallery: ["/images/warehouse-protection/flexible-rack-column-guard.webp"],
    category: "Rack Protector",
    features: [
      { label: "Material", value: "Supplier confirmation pending" },
      { label: "Dimensions", value: "Supplier confirmation pending" },
      { label: "Mounting", value: "Supplier confirmation pending" },
      { label: "Certification", value: "Supplier confirmation pending" },
    ],
  },
];

export const productCategories = [
  {
    name: "Rack Protector",
    slug: "rack-protector",
    description:
      "Heavy-duty steel and HDPE guards for pallet rack uprights, columns, and rack end protection. OSHA & ANSI compliant. Bolt-on installation for all major rack brands.",
    count: 2,
    icon: "RP",
    heroImage: "/images/warehouse-protection/rack-protection-post.webp",
    keySpecs: ["15,000 lbs Impact", "Q345 Steel / PE100 HDPE", "OSHA 1910.176", "Bolt-On Install"],
  },
  {
    name: "Warehouse Barrier",
    slug: "warehouse-barrier",
    description:
      "Modular steel barrier systems, dock bumpers, and perimeter guarding for warehouse traffic management. PAS 13 certified. Configurable single/double/triple rail heights.",
    count: 2,
    icon: "WB",
    heroImage: "/images/warehouse-protection/warehouse-safety-guardrail.webp",
    keySpecs: ["20,000 J Impact", "1-3 Rail Config", "PAS 13 Certified", "Modular Design"],
  },
  {
    name: "Safety Bollard",
    slug: "safety-bollard",
    description:
      "Flexible HDPE and fixed steel bollards for asset protection, traffic separation, and perimeter security. UV-stabilized for 15+ year outdoor service life.",
    count: 2,
    icon: "SB",
    heroImage: "/images/warehouse-protection/forklift-impact-bollard.webp",
    keySpecs: ["95%+ Recovery", "PE100 / Schedule 80", "UV 15+ Years", "Surface & Embedded"],
  },
];

// ==========================================
// CUSTOMER SEGMENTS
// ==========================================
export const customerSegments = [
  {
    id: "overseas-warehouse",
    name: "Overseas Fulfillment Centers",
    tagline: "Amazon FBA, 3PL & Cross-Border E-Commerce Warehouses",
    description:
      "Overseas fulfillment centers — especially Amazon FBA Prep Centers, third-party logistics (3PL) warehouses, and cross-border e-commerce hubs in North America, Europe, and the Middle East — operate 24/7 with intense forklift traffic. A single rack collapse from a forklift strike can shut down operations, destroy inventory, and cause serious personnel injury. Our rack protectors and safety bollards are purpose-built for these high-velocity, high-volume environments.",
    painPoints: [
      "Forklifts operating 24/7 in narrow aisles — collision probability is extremely high",
      "Rack collapse = OSHA citation + inventory loss + fulfillment shutdown",
      "Local U.S. / EU distributors charge $150-$400 per steel column guard — massive margin opportunity for direct sourcing",
      "Need bolt-on, no-weld products that install during active operations without downtime",
      "Must comply with OSHA 1910.176 and local warehouse safety regulations",
    ],
    recommendedProducts: ["steel-rack-column-guards", "hdpe-rack-end-guards", "hdpe-flexible-bollards", "modular-steel-barriers"],
    stats: [
      { value: "65%", label: "of warehouse injuries involve forklift-material collisions" },
      { value: "$38K", label: "average OSHA fine per rack-safety violation" },
      { value: "72hrs", label: "typical downtime after a rack collapse incident" },
    ],
    image: "/images/warehouse-protection/warehouse-safety-guardrail.webp",
  },
  {
    id: "logistics-center",
    name: "Logistics & Distribution Centers",
    tagline: "Cross-Dock, Cold Chain & High-Throughput Distribution Hubs",
    description:
      "Modern logistics centers — from cross-dock transfer stations to temperature-controlled cold chain facilities and last-mile delivery hubs — face unique safety challenges. High trailer turnover at loading docks causes repeated bumper impacts. Pedestrian-forklift interaction zones require clear physical separation. Cold storage environments demand products rated for sub-zero temperatures without embrittlement. Our warehouse barriers and dock safety systems are engineered specifically for logistics-intensive operations.",
    painPoints: [
      "Loading docks take repeated trailer impacts — cheap bumpers fail within months",
      "Pedestrian-forklift shared zones create liability exposure without physical barriers",
      "Cold storage (-25°C) causes standard plastics to shatter — need HDPE rated to -40°C",
      "Cross-dock facilities need modular, reconfigurable barrier layouts as operations change",
      "Insurance underwriters increasingly require PAS 13-rated barrier systems for premium discounts",
    ],
    recommendedProducts: ["modular-steel-barriers", "dock-barrier-systems", "hdpe-flexible-bollards", "steel-safety-bollards"],
    stats: [
      { value: "35%", label: "of warehouse fatalities occur at loading docks" },
      { value: "$150K+", label: "average cost per forklift-pedestrian incident" },
      { value: "PAS 13", label: "standard now required by major insurers for coverage" },
    ],
    image: "/images/warehouse-protection/loading-dock-barrier.webp",
  },
];
