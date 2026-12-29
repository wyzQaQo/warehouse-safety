import type { Locale } from "@/lib/i18n";

export type CategorySlug =
  | "amr-agv-corridor"
  | "rack-protector"
  | "warehouse-barrier"
  | "safety-bollard";

export interface ProductFeature {
  label: string;
  value: string;
}

export interface ProductLocaleOverride {
  name: string;
  tagline: string;
  description: string;
  specs: string[];
  applications: string[];
  features: ProductFeature[];
  mountingNotes: string;
  imageAlt: string;
}

export interface Product {
  id: string;
  categorySlug: CategorySlug;
  category: string;
  isBlueOcean?: boolean;
  name: string;
  tagline: string;
  description: string;
  specs: string[];
  applications: string[];
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
  features: ProductFeature[];
  mountingNotes: string;
  impactStandard: string;
  locales: Record<Exclude<Locale, "en">, ProductLocaleOverride>;
}

export interface ProductCategory {
  slug: CategorySlug;
  name: string;
  icon: string;
  description: string;
  heroImage: string;
  heroAlt: string;
  keySpecs: string[];
  isBlueOcean?: boolean;
  locales: Record<
    Exclude<Locale, "en">,
    { name: string; description: string; keySpecs: string[]; heroAlt: string }
  >;
}

export interface CustomerSegment {
  id: string;
  name: string;
  tagline: string;
  description: string;
  painPoints: string[];
  recommendedProducts: string[];
  stats: { value: string; label: string }[];
  image: string;
  imageAlt: string;
  ctaLabel: string;
  locales: Record<
    Exclude<Locale, "en">,
    {
      name: string;
      tagline: string;
      description: string;
      painPoints: string[];
      stats: { value: string; label: string }[];
      imageAlt: string;
      ctaLabel: string;
    }
  >;
}

export interface FAQEntry {
  question: string;
  answer: string;
}

export const products: Product[] = [
  // =========================================================================
  // LINE 1 (BLUE OCEAN): AMR/AGV CORRIDOR FLEXIBLE POLYMER BARRIERS & BOLLARDS
  // =========================================================================
  {
    id: "amr-corridor-flexible-barrier",
    categorySlug: "amr-agv-corridor",
    category: "AMR/AGV Corridor Polymer",
    isBlueOcean: true,
    name: "AMR/AGV Corridor Memory-Polymer Guardrail",
    tagline: "Low-Deflection Flexible Polymer Barriers Engineered for Autonomous Mobile Robot Lanes",
    description:
      "Multi-layer memory-polymer (MDPE/HDPE elastomer composite) guardrail engineered specifically for AMR and AGV fulfillment aisles. Absorbs 9.2–12.6 kJ glancing and low-speed impacts under BSI PAS 13 test methodology while dissipating up to 80% of shear force before it reaches M16 floor anchors — preserving precision concrete slabs, QR navigation grids, and magnetic strips. Rail elevations are configurable to avoid interfering with horizontal LiDAR safety scanners.",
    specs: [
      "Polymer System: Virgin MDPE/HDPE Memory-Elastomer Composite (Through-Colored RAL 1021)",
      "Impact Energy Reference: 9.2–12.6 kJ (BSI PAS 13:2017 Glancing & 90-Degree Reference)",
      "Rail Elevation Options: 180 mm / 350 mm Low-Chassis Rail + Optional 520 mm Mid Rail",
      "LiDAR Compatibility: Matte High-Contrast Safety Yellow / Black Reflective Bands",
      "Shape Memory Recovery: >95% Elastic Return After Rated Impact",
      "Floor Anchor Protection: Internal Energy-Dissipating Post Core (4x M16 Mechanical/Chemical Anchors)",
      "Operating Temperature: -30°C to +60°C (Cold-Chain & Ambient Automated Hubs)",
      "Module Spans: 1,000 mm / 1,500 mm / 2,000 mm Center-to-Center",
    ],
    applications: [
      "Goods-to-Person AMR & AGV Fulfillment Corridors",
      "Automated Pallet Shuttle & AS/RS Aisle Transitions",
      "QR-Code & SLAM Navigation Floor Protection Zones",
      "Cold-Chain Automated Sorting Facilities (-30°C)",
    ],
    image: "/images/warehouse-protection/amr-polymer-corridor-barrier.webp",
    imageAlt: "Flexible yellow memory-polymer AMR and AGV corridor safety guardrail installed along an industrial warehouse lane",
    gallery: [
      {
        src: "/images/warehouse-protection/amr-polymer-corridor-barrier.webp",
        alt: "AMR/AGV corridor flexible memory-polymer guardrail beam and energy-absorbing post",
      },
      {
        src: "/images/warehouse-protection/amr-warehouse-corridor-scene.webp",
        alt: "Automated logistics facility corridor layout suited for AMR polymer lane guarding",
      },
    ],
    features: [
      { label: "PAS 13 Energy Ref.", value: "9.2–12.6 kJ" },
      { label: "Elastic Recovery", value: ">95% Memory" },
      { label: "Anchor Load Cut", value: "Up to 80%" },
      { label: "Cold Rating", value: "-30°C to +60°C" },
    ],
    mountingNotes:
      "Requires minimum 150 mm reinforced concrete slab (C25/30 or equivalent). Recessed stainless or zinc-plated M16 anchor kit prevents floor-level snagging near AMR wheels. Keep 120 mm minimum deflection clearance behind rail centerline.",
    impactStandard: "BSI PAS 13:2017 Reference / ISO 9001 QMS",
    locales: {
      de: {
        name: "AMR/AGV-Fahrweg Memory-Polymer-Rammschutzgeländer",
        tagline: "Flexibler Polymer-Rammschutz für FTF- und AMR-Roboterfahrwege im Lager",
        description:
          "Mehrschichtiges Memory-Polymer-Schutzgeländer (MDPE/HDPE-Elastomerverbund) speziell für AMR- und FTF-Automatisierungsgassen. Absorbiert 9,2–12,6 kJ Aufprallenergie nach BSI PAS 13-Prüfmethodik und reduziert die Scherkräfte auf M16-Bodenanker um bis zu 80 % — so bleiben Industrieböden, QR-Navigationsraster und LiDAR-Scanebenen zuverlässig geschützt.",
        specs: [
          "Werkstoff: MDPE/HDPE-Memory-Elastomer-Verbund, durchgefärbt RAL 1021",
          "Aufprallenergie-Referenz: 9,2–12,6 kJ (Referenz BSI PAS 13:2017)",
          "Holmhöhen: 180 mm / 350 mm Tiefschutzholm + optional 520 mm Mittelholm",
          "LiDAR-Kompatibilität: Kontrastreiche Gelb-/Schwarz-Geometrie ohne Streureflexion",
          "Rückstellvermögen: >95 % elastische Rückformung nach Nennaufprall",
          "Bodenschutz: Energieabsorbierender Pfostenkern (4x M16 Schwerlastanker)",
          "Temperaturbereich: -30 °C bis +60 °C (Tiefkühl- und Standardlager)",
          "Achsmaße: 1.000 mm / 1.500 mm / 2.000 mm modular erweiterbar",
        ],
        applications: [
          "Goods-to-Person AMR- und FTF-Transportkorridore",
          "Übergabebereiche an Shuttle- und automatischen Hochregallagern",
          "Schutz von Industrieböden mit QR- oder SLAM-Navigation",
          "Automatisierte Tiefkühl- und Pharma-Logistik (-30 °C)",
        ],
        features: [
          { label: "PAS 13 Referenz", value: "9,2–12,6 kJ" },
          { label: "Rückstellung", value: ">95 % Memory" },
          { label: "Ankerentlastung", value: "Bis zu 80 %" },
          { label: "Temperatur", value: "-30 °C bis +60 °C" },
        ],
        mountingNotes:
          "Empfohlene Bodenplatte mind. 150 mm Beton C25/30. Versenkte M16-Anker vermeiden Stolper- und Räderkanten im Roboterfahrweg. Mindestens 120 mm Durchbiegungsraum hinter der Holmachse einplanen.",
        imageAlt: "Gelbes flexibles Memory-Polymer-Rammschutzgeländer für AMR- und FTF-Fahrwege in einer Lagerhalle",
      },
      fr: {
        name: "Barrière Polymère à Mémoire de Forme pour Couloirs AMR/AGV",
        tagline: "Garde-corps flexible polymère conçu pour les allées de robots mobiles autonomes",
        description:
          "Barrière en polymère à mémoire de forme (composite élastomère MDPE/HDPE) développée pour les couloirs AMR et AGV. Elle absorbe 9,2 à 12,6 kJ selon la méthodologie de référence BSI PAS 13 tout en dissipant jusqu'à 80 % de l'effort transmis aux ancrages M16, préservant ainsi la planéité des dalles béton, les repères QR et les zones de balayage LiDAR.",
        specs: [
          "Matériau : Composite élastomère MDPE/HDPE teinté dans la masse (RAL 1021)",
          "Énergie d'impact de référence : 9,2 à 12,6 kJ (référence BSI PAS 13:2017)",
          "Hauteurs de lisse : 180 mm / 350 mm anti-châssis bas + option 520 mm",
          "Compatibilité LiDAR : Surface mate jaune sécurité haute visibilité",
          "Retour élastique : >95 % de récupération après impact nominal",
          "Protection de dalle : Noyau amortisseur interne (4 ancrages M16)",
          "Plage thermique : -30 °C à +60 °C (entrepôts secs et frigorifiques)",
          "Entraxes modulaires : 1 000 mm / 1 500 mm / 2 000 mm",
        ],
        applications: [
          "Couloirs de circulation AMR et AGV en préparation Goods-to-Person",
          "Interfaces navettes palettes et zones AS/RS automatisées",
          "Protection des dalles équipées de repères QR ou guidage SLAM",
          "Entrepôts automatisés à température dirigée (-30 °C)",
        ],
        features: [
          { label: "Réf. PAS 13", value: "9,2–12,6 kJ" },
          { label: "Retour forme", value: ">95 %" },
          { label: "Charge ancrage", value: "-80 % env." },
          { label: "Température", value: "-30 °C à +60 °C" },
        ],
        mountingNotes:
          "Dalle béton armé recommandée ≥ 150 mm (C25/30). Ancrages M16 affleurants évitant tout accrochage des roues de robots. Prévoir une zone de déflexion minimale de 120 mm derrière l'axe de la lisse.",
        imageAlt: "Barrière de sécurité industrielle en polymère jaune à mémoire de forme pour couloirs AMR et AGV",
      },
      nl: {
        name: "AMR/AGV-Rijpad Memory-Polymeer Aanrijdbeveiliging",
        tagline: "Flexibele polymeer vangrail speciaal voor autonome AMR- en AGV-robotroutes",
        description:
          "Meerlaagse memory-polymeer aanrijdbeveiliging (MDPE/HDPE-elastomeercomposiet) voor AMR- en AGV-rijpaden. Absorbeert 9,2–12,6 kJ impactenergie volgens de BSI PAS 13-referentiemethodiek en verlaagt de trek- en afschuifbelasting op M16-vloerankers tot 80 %, zodat betonvloeren, QR-navigatiecodes en LiDAR-scanzones onbeschadigd blijven.",
        specs: [
          "Materiaal: Door-en-door gekleurd MDPE/HDPE memory-elastomeer (RAL 1021)",
          "Impactenergie referentie: 9,2–12,6 kJ (BSI PAS 13:2017 referentiekader)",
          "Balkhoogtes: 180 mm / 350 mm lage chassisbalk + optionele 520 mm middenbalk",
          "LiDAR-afstemming: Matte hoge-contrast veiligheidsgeel/zwart uitvoering",
          "Vormherstel: >95 % elastisch herstel na nominale aanrijding",
          "Vloerbescherming: Energie-absorberende paalkern (4x M16 vloerankers)",
          "Temperatuurbereik: -30 °C tot +60 °C (koelhuizen en distributiecentra)",
          "Modulaire lengtes: 1.000 mm / 1.500 mm / 2.000 mm hart-op-hart",
        ],
        applications: [
          "Goods-to-Person AMR- en AGV-rijpaden in e-fulfilment",
          "Overgangszones bij shuttlestellingen en AS/RS-systemen",
          "Bescherming van vloeren met QR-codes of SLAM-navigatie",
          "Geautomatiseerde koel- en vriesmagazijnen (-30 °C)",
        ],
        features: [
          { label: "PAS 13 ref.", value: "9,2–12,6 kJ" },
          { label: "Vormherstel", value: ">95 %" },
          { label: "Ankerontlasting", value: "Tot 80 %" },
          { label: "Koelbestendig", value: "-30 °C tot +60 °C" },
        ],
        mountingNotes:
          "Minimaal 150 mm gewapende betonvloer (C25/30) vereist. Vlak afgewerkte M16-ankers voorkomen obstakels voor AMR-wielen. Houd minimaal 120 mm doorbuigingsruimte vrij achter de balkas.",
        imageAlt: "Gele flexibele memory-polymeer veiligheidsbarrière langs een AMR- en AGV-rijpad in een magazijn",
      },
    },
  },
  {
    id: "amr-pedestrian-segregation-rail",
    categorySlug: "amr-agv-corridor",
    category: "AMR/AGV Corridor Polymer",
    isBlueOcean: true,
    name: "AMR-to-Pedestrian Double-Rail Polymer Barrier",
    tagline: "Hybrid Low-Chassis Robot Guard + 1,100 mm Pedestrian Handrail Segregation System",
    description:
      "Dual-zone flexible memory-polymer barrier engineered for mixed human-robot distribution facilities. Combines a reinforced lower impact beam (12.8–16.4 kJ PAS 13 reference) that intercepts pallet jacks, forklifts, and heavy-payload AGVs with an upper 1,100 mm pedestrian handrail that prevents foot traffic from stepping into active autonomous zones. Non-conductive, zero-rust polymer requires no repainting.",
    specs: [
      "Overall Height: 1,100 mm Pedestrian Top Rail + Dual Lower Impact Beams",
      "Impact Energy Reference: 12.8–16.4 kJ (BSI PAS 13:2017 Combined Zone Reference)",
      "Material: High-Density Memory Polymer + Internal Shock-Compression Core",
      "Surface Properties: Non-Conductive, Chemical & Washdown Resistant, Paint-Free",
      "Access Options: Self-Closing Polymer Swing Gates (900 mm / 1,200 mm Clear Opening)",
      "Post Spacing: 1,200 mm / 1,500 mm Modular Bay Lengths",
      "Anchoring: Baseplate 220 x 220 mm, 4x M16 Heavy-Duty Anchors Included",
      "Temperature Range: -30°C to +60°C Indoor / Washdown Rated",
    ],
    applications: [
      "Human-Robot Picking & Packing Buffer Lanes",
      "Automated Conveyor & Sortation Walkway Perimeter",
      "Electronics, Food & Pharmaceutical Automated Warehouses",
      "Cross-Dock Pedestrian Safe Routes Adjacent to AGV Loops",
    ],
    image: "/images/warehouse-protection/amr-pedestrian-polymer-rail.webp",
    imageAlt: "Double-rail flexible yellow polymer pedestrian and AMR traffic segregation safety barrier in a warehouse",
    gallery: [
      {
        src: "/images/warehouse-protection/amr-pedestrian-polymer-rail.webp",
        alt: "AMR-to-pedestrian double-rail flexible polymer barrier with upper handrail",
      },
      {
        src: "/images/warehouse-protection/amr-polymer-corridor-barrier.webp",
        alt: "Low-chassis polymer impact beam detail for automated warehouse traffic lanes",
      },
    ],
    features: [
      { label: "PAS 13 Energy Ref.", value: "12.8–16.4 kJ" },
      { label: "System Height", value: "1,100 mm" },
      { label: "Maintenance", value: "Zero Repaint" },
      { label: "Gate Option", value: "Self-Closing" },
    ],
    mountingNotes:
      "Supplied pre-cut to CAD layout with numbered bay connectors and corner posts (90° / 45° / custom T-junctions). Self-closing pedestrian gates open inward away from AMR/AGV travel lanes.",
    impactStandard: "BSI PAS 13:2017 & OSHA 1910.29 Handrail Reference",
    locales: {
      de: {
        name: "AMR-Fußgänger-Doppelholm-Polymerbarriere (1.100 mm)",
        tagline: "Kombinierter Tiefaufprallschutz und Fußgänger-Leitgeländer für Mensch-Roboter-Zonen",
        description:
          "Zweizonen-Polymerbarriere für Logistikhallen mit gemischtem AMR-/FTF- und Personenverkehr. Verbindet einen verstärkten unteren Rammschutzholm (12,8–16,4 kJ nach BSI PAS 13-Referenz) gegen FTF und Flurförderzeuge mit einem 1.100 mm hohen Handlauf zur sicheren Abgrenzung von Fußwegen. Nichtleitend, korrosionsfrei und wartungsarm ohne Nachlackieren.",
        specs: [
          "Gesamthöhe: 1.100 mm Handlauf + doppelte untere Prallholme",
          "Aufprallenergie-Referenz: 12,8–16,4 kJ (BSI PAS 13:2017 Referenz)",
          "Werkstoff: Memory-Polymer mit integriertem Stoßdämpfungskern",
          "Eigenschaften: Nichtleitend, chemikalien- und reinigungsbeständig",
          "Durchgänge: Selbstschließende Polymer-Schwenktüren (900 / 1.200 mm)",
          "Pfostenabstand: 1.200 mm / 1.500 mm Systemraster",
          "Befestigung: Fußplatte 220 x 220 mm, 4x M16 Anker inklusive",
          "Einsatztemperatur: -30 °C bis +60 °C",
        ],
        applications: [
          "Kommissionier- und Packzonen neben AMR-/FTF-Routen",
          "Personenwege entlang von Fördertechnik und Sortern",
          "Elektronik-, Lebensmittel- und Pharma-Automationslager",
          "Sichere Fußgängerführung im Cross-Docking",
        ],
        features: [
          { label: "PAS 13 Referenz", value: "12,8–16,4 kJ" },
          { label: "Bauhöhe", value: "1.100 mm" },
          { label: "Wartung", value: "Lackierfrei" },
          { label: "Tür-Option", value: "Selbstschließend" },
        ],
        mountingNotes:
          "Lieferung vorkonfektioniert nach Ihrem CAD-Layout inkl. 90°-/45°-Eckpfosten. Selbstschließende Personentüren öffnen stets zum geschützten Gehweg hin.",
        imageAlt: "Gelbe doppelholmige Polymer-Schutzbarriere zur Trennung von Fußgängern und AMR-Fahrwegen im Lager",
      },
      fr: {
        name: "Barrière Polymère Double Lisse Séparation AMR / Piétons",
        tagline: "Protection basse anti-châssis et garde-corps piéton 1 100 mm pour zones mixtes",
        description:
          "Barrière polymère double zone conçue pour les entrepôts associant opérateurs et flottes AMR/AGV. Elle associe une poutre d'impact inférieure (12,8 à 16,4 kJ, référence PAS 13) à un garde-corps piéton de 1 100 mm empêchant toute intrusion dans les allées automatisées. Polymère non conducteur, sans corrosion et sans retouche peinture.",
        specs: [
          "Hauteur totale : 1 100 mm avec main courante + double lisse d'impact basse",
          "Énergie d'impact de référence : 12,8 à 16,4 kJ (référence BSI PAS 13:2017)",
          "Matériau : Polymère à mémoire de forme et noyau de compression interne",
          "Propriétés : Non conducteur, lavable, résistant aux agents chimiques",
          "Accès : Portillons pivotants à fermeture automatique (900 / 1 200 mm)",
          "Entraxe poteaux : 1 200 mm / 1 500 mm",
          "Ancrage : Platine 220 x 220 mm avec 4 chevilles M16 fournies",
          "Plage thermique : -30 °C à +60 °C",
        ],
        applications: [
          "Zones tampons de picking homme-robot en e-commerce",
          "Allées piétonnes le long des convoyeurs et trieurs automatisés",
          "Entrepôts électroniques, agroalimentaires et pharmaceutiques",
          "Cheminements piétons sécurisés en cross-docking",
        ],
        features: [
          { label: "Réf. PAS 13", value: "12,8–16,4 kJ" },
          { label: "Hauteur", value: "1 100 mm" },
          { label: "Entretien", value: "Sans peinture" },
          { label: "Portillon", value: "Auto-fermant" },
        ],
        mountingNotes:
          "Livraison pré-découpée selon votre plan CAO avec raccords d'angle 90° / 45°. Les portillons s'ouvrent côté piéton, à l'écart des trajectoires AMR/AGV.",
        imageAlt: "Barrière polymère jaune double lisse séparant les allées piétonnes des couloirs AMR en entrepôt",
      },
      nl: {
        name: "AMR-Voetganger Dubbelbalk Polymeer Barrière (1.100 mm)",
        tagline: "Combinatie van lage robot-aanrijdbalk en 1.100 mm voetgangersleuning",
        description:
          "Flexibele memory-polymeer barrière met dubbele functie voor magazijnen waar medewerkers en AMR/AGV-robots samenwerken. De versterkte onderbalk (12,8–16,4 kJ PAS 13-referentie) vangt robot- en heftruckimpact op, terwijl de 1.100 mm handleuning voorkomt dat voetgangers het autonome rijpad betreden. Roestvrij, niet-geleidend en onderhoudsarm.",
        specs: [
          "Totale hoogte: 1.100 mm handleuning + dubbele lage aanrijdbalken",
          "Impactenergie referentie: 12,8–16,4 kJ (BSI PAS 13:2017 referentie)",
          "Materiaal: Memory-polymeer met interne compressie-schokkern",
          "Eigenschappen: Niet-geleidend, chemicaliënbestendig en schilderwerk-vrij",
          "Toegang: Zelfsluitende polymeer draaipoorten (900 / 1.200 mm)",
          "Paalafstand: 1.200 mm / 1.500 mm modulair",
          "Verankering: Voetplaat 220 x 220 mm incl. 4x M16 ankers",
          "Temperatuur: -30 °C tot +60 °C",
        ],
        applications: [
          "Looproutes naast Goods-to-Person AMR- en AGV-zones",
          "Afscherming langs automatische conveyors en sorteermachines",
          "Elektronica-, food- en farma-distributiecentra",
          "Veilige personeelspaden in drukke cross-dock hallen",
        ],
        features: [
          { label: "PAS 13 ref.", value: "12,8–16,4 kJ" },
          { label: "Hoogte", value: "1.100 mm" },
          { label: "Onderhoud", value: "Geen verfwerk" },
          { label: "Poortoptie", value: "Zelfsluitend" },
        ],
        mountingNotes:
          "Op maat voorgemonteerd volgens jouw CAD-tekening inclusief 90°/45° hoekpalen. Zelfsluitende doorgangspoorten openen altijd richting het veilige voetpad.",
        imageAlt: "Gele dubbele polymeer veiligheidsbarrière tussen looproutes en AMR-rijpaden in een distributiecentrum",
      },
    },
  },
  {
    id: "amr-memory-polymer-bollard",
    categorySlug: "amr-agv-corridor",
    category: "AMR/AGV Corridor Polymer",
    isBlueOcean: true,
    name: "Memory-Polymer AMR Impact Bollard & Charging-Dock Post",
    tagline: "Elastic Polymer Protection Posts for AMR Charging Bays, Sensors & Tight Turn Corners",
    description:
      "High-elasticity memory-polymer bollard engineered to protect sensitive AMR/AGV charging stations, automatic high-speed door photo-eyes, conveyor transfer noses, and tight corridor corners. Engineered for 9.2–11.8 kJ impact absorption with >95% elastic recovery and internal base-plate decoupling that avoids concrete pull-out cracking around precision equipment.",
    specs: [
      "Outer Diameter: 160 mm / 200 mm Heavy-Wall Memory Polymer",
      "Height Options: 900 mm / 1,100 mm Above Finished Floor",
      "Impact Energy Reference: 9.2–11.8 kJ (PAS 13 Single-Post Reference)",
      "Recovery Performance: >95% Vertical Shape Return, Zero Paint Flaking",
      "Sensor Banding: High-Contrast Matte Black & Retro-Reflective Top Collar",
      "Base Plate: Low-Profile 260 x 260 mm Galvanized / Stainless Option (4x M16)",
      "Cold Storage Rating: -40°C to +60°C Non-Brittle Elastomer Formulation",
      "Electrical Safety: Non-Conductive Polymer Shell for Charging Stations",
    ],
    applications: [
      "AMR & AGV Autonomous Charging Docks and Opportunity Chargers",
      "High-Speed Door Track & Photo-Eye Sensor Protection",
      "Narrow Robotic Turning Radii & Conveyor Transfer Points",
      "Cold-Chain Freezer Doorways & Automatic Dock Levelers",
    ],
    image: "/images/warehouse-protection/amr-memory-polymer-bollard.webp",
    imageAlt: "Yellow and black memory-polymer flexible AMR impact bollard with heavy-duty floor baseplate",
    gallery: [
      {
        src: "/images/warehouse-protection/amr-memory-polymer-bollard.webp",
        alt: "Memory-polymer AMR impact bollard protecting warehouse automation corners",
      },
      {
        src: "/images/warehouse-protection/flexible-warehouse-bollard.webp",
        alt: "Flexible polymer safety bollards installed for industrial traffic delineation",
      },
    ],
    features: [
      { label: "PAS 13 Energy Ref.", value: "9.2–11.8 kJ" },
      { label: "Outer Diameter", value: "160 / 200 mm" },
      { label: "Shell Property", value: "Non-Conductive" },
      { label: "Cold Rating", value: "Down to -40°C" },
    ],
    mountingNotes:
      "Install 150 mm clear of charging contacts and door guide rails to allow controlled elastic flex under impact without contacting protected assets.",
    impactStandard: "BSI PAS 13:2017 & ISO 4892 UV Reference",
    locales: {
      de: {
        name: "Memory-Polymer AMR-Rammschutzpoller für Ladestationen",
        tagline: "Elastische Poller für AMR-Ladebuchten, Schnelllauftore und enge Fahrwegkurven",
        description:
          "Hochelastischer Memory-Polymer-Poller zum Schutz empfindlicher AMR-/FTF-Ladestationen, Schnelllauftor-Lichtschranken, Fördertechnik-Übergaben und enger Kurvenbereiche. Ausgelegt für 9,2–11,8 kJ Energieaufnahme bei >95 % Rückstellung und nichtleitendem Außenmantel — ohne Betonausbrüche um präzise Anlagentechnik.",
        specs: [
          "Außendurchmesser: 160 mm / 200 mm dickwandiges Memory-Polymer",
          "Bauhöhen: 900 mm / 1.100 mm über Hallenboden",
          "Aufprallenergie-Referenz: 9,2–11,8 kJ (PAS 13 Einzelpoller-Referenz)",
          "Rückstellung: >95 % senkrechte Rückformung, kein Farbabplatzen",
          "Erkennbarkeit: Kontrastreiche schwarze Ringe & Reflexband für Sensoren",
          "Fußplatte: Flache 260 x 260 mm Platte, verzinkt oder Edelstahl (4x M16)",
          "Tiefkühl-Eignung: -40 °C bis +60 °C schlagzäh ohne Versprödung",
          "Elektrosicherheit: Nichtleitender Polymermantel für Ladezonen",
        ],
        applications: [
          "AMR- und FTF-Ladestationen sowie Induktionsladeplätze",
          "Schutz von Schnelllauftor-Führungen und Lichtschranken",
          "Enge Roboter-Abbiegeradien und Förderband-Ecken",
          "Tiefkühltore und automatisierte Verladebrücken",
        ],
        features: [
          { label: "PAS 13 Referenz", value: "9,2–11,8 kJ" },
          { label: "Durchmesser", value: "160 / 200 mm" },
          { label: "Mantel", value: "Nichtleitend" },
          { label: "Tiefkühl", value: "Bis -40 °C" },
        ],
        mountingNotes:
          "Mit mindestens 150 mm Sicherheitsabstand zu Ladekontakten und Torführungen montieren, damit der Poller bei Aufprall kontrolliert ausfedern kann.",
        imageAlt: "Gelb-schwarzer elastischer Memory-Polymer-Rammschutzpoller für AMR-Ladestationen und Torbereiche",
      },
      fr: {
        name: "Potelet Polymère à Mémoire pour Bornes et Virages AMR/AGV",
        tagline: "Potelets élastiques haute absorption pour stations de charge et angles robotisés",
        description:
          "Potelet en polymère à mémoire de forme destiné à la protection des bornes de recharge AMR/AGV, capteurs de portes rapides, nez de convoyeurs et angles serrés. Conçu pour absorber 9,2 à 11,8 kJ avec un retour élastique >95 % et une enveloppe non conductrice limitant les arrachements de dalle béton.",
        specs: [
          "Diamètre extérieur : 160 mm / 200 mm polymère haute épaisseur",
          "Hauteurs disponibles : 900 mm / 1 100 mm hors sol",
          "Énergie d'impact de référence : 9,2 à 11,8 kJ (référence PAS 13)",
          "Retour de forme : >95 % sans écaillement ni retouche peinture",
          "Visibilité capteurs : Anneaux noirs mats et collier rétroréfléchissant",
          "Platine : Profil bas 260 x 260 mm galvanisé ou inox (4x M16)",
          "Résistance grand froid : -40 °C à +60 °C sans fragilisation",
          "Sécurité électrique : Enveloppe non conductrice adaptée aux bornes",
        ],
        applications: [
          "Stations de charge automatique pour flottes AMR et AGV",
          "Protection des glissières et cellules de portes rapides",
          "Angles de virage robotisés et transferts de convoyeurs",
          "Portes de chambres froides et quais automatisés",
        ],
        features: [
          { label: "Réf. PAS 13", value: "9,2–11,8 kJ" },
          { label: "Diamètre", value: "160 / 200 mm" },
          { label: "Enveloppe", value: "Non conductrice" },
          { label: "Grand froid", value: "Jusqu'à -40 °C" },
        ],
        mountingNotes:
          "Prévoir 150 mm de dégagement libre par rapport aux contacts de charge et rails de porte afin d'absorber la flexion sans toucher l'équipement protégé.",
        imageAlt: "Potelet de sécurité flexible jaune et noir en polymère à mémoire de forme pour bornes AMR",
      },
      nl: {
        name: "Memory-Polymeer AMR-Aanrijdpaal voor Laadstations",
        tagline: "Elastische aanrijdpalen voor AMR-laadpunten, snelloopdeuren en krappe bochten",
        description:
          "Hoogelastische memory-polymeer aanrijdpaal voor de bescherming van AMR/AGV-laadstations, fotocellen van snelloopdeuren, conveyor-overgangen en krappe rijpadbochten. Ontworpen voor 9,2–11,8 kJ impactabsorptie met >95 % vormherstel en een niet-geleidende behuizing die betonscheuren rond vloerankers minimaliseert.",
        specs: [
          "Buitendiameter: 160 mm / 200 mm dikwandig memory-polymeer",
          "Hoogtes: 900 mm / 1.100 mm boven afgewerkte vloer",
          "Impactenergie referentie: 9,2–11,8 kJ (PAS 13 paalreferentie)",
          "Vormherstel: >95 % terugvering, geen afbladderende verf",
          "Sensorzichtbaarheid: Matzwarte contrastbanden & reflecterende kraag",
          "Voetplaat: Lage 260 x 260 mm plaat, verzinkt of RVS (4x M16)",
          "Vriesbestendig: -40 °C tot +60 °C zonder brosheid",
          "Elektrische veiligheid: Niet-geleidende buitenmantel bij laadpunten",
        ],
        applications: [
          "AMR- en AGV-laadstations en accuwisselzones",
          "Geleidingen en sensoren van industriële snelloopdeuren",
          "Krappe robotbochten en transportband-overgangen",
          "Toegangen van vriescellen en automatische laaddocks",
        ],
        features: [
          { label: "PAS 13 ref.", value: "9,2–11,8 kJ" },
          { label: "Diameter", value: "160 / 200 mm" },
          { label: "Behuizing", value: "Niet-geleidend" },
          { label: "Vriesgeschikt", value: "Tot -40 °C" },
        ],
        mountingNotes:
          "Plaats minimaal 150 mm vrij van laadcontacten en deurgeleiders zodat de paal bij een aanrijding gecontroleerd kan meegeven zonder de installatie te raken.",
        imageAlt: "Geel-zwarte flexibele memory-polymeer aanrijdpaal voor bescherming van AMR-laadstations",
      },
    },
  },

  // =========================================================================
  // LINE 2: RACK PROTECTOR
  // =========================================================================
  {
    id: "steel-rack-column-guards",
    categorySlug: "rack-protector",
    category: "Rack Protector",
    name: "Heavy-Duty Steel Rack Column Guards",
    tagline: "Q345 Structural Steel Forklift Impact Protection for Pallet Rack Uprights",
    description:
      "Fabricated from 6–12 mm Q345 structural steel with full-penetration welds and hot-dip galvanized or safety-yellow RAL 1021 powder coat finish. Engineered to deflect multi-ton forklift impacts up to 15,000 lbs @ 5 mph away from pallet rack uprights. Bolt-on floor anchoring fits Teardrop, Interlake, Ridg-U-Rak, and European upright profiles without disassembling racks.",
    specs: [
      "Material: Q235 / Q345 Structural Steel Plate",
      "Wall Thickness: 6 mm / 8 mm / 10 mm / 12 mm",
      "Finish: Hot-Dip Galvanized (ASTM A123) or RAL 1021 Powder Coat",
      "Heights: 300 mm / 400 mm / 600 mm / 1,200 mm (Custom Available)",
      "Base Plate: 10 mm Steel Plate with 4x M16 Anchor Holes",
      "Impact Rating Reference: 15,000 lbs @ 5 mph (ANSI MH16.1 / OSHA 1910.176 Ref.)",
      "Upright Fit: Universal U-Profile for 80–120 mm Rack Columns",
    ],
    applications: [
      "Selective Pallet Racking & High-Bay Fulfillment Centers",
      "Heavy Automotive & Industrial Parts Distribution Hubs",
      "3PL Cross-Dock & Narrow-Aisle Forklift Traffic Zones",
      "Cold Storage & Freezer Pallet Rack Columns",
    ],
    image: "/images/warehouse-protection/steel-rack-column-guard.webp",
    imageAlt: "Heavy-duty safety yellow Q345 steel pallet rack column protector bolted to a warehouse floor",
    gallery: [
      {
        src: "/images/warehouse-protection/steel-rack-column-guard.webp",
        alt: "Heavy-duty yellow steel pallet rack column guard with 4-bolt baseplate",
      },
      {
        src: "/images/warehouse-protection/steel-rack-corner-guard.webp",
        alt: "Steel pallet rack end-of-aisle guard installation",
      },
    ],
    features: [
      { label: "Impact Ref.", value: "15,000 lbs" },
      { label: "Steel Grade", value: "Q345 Plate" },
      { label: "Thickness", value: "6–12 mm" },
      { label: "Anchoring", value: "4x M16 Bolts" },
    ],
    mountingNotes:
      "Anchor directly into the floor slab independent of the rack footplate so impact loads bypass the rack upright entirely. Typical bolt-on install takes under 3 minutes per guard.",
    impactStandard: "OSHA 1910.176 & ANSI MH16.1 Reference",
    locales: {
      de: {
        name: "Schwerlast-Regalanfahrschutz aus Q345-Stahl",
        tagline: "Robuster U-Profil-Anfahrschutz für Palettenregalstützen gegen Stapleranprall",
        description:
          "Gefertigt aus 6–12 mm Q345-Baustahl mit vollverschweißter Bodenplatte, feuerverzinkt nach ASTM A123 oder pulverbeschichtet in Sicherheitsgelb RAL 1021. Schützt Palettenregalstützen vor schweren Staplerkollisionen durch bodenverankerte Montage ohne Demontage bestehender Regale.",
        specs: [
          "Werkstoff: Q235 / Q345 Baustahl",
          "Materialstärke: 6 mm / 8 mm / 10 mm / 12 mm",
          "Oberfläche: Feuerverzinkt (ASTM A123) oder RAL 1021 Pulverbeschichtung",
          "Bauhöhen: 300 mm / 400 mm / 600 mm / 1.200 mm",
          "Fußplatte: 10 mm Stahlplatte mit 4x M16 Ankerbohrungen",
          "Aufprallreferenz: 15.000 lbs bei 5 mph (ANSI MH16.1 / OSHA 1910.176 Ref.)",
          "Passform: Universelles U-Profil für 80–120 mm Regalstützen",
        ],
        applications: [
          "Hochregallager und E-Commerce-Distributionszentren",
          "Automobilzulieferer und Schwerlast-Teilelager",
          "3PL-Umschlaglager mit dichtem Staplerverkehr",
          "Kühl- und Tiefkühllager mit Palettenregalen",
        ],
        features: [
          { label: "Aufprallref.", value: "15.000 lbs" },
          { label: "Stahlgüte", value: "Q345 Stahl" },
          { label: "Wandstärke", value: "6–12 mm" },
          { label: "Verankerung", value: "4x M16 Dübel" },
        ],
        mountingNotes:
          "Unabhängig von der Regalfußplatte direkt im Betonboden verankern, damit Stoßkräfte nicht auf die Regalstütze übertragen werden.",
        imageAlt: "Sicherheitsgelber Schwerlast-Regalanfahrschutz aus Q345-Stahl mit Vierloch-Bodenplatte",
      },
      fr: {
        name: "Sabot de Protection de Rayonnage Acier Haute Résistance",
        tagline: "Protection acier Q345 boulonnée pour montants de racks à palettes",
        description:
          "Fabriqué en acier de structure Q345 de 6 à 12 mm avec soudures pleine pénétration, galvanisé à chaud ou thermolaqué jaune sécurité RAL 1021. Protège efficacement les échelles de rayonnage contre les chocs de chariots élévateurs sans démonter vos racks existants.",
        specs: [
          "Matériau : Acier de structure Q235 / Q345",
          "Épaisseur : 6 mm / 8 mm / 10 mm / 12 mm",
          "Finition : Galvanisation à chaud (ASTM A123) ou thermolaquage RAL 1021",
          "Hauteurs : 300 mm / 400 mm / 600 mm / 1 200 mm",
          "Platine : Acier 10 mm avec 4 trous d'ancrage M16",
          "Référence d'impact : 15 000 lbs à 5 mph (réf. ANSI MH16.1 / OSHA 1910.176)",
          "Compatibilité : Profil en U universel pour montants de 80 à 120 mm",
        ],
        applications: [
          "Entrepôts logistiques grande hauteur et hubs e-commerce",
          "Centres de distribution automobile et charges lourdes",
          "Plateformes 3PL à fort trafic de chariots élévateurs",
          "Chambres froides équipées de rayonnages palettes",
        ],
        features: [
          { label: "Réf. impact", value: "15 000 lbs" },
          { label: "Acier", value: "Q345" },
          { label: "Épaisseur", value: "6–12 mm" },
          { label: "Fixation", value: "4x M16" },
        ],
        mountingNotes:
          "Ancrer directement dans la dalle béton indépendamment du pied d'échelle afin d'isoler la structure du rayonnage de l'onde de choc.",
        imageAlt: "Sabot de protection jaune en acier Q345 pour montant de rayonnage industriel",
      },
      nl: {
        name: "Heavy-Duty Stalen Stellingbeschermer (Q345)",
        tagline: "Robuuste stalen stijlbescherming tegen heftruckaanrijdingen bij palletstellingen",
        description:
          "Vervaardigd uit 6–12 mm Q345 constructiestaal met volledig doorgelaste voetplaat en thermisch verzinkte of veiligheidsgele RAL 1021 poedercoating. Voorkomt kostbare schade aan stellingstaanders zonder bestaande palletstellingen te demonteren.",
        specs: [
          "Materiaal: Q235 / Q345 constructiestaal",
          "Plaatdikte: 6 mm / 8 mm / 10 mm / 12 mm",
          "Afwerking: Thermisch verzinkt (ASTM A123) of RAL 1021 poedercoating",
          "Hoogtes: 300 mm / 400 mm / 600 mm / 1.200 mm",
          "Voetplaat: 10 mm staal met 4x M16 ankergaten",
          "Impactreferentie: 15.000 lbs bij 5 mph (ANSI MH16.1 / OSHA 1910.176 ref.)",
          "Pasvorm: Universeel U-profiel voor 80–120 mm stellingstaanders",
        ],
        applications: [
          "Hoogbouw palletstellingen en e-commerce distributiecentra",
          "Automotive en zware industriële onderdelenmagazijnen",
          "3PL cross-dock centra met intensief heftruckverkeer",
          "Koel- en vrieshuizen met stellingopslag",
        ],
        features: [
          { label: "Impactref.", value: "15.000 lbs" },
          { label: "Staalkwaliteit", value: "Q345" },
          { label: "Dikte", value: "6–12 mm" },
          { label: "Verankering", value: "4x M16" },
        ],
        mountingNotes:
          "Veranker los van de stellingvoet direct in de betonvloer zodat aanrijdkrachten niet op de stellingstaander worden overgedragen.",
        imageAlt: "Zware gele Q345 stalen stijlbeschermer verankerd op een magazijnvloer",
      },
    },
  },
  {
    id: "hdpe-rack-end-guards",
    categorySlug: "rack-protector",
    category: "Rack Protector",
    name: "HDPE Shock-Absorbing Rack End Guards",
    tagline: "Virgin PE100 Polymer Column & Rack-Leg Protectors with >95% Shape Recovery",
    description:
      "Molded from 100% virgin PE100 HDPE with UV stabilization and a double-wall energy-absorbing internal buffer. Absorbs glancing pallet and forklift bumps without transmitting rigid shock into concrete floors or rack beams, then rebounds to shape. Rated for -40°C cold-chain freezers where brittle standard plastics crack.",
    specs: [
      "Material: Virgin PE100 HDPE + Internal Shock-Buffer Ribs",
      "Standard Heights: 400 mm / 500 mm / 600 mm",
      "Upright Fit Range: 75–125 mm Column Widths",
      "Operating Temperature: -40°C to +80°C (Freezer & Ambient)",
      "Shape Memory Recovery: >95% After Rated Contact",
      "Installation: Tool-Free Strap-On or Optional Floor-Bolt Bracket",
      "Color: Through-Colored Safety Yellow / High-Contrast Black",
    ],
    applications: [
      "Selective Pallet Rack Uprights in Narrow & VNA Aisles",
      "Drive-In, Push-Back & Cold Storage Rack Legs",
      "Food-Grade & Washdown Logistics Facilities",
      "Rapid Retrofit Projects Requiring Zero Drilling",
    ],
    image: "/images/warehouse-protection/hdpe-rack-end-guard.webp",
    imageAlt: "Yellow shock-absorbing PE100 HDPE flexible rack upright guard protecting a warehouse pallet rack leg",
    gallery: [
      {
        src: "/images/warehouse-protection/hdpe-rack-end-guard.webp",
        alt: "HDPE shock-absorbing pallet rack protector guard",
      },
      {
        src: "/images/warehouse-protection/warehouse-rack-upright-guard.webp",
        alt: "High-visibility yellow polymer rack upright protector installed on blue steel racking",
      },
    ],
    features: [
      { label: "Recovery", value: ">95% Shape" },
      { label: "Cold Rating", value: "-40°C to +80°C" },
      { label: "Install", value: "No-Drill Option" },
      { label: "Material", value: "Virgin PE100" },
    ],
    mountingNotes:
      "Snaps directly onto standard rack columns using heavy-duty hook-and-loop or ratchet tension straps — ideal for leased warehouses restricting floor drilling.",
    impactStandard: "ISO 4892 UV & Cold-Chain Impact Reference",
    locales: {
      de: {
        name: "HDPE-Regalanfahrschutz mit Stoßdämpfung (PE100)",
        tagline: "Elastischer Kunststoff-Stützenschutz mit >95 % Rückstellung bis -40 °C",
        description:
          "Gefertigt aus 100 % reinem PE100-HDPE mit doppelwandiger Pufferkammer. Absorbiert Gabel- und Palettenstöße ohne Bodenanker-Belastung und formt sich elastisch zurück. Frostbeständig bis -40 °C für Tiefkühllager und Mietobjekte ohne Bodenbohrung.",
        specs: [
          "Werkstoff: Reines PE100-HDPE mit internen Dämpfungsrippen",
          "Bauhöhen: 400 mm / 500 mm / 600 mm",
          "Stützenbreite: Passend für 75–125 mm Regalprofile",
          "Temperaturbereich: -40 °C bis +80 °C (Tiefkühlgeeignet)",
          "Rückstellung: >95 % nach Nennbelastung",
          "Montage: Bohrfreie Klemm-/Gurtmontage oder Bodenwinkel",
          "Farbe: Durchgefärbtes Sicherheitsgelb mit Warnkontrast",
        ],
        applications: [
          "Schmalgang- und VNA-Palettenregale",
          "Einfahr-, Einschub- und Tiefkühlregalsysteme",
          "Lebensmittel- und Nassreinigungsbereiche",
          "Mietlager ohne zulässige Bodenbohrungen",
        ],
        features: [
          { label: "Rückstellung", value: ">95 %" },
          { label: "Tiefkühl", value: "-40 °C bis +80 °C" },
          { label: "Montage", value: "Ohne Bohren" },
          { label: "Material", value: "PE100 HDPE" },
        ],
        mountingNotes:
          "Werkzeuglose Direktmontage an der Regalstütze mittels Spannbändern — ideal für geleaste Hallen ohne Kernbohrgenehmigung.",
        imageAlt: "Gelber elastischer HDPE-Regalanfahrschutz zur Stoßdämpfung an einer Palettenregalstütze",
      },
      fr: {
        name: "Protection de Montant de Rack PEHD Amortissante",
        tagline: "Coque polymère PE100 à mémoire de forme (>95 %) certifiée grand froid -40 °C",
        description:
          "Moulée en PEHD PE100 vierge avec chambre d'absorption à double paroi. Absorbe les chocs de fourches sans solliciter la dalle béton ni les ancrages, avec un retour de forme rapide. Résiste jusqu'à -40 °C en entrepôt frigorifique.",
        specs: [
          "Matériau : PEHD PE100 vierge à nervures amortissantes internes",
          "Hauteurs : 400 mm / 500 mm / 600 mm",
          "Plage de montants : Largeur 75 à 125 mm",
          "Température d'emploi : -40 °C à +80 °C (chambres froides)",
          "Récupération : >95 % après choc nominal",
          "Pose : Sanglage sans perçage ou platine boulonnée en option",
          "Coloris : Jaune sécurité teinté masse / noir haute visibilité",
        ],
        applications: [
          "Racks à palettes en allées étroites et très étroites (VNA)",
          "Rayonnages par accumulation et entrepôts grand froid",
          "Entrepôts agroalimentaires soumis au lavage haute pression",
          "Sites loués interdisant le perçage de la dalle",
        ],
        features: [
          { label: "Retour forme", value: ">95 %" },
          { label: "Grand froid", value: "-40 °C à +80 °C" },
          { label: "Pose", value: "Sans perçage" },
          { label: "Matière", value: "PE100 Vierge" },
        ],
        mountingNotes:
          "Se fixe directement autour du montant par sangles haute résistance sans percer le sol — idéal en bail logistique.",
        imageAlt: "Protection souple jaune en PEHD PE100 pour montant de rayonnage d'entrepôt",
      },
      nl: {
        name: "HDPE Schokabsorberende Stellingbeschermer (PE100)",
        tagline: "Flexibele PE100 kunststof stijlbeschermer met >95 % vormherstel tot -40 °C",
        description:
          "Vervaardigd uit 100 % virgin PE100 HDPE met dubbele schokabsorberende bufferkamer. Vangt heftruck- en palletstoten op zonder vloerankers te belasten en veert direct terug in vorm. Bestand tegen vriestemperaturen tot -40 °C.",
        specs: [
          "Materiaal: Virgin PE100 HDPE met interne schokribben",
          "Hoogtes: 400 mm / 500 mm / 600 mm",
          "Staanderbereik: 75–125 mm kolombreedtes",
          "Temperatuur: -40 °C tot +80 °C (vrieshuizen)",
          "Vormherstel: >95 % na nominale impact",
          "Montage: Boorvrije spanbandmontage of optionele vloerbeugel",
          "Kleur: Door-en-door veiligheidsgeel / zwart",
        ],
        applications: [
          "Smalle-gangen (VNA) en selectieve palletstellingen",
          "Inrijstellingen, push-back en diepvriesmagazijnen",
          "Food-grade en hygiënische wasruimtes",
          "Huurpanden waar boren in de vloer niet is toegestaan",
        ],
        features: [
          { label: "Herstel", value: ">95 %" },
          { label: "Vriesgeschikt", value: "-40 °C tot +80 °C" },
          { label: "Montage", value: "Zonder boren" },
          { label: "Materiaal", value: "Virgin PE100" },
        ],
        mountingNotes:
          "Klikt direct om de stellingstaander met zware spanbanden — ideaal wanneer vloerboringen niet gewenst zijn.",
        imageAlt: "Gele schokabsorberende PE100 HDPE kunststof stellingbeschermer op een magazijnstaander",
      },
    },
  },
  {
    id: "steel-rack-corner-guard",
    categorySlug: "rack-protector",
    category: "Rack Protector",
    name: "Steel End-of-Aisle Rack Barrier & Corner Guard",
    tagline: "Continuous Q345 Steel Tubular Protection for Exposed Pallet Rack End Frames",
    description:
      "Heavy-duty curved and straight steel end-of-aisle rack barriers engineered to shield entire double-deep or single rack end frames where turning forklifts concentrate impact energy. Built from 89 mm OD x 4.5 mm structural steel tube welded to 12 mm floor plates with high-visibility safety yellow powder coating and optional black hazard striping.",
    specs: [
      "Tube Profile: 89 mm OD x 4.5 mm or 100 x 100 x 5 mm Structural Steel",
      "Standard Lengths: 1,100 mm (Single Rack) / 2,400 mm (Back-to-Back Rack)",
      "Overall Height: 400 mm / 500 mm",
      "Base Plate: 200 x 200 x 12 mm, 4x M16 Anchors per Post",
      "Finish: Safety Yellow RAL 1021 Powder Coat (HDG Option for Outdoor/Cold)",
      "End Corners: Mandrel-Bent Seamless Corners for Fork Deflection",
    ],
    applications: [
      "Double-Row Back-to-Back Pallet Rack End Frames",
      "Main Cross-Aisle Turning Corners",
      "High-Velocity Reach Truck & Counterbalance Intersections",
      "Staging & Marshalling Lane Perimeters",
    ],
    image: "/images/warehouse-protection/steel-rack-corner-guard.webp",
    imageAlt: "Yellow steel end-of-aisle pallet rack barrier guarding exposed warehouse rack frames",
    gallery: [
      {
        src: "/images/warehouse-protection/steel-rack-corner-guard.webp",
        alt: "Steel end-of-aisle rack barrier protecting pallet racking corners",
      },
      {
        src: "/images/warehouse-protection/steel-rack-column-guard.webp",
        alt: "Companion heavy-duty Q345 steel rack column guard",
      },
    ],
    features: [
      { label: "Span Options", value: "1.1 m / 2.4 m" },
      { label: "Tube Wall", value: "4.5–5.0 mm" },
      { label: "Base Plate", value: "12 mm Steel" },
      { label: "Finish", value: "RAL 1021 / HDG" },
    ],
    mountingNotes:
      "Position 100 mm clear of rack end frames to absorb turning impacts without transferring side-load into upright bracing.",
    impactStandard: "OSHA 1910.176 & ANSI MH16.1 Reference",
    locales: {
      de: {
        name: "Stahl-Regalendenschutz & Gang-Eckschutzbügel",
        tagline: "Durchgehender Q345-Rohrschutz für exponierte Doppelregal-Stirnseiten",
        description:
          "Massiver Regalendenschutz aus 89 mm x 4,5 mm Stahlrohr mit 12 mm Bodenplatten zur Absicherung ganzer Einzel- und Doppelregalzeilen an stark befahrenen Hauptgängen. Nahtlos gebogene Ecken lenken Staplergabeln kontrolliert ab.",
        specs: [
          "Rohrprofil: Ø 89 x 4,5 mm oder 100 x 100 x 5 mm Baustahl",
          "Standardlängen: 1.100 mm (Einzelregal) / 2.400 mm (Doppelregal)",
          "Bauhöhe: 400 mm / 500 mm",
          "Fußplatte: 200 x 200 x 12 mm, 4x M16 Anker je Pfosten",
          "Oberfläche: RAL 1021 Pulverbeschichtung (optional feuerverzinkt)",
          "Ecken: Gebogene Radien zur gezielten Gabelablenkung",
        ],
        applications: [
          "Stirnseiten von Doppel-Palettenregalzeilen",
          "Abbiegezonen an Hauptfahrwegen im Lager",
          "Schubmast- und Frontstapler-Kreuzungen",
          "Bereitstellungs- und Versandzonen",
        ],
        features: [
          { label: "Längen", value: "1,1 m / 2,4 m" },
          { label: "Wandstärke", value: "4,5–5,0 mm" },
          { label: "Fußplatte", value: "12 mm Stahl" },
          { label: "Beschichtung", value: "RAL 1021 / HDG" },
        ],
        mountingNotes:
          "Mit 100 mm Abstand vor dem Regalrahmen verankern, damit Seitenstöße nicht in die Fachwerk-Diagonalen eingeleitet werden.",
        imageAlt: "Gelber Stahl-Regalendenschutz an der Stirnseite eines Palettenregals im Lager",
      },
      fr: {
        name: "Barrière Acier de Protection d'Extrémité de Rayonnage",
        tagline: "Protection tubulaire continue en acier Q345 pour têtes d'allées de racks",
        description:
          "Barrière d'extrémité en tube acier 89 x 4,5 mm soudée sur platines 12 mm, conçue pour protéger intégralement les têtes de racks simples ou dos-à-dos dans les virages de chariots. Coins cintrés sans arête vive pour dévier les fourches.",
        specs: [
          "Tube : Ø 89 x 4,5 mm ou carré 100 x 100 x 5 mm acier structurel",
          "Longueurs standard : 1 100 mm (rack simple) / 2 400 mm (double rack)",
          "Hauteur : 400 mm / 500 mm",
          "Platine : 200 x 200 x 12 mm, 4 ancrages M16 par poteau",
          "Finition : Jaune sécurité RAL 1021 (galvanisation à chaud en option)",
          "Angles : Cintrage continu déviant les fourches en virage",
        ],
        applications: [
          "Têtes de rangées de rayonnages dos-à-dos",
          "Virages d'allées principales de circulation",
          "Carrefours de chariots rétractables et frontaux",
          "Périmètres de zones de préparation et tampon",
        ],
        features: [
          { label: "Longueurs", value: "1,1 m / 2,4 m" },
          { label: "Épaisseur", value: "4,5–5,0 mm" },
          { label: "Platine", value: "Acier 12 mm" },
          { label: "Finition", value: "RAL 1021 / HDG" },
        ],
        mountingNotes:
          "Installer à 100 mm devant l'échelle de rayonnage pour absorber les chocs de virage sans transférer d'effort latéral aux diagonales.",
        imageAlt: "Barrière jaune en acier protégeant l'extrémité d'une rangée de rayonnages industriels",
      },
      nl: {
        name: "Stalen Kopse Stellingbeschermer & Gangpadbeugel",
        tagline: "Doorlopende Q345 stalen buisbescherming voor kopkanten van palletstellingen",
        description:
          "Zware stalen aanrijdbeugel uit Ø 89 x 4,5 mm buis op 12 mm voetplaten voor volledige bescherming van enkele of dubbele stellingkoppen in bochten van heftrucks en reachtrucks.",
        specs: [
          "Buisprofiel: Ø 89 x 4,5 mm of 100 x 100 x 5 mm constructiestaal",
          "Standaardlengtes: 1.100 mm (enkel) / 2.400 mm (rug-aan-rug stelling)",
          "Hoogte: 400 mm / 500 mm",
          "Voetplaat: 200 x 200 x 12 mm, 4x M16 ankers per staander",
          "Afwerking: Veiligheidsgeel RAL 1021 poedercoat (thermisch verzinkt optioneel)",
          "Hoeken: Naadloos gebogen voor afbuiging van vorken",
        ],
        applications: [
          "Kopkanten van dubbele palletstellingen",
          "Hoofdbochten langs doorgaande heftruckpaden",
          "Kruispunten voor reachtrucks en heftrucks",
          "Buffer- en expeditiezones",
        ],
        features: [
          { label: "Lengtes", value: "1,1 m / 2,4 m" },
          { label: "Wanddikte", value: "4,5–5,0 mm" },
          { label: "Voetplaat", value: "12 mm staal" },
          { label: "Afwerking", value: "RAL 1021 / HDG" },
        ],
        mountingNotes:
          "Plaats 100 mm vrij voor de stellingkop zodat zijdelingse krachten niet in de stellingconstructie worden geleid.",
        imageAlt: "Gele stalen kopse stellingbeschermer voor het beschermen van palletstellingen",
      },
    },
  },
  {
    id: "warehouse-rack-upright-guard",
    categorySlug: "rack-protector",
    category: "Rack Protector",
    name: "Wrap-Around High-Visibility Rack Upright Guard",
    tagline: "High-Visibility 3-Sided Polymer Clip-On Column Sleeve for Rapid Fleet Retrofits",
    description:
      "Three-sided wrap-around HDPE rack upright sleeve engineered for fast fleet-wide deployment across active distribution centers. Features molded high-visibility yellow and black hazard banding, internal honeycomb impact ribs, and rapid strap-fastening that installs in under 60 seconds with zero concrete dust or downtime.",
    specs: [
      "Material: High-Impact Virgin HDPE + Honeycomb Energy-Dispersing Ribs",
      "Standard Height: 500 mm / 600 mm (Stackable for 1,000 mm+ Coverage)",
      "Fit Range: 80–120 mm Standard Steel Pallet Rack Columns",
      "Operating Temperature: -40°C to +70°C",
      "Installation: Wrap-Around + Dual Industrial Tension Straps (No Anchors Needed)",
      "Visibility: Integrated Safety Yellow & Black Hazard Striping",
    ],
    applications: [
      "Active 24/7 E-Commerce & Grocery Fulfillment Aisles",
      "Cold-Chain Warehouses Prohibiting Floor Drilling",
      "Rapid Safety Audit Remediation Across Multi-Site Fleets",
    ],
    image: "/images/warehouse-protection/warehouse-rack-upright-guard.webp",
    imageAlt: "Wrap-around yellow and black high-visibility polymer rack upright guard mounted on warehouse pallet racking",
    gallery: [
      {
        src: "/images/warehouse-protection/warehouse-rack-upright-guard.webp",
        alt: "Wrap-around high-visibility rack upright guard installed in a pallet storage aisle",
      },
      {
        src: "/images/warehouse-protection/hdpe-rack-end-guard.webp",
        alt: "Shock-absorbing HDPE rack leg protector detail",
      },
    ],
    features: [
      { label: "Install Speed", value: "<60 Seconds" },
      { label: "Stackable", value: "500–1,000 mm" },
      { label: "Cold Rating", value: "Down to -40°C" },
      { label: "Drilling", value: "Zero Anchors" },
    ],
    mountingNotes:
      "Inspect strap tension during semi-annual rack audits. Stack two 500 mm sleeves for double-height protection in high-reach truck aisles.",
    impactStandard: "OSHA 1910.176 Visual & Impact Guidance",
    locales: {
      de: {
        name: "Rundum-Warn-Regalschutzmanschette (Schnellmontage)",
        tagline: "Dreiseitiger Polymer-Stützenschutz mit Wabenkern für sekundenschnelle Nachrüstung",
        description:
          "Dreiseitig umschließende HDPE-Schutzmanschette für die schnelle Nachrüstung im laufenden Lagerbetrieb. Mit gelb-schwarzer Warnkontrastierung, internen Wabenrippen und werkzeugloser Gurtbefestigung — Montage unter 60 Sekunden ohne Bohrstaub.",
        specs: [
          "Werkstoff: Schlagzähes HDPE mit internen Waben-Pufferrippen",
          "Bauhöhe: 500 mm / 600 mm (stapelbar für 1.000 mm+ Schutz)",
          "Passform: 80–120 mm Standard-Regalstützen",
          "Temperaturbereich: -40 °C bis +70 °C",
          "Montage: Werkzeuglos mit zwei hochfesten Spannbändern",
          "Sichtbarkeit: Integrierte Gelb-/Schwarz-Warnmarkierung",
        ],
        applications: [
          "24/7-Fulfillment- und Lebensmittel-Distributionsgassen",
          "Kühlhäuser mit Bohrverbot im Industrieboden",
          "Schnelle Nachrüstung nach Sicherheitsaudits",
        ],
        features: [
          { label: "Montagezeit", value: "<60 Sek." },
          { label: "Stapelbar", value: "500–1.000 mm" },
          { label: "Kältefest", value: "Bis -40 °C" },
          { label: "Bohrung", value: "Bohrfrei" },
        ],
        mountingNotes:
          "Gurtspannung im Rahmen der halbjährlichen Regalinspektion prüfen. Für Schubmaststapler-Gassen lassen sich zwei Elemente übereinander montieren.",
        imageAlt: "Gelb-schwarze Rundum-Regalschutzmanschette aus Polymer an einer blauen Palettenregalstütze",
      },
      fr: {
        name: "Manchon Enveloppant Haute Visibilité pour Montants de Rack",
        tagline: "Protection polymère 3 faces à fixation rapide sans perçage",
        description:
          "Manchon enveloppant en PEHD haute résistance conçu pour équiper rapidement des allées en exploitation continue. Équipé de nervures alvéolaires internes et de bandes jaune/noir haute visibilité, il se pose en moins de 60 secondes sans poussière ni perçage.",
        specs: [
          "Matériau : PEHD vierge haute résistance à structure alvéolaire",
          "Hauteur : 500 mm / 600 mm (empilable jusqu'à 1 000 mm+)",
          "Compatibilité : Montants de rayonnage 80 à 120 mm",
          "Température : -40 °C à +70 °C",
          "Fixation : Enveloppement 3 faces avec double sangle haute tenue",
          "Signalisation : Bandes de contraste jaune et noir intégrées",
        ],
        applications: [
          "Allées e-commerce et alimentaire fonctionnant 24 h/24",
          "Entrepôts frigorifiques sans perçage autorisé",
          "Mises en conformité rapides sur parcs multi-sites",
        ],
        features: [
          { label: "Temps pose", value: "<60 secondes" },
          { label: "Empilable", value: "500–1 000 mm" },
          { label: "Grand froid", value: "Jusqu'à -40 °C" },
          { label: "Perçage", value: "Aucun" },
        ],
        mountingNotes:
          "Contrôler la tension des sangles lors des inspections semestrielles. Superposer deux manchons dans les zones de chariots à mât rétractable.",
        imageAlt: "Manchon jaune et noir haute visibilité monté sur un montant de rayonnage d'entrepôt",
      },
      nl: {
        name: "Rondom-Klik Hoge-Zichtbaarheid Stellingbeschermer",
        tagline: "Driezijdige polymeer kolomhuls met honingraatkern voor snelle montage zonder boren",
        description:
          "Driezijdige HDPE-beschermhuls ontwikkeld voor razendsnelle uitrol in draaiende distributiecentra. Voorzien van geel-zwarte waarschuwingsbanden, interne schokribben en dubbele spanbanden voor montage binnen 60 seconden zonder boorstof.",
        specs: [
          "Materiaal: Slagvast virgin HDPE met interne schokribben",
          "Hoogte: 500 mm / 600 mm (stapelbaar tot 1.000 mm+)",
          "Pasbereik: 80–120 mm standaard stellingstaanders",
          "Temperatuur: -40 °C tot +70 °C",
          "Montage: Zonder boren met dubbele industriële spanbanden",
          "Zichtbaarheid: Geïntegreerde geel-zwarte veiligheidsmarkering",
        ],
        applications: [
          "24/7 e-commerce en retail distributiegangen",
          "Koelhuizen waar vloerboringen niet zijn toegestaan",
          "Snelle veiligheidsupgrade na magazijninspecties",
        ],
        features: [
          { label: "Montagetijd", value: "<60 seconden" },
          { label: "Stapelbaar", value: "500–1.000 mm" },
          { label: "Vriesgeschikt", value: "Tot -40 °C" },
          { label: "Boren", value: "Geen ankers" },
        ],
        mountingNotes:
          "Controleer de bandspanning tijdens periodieke stellingkeuringen. Stapel twee hoezen boven elkaar bij hogere vorkhoogtes.",
        imageAlt: "Geel-zwarte hoge-zichtbaarheid polymeer stijlbeschermer gemonteerd op een magazijnstelling",
      },
    },
  },

  // =========================================================================
  // LINE 3: WAREHOUSE BARRIER
  // =========================================================================
  {
    id: "modular-steel-barriers",
    categorySlug: "warehouse-barrier",
    category: "Warehouse Barrier",
    name: "Modular Steel Safety Barrier System",
    tagline: "Heavy-Duty 20,000 J Corrugated & SHS Steel Crash Guardrails for Forklift Lanes",
    description:
      "Heavy-wall 100 x 100 x 5 mm steel SHS posts paired with corrugated W-beam or box-section rails and 8-bolt flange connectors. Configure single, double, or triple rail heights from 500 mm to 1,500 mm to isolate forklift travel lanes, mezzanines, and critical plant equipment. Engineered to BSI PAS 13:2017 reference loads up to 20,000 Joules.",
    specs: [
      "Post Profile: 100 x 100 x 5 mm Structural Steel SHS",
      "Rail Options: Single / Double / Triple Rail (500–1,500 mm Height)",
      "Module Spans: 1,500 mm / 2,000 mm / 2,500 mm",
      "Base Plate: 250 x 250 x 12 mm Steel Plate, 4x M16 Anchors",
      "Impact Rating Reference: Up to 20,000 Joules (BSI PAS 13:2017 Ref.)",
      "Finish: Hot-Dip Galvanized (ASTM A123) + Safety Yellow RAL 1021 Powder Coat",
      "Mounting: Surface-Mount or Cast-In Sleeves Available",
    ],
    applications: [
      "Heavy Counterbalance Forklift Lane Perimeter Guarding",
      "Mezzanine Edge & Elevated Equipment Protection",
      "Machinery, Electrical Switchgear & Plant Asset Segregation",
      "High-Traffic Cross-Dock Walkway Guarding",
    ],
    image: "/images/warehouse-protection/modular-steel-warehouse-barrier.webp",
    imageAlt: "Heavy-duty yellow modular steel warehouse crash barrier guardrail protecting a logistics aisle",
    gallery: [
      {
        src: "/images/warehouse-protection/modular-steel-warehouse-barrier.webp",
        alt: "Modular steel warehouse safety guardrail system",
      },
      {
        src: "/images/warehouse-protection/warehouse-safety-scene.webp",
        alt: "Warehouse forklift traffic aisle protected by industrial guardrails",
      },
    ],
    features: [
      { label: "Impact Ref.", value: "20,000 Joules" },
      { label: "Rail Tiers", value: "1 / 2 / 3 Rails" },
      { label: "Module Span", value: "Up to 2.5 m" },
      { label: "Coating", value: "HDG + RAL 1021" },
    ],
    mountingNotes:
      "Bolt-together modular rails allow single damaged beams to be unbolted and swapped out in minutes without cutting or hot-work permits.",
    impactStandard: "BSI PAS 13:2017 & OSHA 1910.176 Reference",
    locales: {
      de: {
        name: "Modulares Stahl-Rammschutzgeländer (20.000 J)",
        tagline: "Schwerlast-Schutzplanken aus 100x100x5 mm Stahl für Gabelstapler-Fahrwege",
        description:
          "Dickwandige 100 x 100 x 5 mm Vierkant-Stahlpfosten mit verschraubbaren Einzel-, Doppel- oder Dreifachholmen (500–1.500 mm Bauhöhe). Sichert Staplerfahrwege, Bühnenkanten und kritische Anlagentechnik bis 20.000 Joule Aufprallenergie (BSI PAS 13-Referenz).",
        specs: [
          "Pfostenprofil: 100 x 100 x 5 mm Baustahl-Hohlprofil",
          "Holmkonfiguration: 1-, 2- oder 3-fach Holm (500–1.500 mm Höhe)",
          "Feldlängen: 1.500 mm / 2.000 mm / 2.500 mm",
          "Fußplatte: 250 x 250 x 12 mm mit 4x M16 Schwerlastankern",
          "Aufprallenergie-Referenz: Bis 20.000 Joule (BSI PAS 13:2017 Ref.)",
          "Oberfläche: Feuerverzinkt (ASTM A123) + RAL 1021 Pulverbeschichtung",
          "Montage: Aufdübel- oder Einbetonier-Ausführung",
        ],
        applications: [
          "Trennung schwerer Gegengewichtsstapler-Fahrwege",
          "Absturz- und Anfahrschutz an Lagerbühnen",
          "Schutz von Maschinen, Schaltschränken und Haustechnik",
          "Fußgänger-Leitsysteme in Umschlaghallen",
        ],
        features: [
          { label: "Aufprallref.", value: "20.000 Joule" },
          { label: "Holme", value: "1 / 2 / 3 Holme" },
          { label: "Feldlänge", value: "Bis 2,5 m" },
          { label: "Schutz", value: "HDG + RAL 1021" },
        ],
        mountingNotes:
          "Dank geschraubter Flanschverbindungen lassen sich einzelne beschädigte Holme ohne Schweißarbeiten in wenigen Minuten tauschen.",
        imageAlt: "Gelbes modulares Schwerlast-Stahl-Rammschutzgeländer entlang eines Lagerfahrwegs",
      },
      fr: {
        name: "Garde-Corps Industriel Modulaire en Acier (20 000 J)",
        tagline: "Glissières de sécurité haute résistance 100x100x5 mm pour voies de chariots",
        description:
          "Poteaux acier 100 x 100 x 5 mm associés à des lisses simples, doubles ou triples (hauteur 500 à 1 500 mm) par raccords boulonnés. Conçu pour délimiter les voies de chariots, mezzanines et équipements critiques avec une référence d'impact jusqu'à 20 000 Joules (PAS 13).",
        specs: [
          "Poteaux : Tube acier carré 100 x 100 x 5 mm",
          "Configurations : 1, 2 ou 3 lisses (hauteur 500 à 1 500 mm)",
          "Longueurs modulaires : 1 500 mm / 2 000 mm / 2 500 mm",
          "Platine : 250 x 250 x 12 mm avec 4 ancrages M16",
          "Énergie de référence : Jusqu'à 20 000 Joules (réf. BSI PAS 13:2017)",
          "Finition : Galvanisé à chaud (ASTM A123) + thermolaquage RAL 1021",
          "Fixation : Pose sur platine ou à sceller",
        ],
        applications: [
          "Séparation des voies de circulation de chariots lourds",
          "Protection périphérique de mezzanines et équipements",
          "Sécurisation d'armoires électriques et machines industrielles",
          "Cheminements protégés en plateformes cross-dock",
        ],
        features: [
          { label: "Réf. impact", value: "20 000 Joules" },
          { label: "Lisses", value: "1 / 2 / 3 niveaux" },
          { label: "Entraxe", value: "Jusqu'à 2,5 m" },
          { label: "Finition", value: "HDG + RAL 1021" },
        ],
        mountingNotes:
          "L'assemblage boulonné permet de remplacer rapidement une lisse endommagée sans permis de feu ni soudure sur site.",
        imageAlt: "Garde-corps modulaire jaune en acier haute résistance protégeant une allée d'entrepôt",
      },
      nl: {
        name: "Modulair Stalen Aanrijdhekwerk (20.000 J)",
        tagline: "Zware 100x100x5 mm stalen vangrails voor heftruckroutes en magazijnzones",
        description:
          "Dikwandige 100 x 100 x 5 mm stalen staanders met enkele, dubbele of drievoudige liggers (500–1.500 mm hoog). Ontwikkeld voor intensief heftruckverkeer, tussenvloeren en machineafscherming met een impactreferentie tot 20.000 Joule (BSI PAS 13).",
        specs: [
          "Staanderprofiel: 100 x 100 x 5 mm stalen kokerprofiel",
          "Liggers: Enkel / dubbel / drievoudig (500–1.500 mm hoogte)",
          "Modulelengtes: 1.500 mm / 2.000 mm / 2.500 mm",
          "Voetplaat: 250 x 250 x 12 mm staal, 4x M16 vloerankers",
          "Impactreferentie: Tot 20.000 Joule (BSI PAS 13:2017 ref.)",
          "Afwerking: Thermisch verzinkt (ASTM A123) + RAL 1021 poedercoat",
          "Montage: Opbouw op voetplaat of instortanker",
        ],
        applications: [
          "Afscherming van hoofdroutes voor zware heftrucks",
          "Randbeveiliging rond entresols en technische installaties",
          "Bescherming van machines en verdeelkasten",
          "Looppadscheiding in cross-dock distributiecentra",
        ],
        features: [
          { label: "Impactref.", value: "20.000 Joule" },
          { label: "Liggers", value: "1 / 2 / 3 balken" },
          { label: "Overspanning", value: "Tot 2,5 m" },
          { label: "Coating", value: "HDG + RAL 1021" },
        ],
        mountingNotes:
          "Door de boutverbindingen kan een beschadigde ligger binnen enkele minuten zonder laswerk worden vervangen.",
        imageAlt: "Geel modulair stalen aanrijdhekwerk langs een heftruckroute in een magazijn",
      },
    },
  },
  {
    id: "dock-barrier-systems",
    categorySlug: "warehouse-barrier",
    category: "Warehouse Barrier",
    name: "Loading Dock Safety Gate & Rubber Bumper Systems",
    tagline: "Dock-Edge Fall Prevention Gates, Laminated Rubber Bumpers & Heavy Wheel Chocks",
    description:
      "Integrated loading bay protection package combining counterbalanced dock safety gates, steel-backed 60 Shore A laminated rubber dock bumpers, and urethane-rubber wheel chocks. Prevents accidental forklift drop-offs at open bay doors while cushioning repeated trailer backing loads.",
    specs: [
      "Dock Gate Span: 2,400 mm / 2,700 mm / 3,000 mm Clear Bay Opening",
      "Dock Bumper: Laminated Rubber (60 Shore A), 100 / 200 / 300 mm Depth",
      "Bumper Backing: 6 mm Hot-Dip Galvanized or Zinc-Plated Steel Bracket",
      "Wheel Chock: Heavy-Duty Composite Rubber, 8 kg with Handle & Chain",
      "Visibility: High-Contrast Safety Yellow RAL 1021 + Reflective Tape",
      "Compliance Reference: OSHA 1910.28 Fall Protection & ANSI MH30.3 Ref.",
    ],
    applications: [
      "E-Commerce & Regional Fulfillment Loading Bays",
      "Cross-Dock Transfer & Receiving Stations",
      "Cold-Chain Dock Leveler Perimeters",
      "Fleet Maintenance & Truck Apron Protection",
    ],
    image: "/images/warehouse-protection/loading-dock-barrier.webp",
    imageAlt: "Industrial loading dock safety barrier gate and laminated rubber dock bumpers at a warehouse bay",
    gallery: [
      {
        src: "/images/warehouse-protection/loading-dock-barrier.webp",
        alt: "Loading dock safety barrier and rubber dock bumper system",
      },
      {
        src: "/images/warehouse-protection/modular-steel-warehouse-barrier.webp",
        alt: "Heavy-duty steel perimeter guardrails for warehouse loading zones",
      },
    ],
    features: [
      { label: "Bay Spans", value: "2.4–3.0 m" },
      { label: "Rubber Grade", value: "60 Shore A" },
      { label: "Steel Backing", value: "6 mm HDG" },
      { label: "Safety Ref.", value: "OSHA 1910.28" },
    ],
    mountingNotes:
      "Mount safety gate posts outside door track clearance envelopes; weld or bolt dock bumpers directly onto dock pit angle frames.",
    impactStandard: "OSHA 1910.28 & ANSI MH30.3 Reference",
    locales: {
      de: {
        name: "Verladerampen-Schutzschranke & Gummi-Anfahrpuffer",
        tagline: "Absturzsicherung für offene Ladetore plus lamellierte LKW-Rammpuffer",
        description:
          "Komplettsystem für Verladetore aus gewichtsausgeglichenen Sicherheitsschranken, stahlverstärkten 60-Shore-A-Gummipuffern und Unterlegkeilen. Verhindert Staplerabstürze an offenen Rampen und dämpft wiederholte LKW-Andockstöße.",
        specs: [
          "Torbreite: 2.400 mm / 2.700 mm / 3.000 mm lichte Öffnung",
          "Rammpuffer: Lamellierter Vollgummi (60 Shore A), 100–300 mm Tiefe",
          "Rückplatte: 6 mm feuerverzinkter Stahlträger",
          "Unterlegkeil: Hochleistungs-Verbundgummi, 8 kg mit Kette",
          "Sichtbarkeit: Sicherheitsgelb RAL 1021 + Reflexstreifen",
          "Normenreferenz: OSHA 1910.28 Absturzsicherung & ANSI MH30.3 Ref.",
        ],
        applications: [
          "Verladetore in E-Commerce- und Distributionszentren",
          "Cross-Docking- und Wareneingangsbuchten",
          "Kühlhaus-Überladebrücken",
          "LKW-Andockzonen im Werksverkehr",
        ],
        features: [
          { label: "Torbreiten", value: "2,4–3,0 m" },
          { label: "Gummihärte", value: "60 Shore A" },
          { label: "Trägerplatte", value: "6 mm verzinkt" },
          { label: "Referenz", value: "OSHA 1910.28" },
        ],
        mountingNotes:
          "Schrankenpfosten außerhalb der Torlaufschienen setzen; Gummipuffer direkt an die Rampenkante schrauben oder schweißen.",
        imageAlt: "Industrielle Verladerampen-Schutzschranke mit Gummi-Anfahrpuffern an einem Lagertor",
      },
      fr: {
        name: "Barrière de Quai de Chargement & Butoirs Caoutchouc",
        tagline: "Protection antichute pour quais ouverts et butoirs lamellés poids lourds",
        description:
          "Ensemble complet pour quais de chargement associant barrières relevables équilibrées, butoirs caoutchouc lamellés 60 Shore A sur platine acier et cales de roues. Sécurise les baies ouvertes contre les chutes de chariots tout en amortissant l'accostage des semi-remorques.",
        specs: [
          "Largeur de baie : 2 400 mm / 2 700 mm / 3 000 mm",
          "Butoir de quai : Caoutchouc lamellé (60 Shore A), ép. 100 à 300 mm",
          "Support acier : Platine 6 mm galvanisée à chaud",
          "Cale de roue : Composite caoutchouc 8 kg avec chaîne",
          "Visibilité : Jaune sécurité RAL 1021 + bandes rétroréfléchissantes",
          "Références : OSHA 1910.28 antichute & ANSI MH30.3",
        ],
        applications: [
          "Quais d'expédition e-commerce et plateformes régionales",
          "Stations de réception et cross-docking à forte rotation",
          "Sas frigorifiques et niveleurs de quai",
          "Zones d'accostage poids lourds",
        ],
        features: [
          { label: "Portées", value: "2,4–3,0 m" },
          { label: "Caoutchouc", value: "60 Shore A" },
          { label: "Support", value: "Acier 6 mm" },
          { label: "Référence", value: "OSHA 1910.28" },
        ],
        mountingNotes:
          "Implanter les poteaux en dehors du débattement des coulisses de porte ; boulonner ou souder les butoirs sur la cornière de quai.",
        imageAlt: "Barrière de sécurité de quai de chargement et butoirs caoutchouc lamellés dans un entrepôt",
      },
      nl: {
        name: "Laaddock Veiligheidshek & Rubber Dockbumpers",
        tagline: "Valbeveiliging voor open laaddeuren met gelamineerde rubberen dockbumpers",
        description:
          "Compleet laaddock-pakket met gebalanceerde dockpoorten, staalversterkte 60 Shore A gelamineerde rubberen dockbumpers en wielkeggen. Voorkomt dat heftrucks van open docks rijden en vangt herhaaldelijke trailer-aanrijdingen op.",
        specs: [
          "Dockbreedte: 2.400 mm / 2.700 mm / 3.000 mm vrije doorgang",
          "Dockbumper: Gelamineerd rubber (60 Shore A), 100–300 mm diep",
          "Achterplaat: 6 mm thermisch verzinkt staal",
          "Wielkeg: Zwaar rubbercomposiet 8 kg met handgreep en ketting",
          "Zichtbaarheid: Veiligheidsgeel RAL 1021 + reflectiestrips",
          "Referentie: OSHA 1910.28 valbeveiliging & ANSI MH30.3",
        ],
        applications: [
          "Laaddocks van e-commerce en regionale distributiecentra",
          "Cross-dock overslag- en ontvangststations",
          "Koelhuis docklevellers",
          "Trailer-opstelplaatsen en expeditiepoorten",
        ],
        features: [
          { label: "Overspanning", value: "2,4–3,0 m" },
          { label: "Hardheid", value: "60 Shore A" },
          { label: "Rugplaat", value: "6 mm HDG" },
          { label: "Referentie", value: "OSHA 1910.28" },
        ],
        mountingNotes:
          "Monteer de staanders vrij van de deurgeleiders; bevestig dockbumpers direct op de stalen dockrand.",
        imageAlt: "Industriële laaddock veiligheidsbarrière met rubberen dockbumpers bij een magazijndock",
      },
    },
  },

  // =========================================================================
  // LINE 4: SAFETY BOLLARD
  // =========================================================================
  {
    id: "hdpe-flexible-bollards",
    categorySlug: "safety-bollard",
    category: "Safety Bollard",
    name: "HDPE Flexible Safety Bollards",
    tagline: "Energy-Absorbing PE100 Warehouse Bollards with >95% Shape Memory Recovery",
    description:
      "Extruded from 100% virgin PE100-grade HDPE with an internal shock-compression chamber that flexes on forklift or pallet jack impact and returns upright within seconds. UV-stabilized to ISO 4892 for 15+ years outdoor exposure and rated down to -40°C for blast freezers without cracking or repainting.",
    specs: [
      "Material: Virgin PE100 HDPE + UV Stabilization (ISO 4892 Reference)",
      "Outer Diameters: 100 mm / 150 mm / 200 mm",
      "Heights Above Grade: 900 mm / 1,100 mm / 1,300 mm",
      "Wall Thickness: 8 mm – 15 mm",
      "Operating Temperature: -40°C to +80°C",
      "Shape Recovery: >95% After Rated Glancing Impact",
      "Mounting: Surface-Mount Baseplate / Core-Drilled / Recessed Anchor",
    ],
    applications: [
      "Loading Dock Bay Separation & Overhead Door Frames",
      "Pedestrian Walkway & Forklift Lane Delineation",
      "Cold-Chain Freezer Entrances (-40°C)",
      "Outdoor Yard Perimeter & Gate Protection",
    ],
    image: "/images/warehouse-protection/flexible-warehouse-bollard.webp",
    imageAlt: "Yellow flexible PE100 HDPE warehouse safety bollard with black contrast bands and bolted base",
    gallery: [
      {
        src: "/images/warehouse-protection/flexible-warehouse-bollard.webp",
        alt: "Flexible HDPE safety bollard post for warehouse traffic control",
      },
      {
        src: "/images/warehouse-protection/amr-memory-polymer-bollard.webp",
        alt: "Heavy-wall memory-polymer safety bollard option",
      },
    ],
    features: [
      { label: "Recovery", value: ">95% Return" },
      { label: "Diameter", value: "100–200 mm" },
      { label: "Temp Range", value: "-40°C to +80°C" },
      { label: "UV Rating", value: "ISO 4892 Ref." },
    ],
    mountingNotes:
      "Available with galvanized or 304 stainless steel baseplates for humid, coastal, and food-processing washdown zones.",
    impactStandard: "BSI PAS 13 & ISO 4892 UV Reference",
    locales: {
      de: {
        name: "Flexible HDPE-Sicherheitspoller (PE100)",
        tagline: "Energieabsorbierende Rammschutzpoller mit >95 % Rückstellung bis -40 °C",
        description:
          "Aus 100 % reinem PE100-HDPE mit integrierter Dämpfungskammer: Gibt bei Stapler- oder Hubwagenkontakt kontrolliert nach und richtet sich elastisch wieder auf. UV-stabilisiert nach ISO 4892-Referenz und kältefest bis -40 °C.",
        specs: [
          "Werkstoff: Reines PE100-HDPE, UV-stabilisiert (ISO 4892 Referenz)",
          "Durchmesser: 100 mm / 150 mm / 200 mm",
          "Bauhöhen: 900 mm / 1.100 mm / 1.300 mm",
          "Wandstärke: 8 mm – 15 mm",
          "Temperaturbereich: -40 °C bis +80 °C",
          "Rückstellung: >95 % nach Nennaufprall",
          "Befestigung: Aufdübel-Fußplatte / Kernbohrung",
        ],
        applications: [
          "Toreinfahrten und Verladerampen-Abgrenzung",
          "Trennung von Fußwegen und Staplerfahrspuren",
          "Tiefkühlhaus-Durchfahrten (-40 °C)",
          "Außenhöfe und Werkszufahrten",
        ],
        features: [
          { label: "Rückstellung", value: ">95 %" },
          { label: "Durchmesser", value: "100–200 mm" },
          { label: "Temperatur", value: "-40 °C bis +80 °C" },
          { label: "UV-Schutz", value: "ISO 4892 Ref." },
        ],
        mountingNotes:
          "Wahlweise mit feuerverzinkter oder Edelstahl-304-Fußplatte für Feucht- und Lebensmittelbereiche lieferbar.",
        imageAlt: "Gelber flexibler HDPE-Sicherheitspoller mit schwarzen Warnringen für Lagerhallen",
      },
      fr: {
        name: "Potelets de Sécurité Flexibles en PEHD (PE100)",
        tagline: "Potelets amortisseurs PE100 à retour de forme >95 % jusqu'à -40 °C",
        description:
          "Extrudés en PEHD PE100 vierge avec chambre interne d'absorption d'énergie : ils fléchissent sous l'impact d'un chariot puis reprennent leur position verticale. Stabilisés UV (réf. ISO 4892) et utilisables jusqu'à -40 °C sans peinture ni corrosion.",
        specs: [
          "Matériau : PEHD PE100 vierge stabilisé UV (réf. ISO 4892)",
          "Diamètres : 100 mm / 150 mm / 200 mm",
          "Hauteurs hors sol : 900 mm / 1 100 mm / 1 300 mm",
          "Épaisseur de paroi : 8 mm à 15 mm",
          "Plage thermique : -40 °C à +80 °C",
          "Retour de forme : >95 % après choc rasant nominal",
          "Pose : Sur platine boulonnée ou carottage",
        ],
        applications: [
          "Protection d'encadrements de portes sectionnelles et quais",
          "Séparation voies chariots et passages piétons",
          "Entrées de tunnels de surgélation (-40 °C)",
          "Cours extérieures et portails logistiques",
        ],
        features: [
          { label: "Retour forme", value: ">95 %" },
          { label: "Diamètre", value: "100–200 mm" },
          { label: "Température", value: "-40 °C à +80 °C" },
          { label: "Tenue UV", value: "Réf. ISO 4892" },
        ],
        mountingNotes:
          "Disponible avec platine galvanisée ou inox 304 pour les zones humides, côtières et agroalimentaires.",
        imageAlt: "Potelet de sécurité flexible jaune en PEHD PE100 avec bandes noires pour entrepôt",
      },
      nl: {
        name: "Flexibele HDPE Veiligheidspalen (PE100)",
        tagline: "Energie-absorberende PE100 aanrijdpalen met >95 % vormherstel tot -40 °C",
        description:
          "Vervaardigd uit 100 % virgin PE100 HDPE met interne compressiekamer: buigt mee bij een heftruck- of palletwagenstoot en veert binnen seconden terug. UV-gestabiliseerd (ISO 4892 ref.) en geschikt voor vrieshuizen tot -40 °C.",
        specs: [
          "Materiaal: Virgin PE100 HDPE, UV-gestabiliseerd (ISO 4892 ref.)",
          "Diameters: 100 mm / 150 mm / 200 mm",
          "Hoogtes boven vloer: 900 mm / 1.100 mm / 1.300 mm",
          "Wanddikte: 8 mm – 15 mm",
          "Temperatuurbereik: -40 °C tot +80 °C",
          "Vormherstel: >95 % na nominale aanrijding",
          "Montage: Voetplaat opbouw / kernboring",
        ],
        applications: [
          "Bescherming van overheaddeuren en laaddocks",
          "Scheiding van looproutes en heftruckverkeer",
          "Toegangen van diepvriescellen (-40 °C)",
          "Buitenterreinen en toegangspoorten",
        ],
        features: [
          { label: "Vormherstel", value: ">95 %" },
          { label: "Diameter", value: "100–200 mm" },
          { label: "Temperatuur", value: "-40 °C tot +80 °C" },
          { label: "UV-norm", value: "ISO 4892 ref." },
        ],
        mountingNotes:
          "Verkrijgbaar met thermisch verzinkte of RVS 304 voetplaat voor natte en food-grade omgevingen.",
        imageAlt: "Gele flexibele PE100 HDPE veiligheidspaal met zwarte contrastbanden voor magazijnen",
      },
    },
  },
  {
    id: "steel-safety-bollards",
    categorySlug: "safety-bollard",
    category: "Safety Bollard",
    name: "Steel Pipe Safety Bollards",
    tagline: "Fixed Schedule 40/80 Structural Steel Bollards for Critical Plant & Structural Columns",
    description:
      "Heavy-wall 114 mm and 168 mm OD Schedule 40/80 structural steel pipe bollards built for rigid asset defense where zero deflection is required. Hot-dip galvanized with safety-yellow powder coating and optional concrete core fill for protecting building columns, fire risers, electrical switchgear, and dock leveler pits.",
    specs: [
      "Pipe Spec: 114 mm / 168 mm OD, Schedule 40 / Schedule 80 Steel",
      "Wall Thickness: 6 mm – 11 mm Heavy Wall",
      "Heights Above Grade: 900 mm / 1,100 mm / 1,300 mm",
      "Mounting Options: 12 mm Welded Baseplate (4x M16/M20) or 400 mm In-Ground Embedment",
      "Finish: Hot-Dip Galvanized (ASTM A123) + Safety Yellow RAL 1021 Powder Coat",
      "Top Cap: Welded Domed Cap or Removable Cap for Site Concrete Pour",
      "Optional Accessories: Retro-Reflective Tape Bands & Chain Eyelets",
    ],
    applications: [
      "Building Structural Columns & Mezzanine Supports",
      "Electrical Panels, Fire Hydrants & Sprinkler Risers",
      "Sectional Overhead Door Tracks & Dock Edges",
      "Outdoor Security Perimeters & Truck Gates",
    ],
    image: "/images/warehouse-protection/steel-safety-bollard.webp",
    imageAlt: "Yellow heavy-duty structural steel pipe safety bollard with bolted baseplate for warehouse column protection",
    gallery: [
      {
        src: "/images/warehouse-protection/steel-safety-bollard.webp",
        alt: "Fixed yellow Schedule 40/80 steel pipe safety bollard",
      },
      {
        src: "/images/warehouse-protection/modular-steel-warehouse-barrier.webp",
        alt: "Companion structural steel warehouse safety barrier system",
      },
    ],
    features: [
      { label: "Pipe OD", value: "114 / 168 mm" },
      { label: "Wall Spec", value: "6–11 mm Sch 80" },
      { label: "Core Option", value: "Concrete Fill" },
      { label: "Finish", value: "HDG + RAL 1021" },
    ],
    mountingNotes:
      "Select core-drilled in-ground embedment (400–500 mm) filled with concrete for maximum stopping power in front of high-voltage transformers or gas mains.",
    impactStandard: "ASTM A123 & OSHA 1910.176 Reference",
    locales: {
      de: {
        name: "Stahlrohr-Rammschutzpoller (Schedule 40/80)",
        tagline: "Starre Schwerlast-Stahlpoller für Gebäudestützen, Schaltschränke und Tore",
        description:
          "Dickwandige Stahlrohrpoller mit 114 mm oder 168 mm Außendurchmesser (6–11 mm Wandstärke) für Bereiche, in denen keinerlei Durchbiegung zulässig ist. Feuerverzinkt und pulverbeschichtet in RAL 1021, optional vor Ort mit Beton verfüllbar.",
        specs: [
          "Rohrprofil: Ø 114 mm / 168 mm, Schedule 40 / 80 Stahlrohr",
          "Wandstärke: 6 mm – 11 mm",
          "Höhe über Flur: 900 mm / 1.100 mm / 1.300 mm",
          "Montage: 12 mm Fußplatte (4x M16/M20) oder 400 mm Einbetonierung",
          "Oberfläche: Feuerverzinkt (ASTM A123) + RAL 1021 Pulverbeschichtung",
          "Abschluss: Verschweißte Kuppelkappe oder abnehmbare Kappe für Betonfüllung",
        ],
        applications: [
          "Hallenstützen und Bühnen-Tragkonstruktionen",
          "Trafos, Schaltschränke, Hydranten und Sprinklerleitungen",
          "Sektionaltor-Führungen und Rampenkanten",
          "Außenperimeter und LKW-Zufahrten",
        ],
        features: [
          { label: "Rohr-Ø", value: "114 / 168 mm" },
          { label: "Wandstärke", value: "6–11 mm" },
          { label: "Kernoption", value: "Betonfüllung" },
          { label: "Schutz", value: "HDG + RAL 1021" },
        ],
        mountingNotes:
          "Vor Transformatoren oder Gasleitungen empfehlen wir die 400–500 mm tiefe Einbetonierung mit bauseitiger Betonverfüllung.",
        imageAlt: "Gelber schwerer Stahlrohr-Rammschutzpoller mit verschweißter Fußplatte für Industriehallen",
      },
      fr: {
        name: "Potelets de Protection Fixes en Tube Acier (Sch 40/80)",
        tagline: "Poteaux acier forte épaisseur pour poteaux porteurs, armoires et portes",
        description:
          "Potelets tubulaires en acier Ø 114 ou 168 mm (épaisseur 6 à 11 mm) conçus pour les zones sans déflexion tolérée. Galvanisés à chaud avec finition jaune sécurité RAL 1021 et remplissage béton possible sur site.",
        specs: [
          "Tube acier : Ø 114 mm / 168 mm, Schedule 40 / 80",
          "Épaisseur : 6 mm à 11 mm",
          "Hauteurs hors sol : 900 mm / 1 100 mm / 1 300 mm",
          "Fixation : Platine 12 mm (4x M16/M20) ou scellement 400 mm",
          "Finition : Galvanisation à chaud (ASTM A123) + thermolaquage RAL 1021",
          "Tête : Capot bombé soudé ou amovible pour coulage béton",
        ],
        applications: [
          "Poteaux de structure et supports de mezzanines",
          "Tableaux électriques, RIA et colonnes sprinkler",
          "Glissières de portes sectionnelles et angles de quais",
          "Périmètres extérieurs et accès poids lourds",
        ],
        features: [
          { label: "Diamètre", value: "114 / 168 mm" },
          { label: "Épaisseur", value: "6–11 mm" },
          { label: "Option cœur", value: "Rempli béton" },
          { label: "Finition", value: "HDG + RAL 1021" },
        ],
        mountingNotes:
          "Privilégier le scellement de 400 à 500 mm avec remplissage béton devant les transformateurs électriques ou conduites sensibles.",
        imageAlt: "Potelet fixe jaune en tube acier forte épaisseur avec platine boulonnée pour entrepôt",
      },
      nl: {
        name: "Stalen Buis Aanrijdpalen (Schedule 40/80)",
        tagline: "Vaste dikwandige stalen aanrijdpalen voor kolommen, schakelkasten en deuren",
        description:
          "Zware stalen buispalen met Ø 114 of 168 mm buitendiameter (6–11 mm wanddikte) voor locaties waar geen doorbuiging is toegestaan. Thermisch verzinkt met veiligheidsgele RAL 1021 poedercoating en optioneel vol te storten met beton.",
        specs: [
          "Buisprofiel: Ø 114 mm / 168 mm, Schedule 40 / 80 staal",
          "Wanddikte: 6 mm – 11 mm",
          "Hoogte boven vloer: 900 mm / 1.100 mm / 1.300 mm",
          "Montage: 12 mm voetplaat (4x M16/M20) of 400 mm instortdiepte",
          "Afwerking: Thermisch verzinkt (ASTM A123) + RAL 1021 poedercoat",
          "Kop: Gelaste bolle kop of afneembare dop voor betonvulling",
        ],
        applications: [
          "Draagkolommen van magazijnhallen en entresols",
          "Elektrische installaties, brandkranen en sprinklerkleppen",
          "Geleidingen van overheaddeuren en laaddocks",
          "Terreinbeveiliging en toegangspoorten",
        ],
        features: [
          { label: "Buisdiameter", value: "114 / 168 mm" },
          { label: "Wanddikte", value: "6–11 mm" },
          { label: "Kernoptie", value: "Betonvulling" },
          { label: "Coating", value: "HDG + RAL 1021" },
        ],
        mountingNotes:
          "Kies voor 400–500 mm ingieten met betonvulling bij transformatoren, gasleidingen of kritische bouwkolommen.",
        imageAlt: "Gele zware stalen buis aanrijdpaal met voetplaat voor bescherming van magazijnkolommen",
      },
    },
  },
];

export const productCategories: ProductCategory[] = [
  {
    slug: "amr-agv-corridor",
    name: "AMR/AGV Corridor Polymer",
    icon: "AM",
    isBlueOcean: true,
    description:
      "Flexible memory-polymer guardrails, pedestrian segregation rails, and elastic bollards purpose-built for AMR/AGV robot corridors. PAS 13 referenced (9.2–16.4 kJ), LiDAR-friendly elevations, and up to 80% anchor-load reduction.",
    heroImage: "/images/warehouse-protection/amr-polymer-corridor-barrier.webp",
    heroAlt: "Flexible yellow memory-polymer guardrail protecting an AMR and AGV warehouse corridor",
    keySpecs: ["9.2–16.4 kJ PAS 13 Ref.", ">95% Elastic Recovery", "LiDAR-Clear Heights", "-30°C to -40°C Options"],
    locales: {
      de: {
        name: "AMR/AGV Polymer-Fahrwegschutz",
        description:
          "Flexible Memory-Polymer-Rammschutzgeländer, Fußgänger-Trennsysteme und elastische Poller für AMR-/FTF-Fahrwege. Nach PAS 13 (9,2–16,4 kJ), LiDAR-freundliche Holmhöhen und bis zu 80 % geringere Bodenanker-Belastung.",
        keySpecs: ["9,2–16,4 kJ PAS 13 Ref.", ">95 % Rückstellung", "LiDAR-freundlich", "Bis -40 °C Tiefkühl"],
        heroAlt: "Flexibles Memory-Polymer-Rammschutzgeländer entlang eines AMR-/FTF-Fahrwegs",
      },
      fr: {
        name: "Polymère Couloirs AMR/AGV",
        description:
          "Barrières flexibles en polymère à mémoire de forme, garde-corps piétons et potelets élastiques conçus pour les couloirs AMR/AGV. Référence PAS 13 (9,2 à 16,4 kJ), hauteurs compatibles LiDAR et protection des ancrages béton.",
        keySpecs: ["9,2–16,4 kJ Réf. PAS 13", ">95 % Retour forme", "Compatible LiDAR", "Jusqu'à -40 °C"],
        heroAlt: "Barrière flexible jaune en polymère pour couloirs de robots AMR et AGV",
      },
      nl: {
        name: "AMR/AGV Polymeer Rijpadbeveiliging",
        description:
          "Flexibele memory-polymeer barrières, voetgangersleuningen en elastische aanrijdpalen speciaal voor AMR/AGV-robotpaden. PAS 13-referentie (9,2–16,4 kJ), LiDAR-vriendelijke hoogtes en tot 80 % minder vloerankerbelasting.",
        keySpecs: ["9,2–16,4 kJ PAS 13 ref.", ">95 % Vormherstel", "LiDAR-vriendelijk", "Tot -40 °C koelgeschikt"],
        heroAlt: "Flexibele gele memory-polymeer veiligheidsbarrière langs een AMR/AGV-rijpad",
      },
    },
  },
  {
    slug: "rack-protector",
    name: "Rack Protector",
    icon: "RP",
    description:
      "Heavy-duty Q345 steel and PE100 HDPE column guards, end-of-aisle barriers, and clip-on upright sleeves for pallet racking. Bolt-on and no-drill retrofit options for major rack brands.",
    heroImage: "/images/warehouse-protection/steel-rack-column-guard.webp",
    heroAlt: "Heavy-duty steel pallet rack column protector installed in a warehouse",
    keySpecs: ["15,000 lbs Impact Ref.", "Q345 Steel / PE100 HDPE", "OSHA 1910.176 Ref.", "Bolt-On & Clip-On"],
    locales: {
      de: {
        name: "Regalanfahrschutz",
        description:
          "Schwerlast-Stützenschutz aus Q345-Stahl und elastischem PE100-HDPE sowie Regalendenschutz für alle gängigen Palettenregalsysteme — zum Aufdübeln oder zur bohrfreien Schnellmontage.",
        keySpecs: ["15.000 lbs Referenz", "Q345 Stahl / PE100", "OSHA 1910.176 Ref.", "Aufdübel & Bohrfrei"],
        heroAlt: "Schwerlast-Regalanfahrschutz aus Stahl an einer Palettenregalstütze",
      },
      fr: {
        name: "Protection de Rayonnage",
        description:
          "Sabots acier Q345, coques PEHD PE100, barrières d'extrémité d'allée et manchons sans perçage pour montants de rayonnages palettes, compatibles avec les principaux profils du marché.",
        keySpecs: ["Réf. 15 000 lbs", "Acier Q345 / PE100", "Réf. OSHA 1910.176", "Boulonné ou sanglé"],
        heroAlt: "Sabot de protection de rayonnage en acier haute résistance installé en entrepôt",
      },
      nl: {
        name: "Stellingbescherming",
        description:
          "Zware Q345 stalen stijlbeschermers, flexibele PE100 HDPE-hoezen en kopse stellingbeugels voor palletstellingen. Snel te monteren via vloerankers of boorvrije klembevestiging.",
        keySpecs: ["15.000 lbs impactref.", "Q345 Staal / PE100", "OSHA 1910.176 ref.", "Anker- of klembevestiging"],
        heroAlt: "Zware stalen stijlbeschermer voor palletstellingen in een distributiecentrum",
      },
    },
  },
  {
    slug: "warehouse-barrier",
    name: "Warehouse Barrier",
    icon: "WB",
    description:
      "Modular structural steel crash barriers (up to 20,000 J PAS 13 reference), loading dock fall-prevention gates, and steel-backed laminated rubber dock bumpers.",
    heroImage: "/images/warehouse-protection/modular-steel-warehouse-barrier.webp",
    heroAlt: "Modular steel warehouse safety guardrail system separating forklift lanes",
    keySpecs: ["20,000 J Impact Ref.", "1–3 Rail Heights", "PAS 13 Referenced", "Dock Gates & Bumpers"],
    locales: {
      de: {
        name: "Schutzgeländer & Rampen",
        description:
          "Modulare Stahl-Rammschutzgeländer bis 20.000 J (PAS 13-Referenz), Verladerampen-Schutzschranken und lamellierte Gummi-Anfahrpuffer für sichere Logistik-Verkehrswege.",
        keySpecs: ["20.000 J Referenz", "1–3 Holmhöhen", "PAS 13 Referenz", "Rampen & Puffer"],
        heroAlt: "Modulares Stahl-Rammschutzgeländer zur Trennung von Staplerwegen im Lager",
      },
      fr: {
        name: "Barrières & Quais",
        description:
          "Garde-corps modulaires en acier jusqu'à 20 000 J (réf. PAS 13), barrières antichute de quai et butoirs caoutchouc lamellés pour sécuriser vos flux logistiques.",
        keySpecs: ["Réf. 20 000 J", "1 à 3 lisses", "Référence PAS 13", "Quais & butoirs"],
        heroAlt: "Garde-corps modulaire en acier protégeant les voies de circulation en entrepôt",
      },
      nl: {
        name: "Aanrijdhekwerk & Docks",
        description:
          "Modulaire stalen vangrails tot 20.000 J (PAS 13-referentie), valbeveiligingspoorten voor laaddocks en gelamineerde rubberen dockbumpers.",
        keySpecs: ["20.000 J impactref.", "1–3 liggerhoogtes", "PAS 13-referentie", "Dockpoorten & bumpers"],
        heroAlt: "Modulair stalen aanrijdhekwerk ter afscheiding van heftruckroutes",
      },
    },
  },
  {
    slug: "safety-bollard",
    name: "Safety Bollard",
    icon: "SB",
    description:
      "Flexible PE100 HDPE rebound bollards and fixed Schedule 40/80 steel pipe bollards for protecting structural columns, overhead doors, electrical panels, and dock perimeters.",
    heroImage: "/images/warehouse-protection/steel-safety-bollard.webp",
    heroAlt: "Heavy-duty yellow safety bollard protecting warehouse infrastructure",
    keySpecs: [">95% HDPE Rebound", "Sch 40/80 Steel Pipe", "-40°C Cold Rated", "Surface & Embedded"],
    locales: {
      de: {
        name: "Rammschutzpoller",
        description:
          "Flexible PE100-HDPE-Poller mit Rückstellung sowie starre Schedule-40/80-Stahlrohrpoller zum Schutz von Hallenstützen, Toren, Schaltschränken und Außenbereichen.",
        keySpecs: [">95 % HDPE Rückstellung", "Sch 40/80 Stahlrohr", "Bis -40 °C", "Aufdübel & Einbetonier"],
        heroAlt: "Gelber schwerer Rammschutzpoller für Hallenstützen und Torbereiche",
      },
      fr: {
        name: "Potelets de Sécurité",
        description:
          "Potelets flexibles PEHD PE100 à mémoire de forme et potelets fixes en tube acier Schedule 40/80 pour protéger poteaux, portes sectionnelles et équipements critiques.",
        keySpecs: ["Retour >95 % PEHD", "Tube acier Sch 40/80", "Jusqu'à -40 °C", "Platine ou scellement"],
        heroAlt: "Potelet de sécurité jaune protégeant les infrastructures d'un entrepôt",
      },
      nl: {
        name: "Veiligheidspalen",
        description:
          "Flexibele PE100 HDPE aanrijdpalen en vaste Schedule 40/80 stalen buispalen voor kolommen, overheaddeuren, schakelkasten en terreingrenzen.",
        keySpecs: [">95 % HDPE herstel", "Sch 40/80 staalbuis", "Tot -40 °C", "Voetplaat & instort"],
        heroAlt: "Gele zware veiligheidspaal ter bescherming van magazijninfrastructuur",
      },
    },
  },
];

export const customerSegments: CustomerSegment[] = [
  {
    id: "amr-automated-fulfillment",
    name: "AMR/AGV & Automated Fulfillment Centers",
    tagline: "Goods-to-Person Robotics, High-Density Shuttle & E-Commerce Hubs",
    description:
      "Automated warehouses deploying Autonomous Mobile Robots (AMRs) and Automated Guided Vehicles (AGVs) cannot rely on rigid steel alone: floor-anchor pullout ruins laser-leveled slabs and QR navigation grids, while standard painted steel chips and disrupts optical sensors. Our memory-polymer corridor barriers absorb glancing and low-chassis impacts, rebound cleanly, and segregate human picking aisles from robotic transit lanes.",
    painPoints: [
      "Rigid steel impacts crack epoxy/concrete slabs and tear out M16 anchors across QR & SLAM navigation floors",
      "Mixed pedestrian-AMR zones require continuous physical segregation with self-closing maintenance access",
      "Charging docks, conveyor noses, and high-speed doors need non-conductive, paint-free elastic impact posts",
      "Safety beams must align with AMR chassis heights without falsely triggering horizontal LiDAR safety curtains",
    ],
    recommendedProducts: [
      "amr-corridor-flexible-barrier",
      "amr-pedestrian-segregation-rail",
      "amr-memory-polymer-bollard",
    ],
    stats: [
      { value: "9.2–16.4 kJ", label: "PAS 13 polymer energy band" },
      { value: "80%", label: "Anchor shear-force reduction" },
      { value: ">95%", label: "Post-impact elastic recovery" },
    ],
    image: "/images/warehouse-protection/amr-warehouse-corridor-scene.webp",
    imageAlt: "Automated warehouse corridor engineered for AMR and AGV robotic operations",
    ctaLabel: "REQUEST AMR CORRIDOR LAYOUT REVIEW",
    locales: {
      de: {
        name: "AMR-/FTF- & Automatisierte Fulfillment-Zentren",
        tagline: "Goods-to-Person-Robotik, Shuttle-Lager und E-Commerce-Hubs",
        description:
          "Automatisierte Lager mit autonomen mobilen Robotern (AMR) und FTF stellen besondere Anforderungen an den Rammschutz: Starre Stahlschäden reißen Bodenanker aus präzisionsgeschliffenen Hallenböden und zerstören QR-Navigationsraster. Unsere Memory-Polymer-Barrieren dämpfen Stöße elastisch, schützen den Boden und trennen Personen- und Roboterfahrwege zuverlässig.",
        painPoints: [
          "Starre Stahlanpralle beschädigen Industrieböden und reißen M16-Anker in QR-/SLAM-Navigationszonen heraus",
          "Mensch-Roboter-Mischzonen erfordern klare physische Trennung inkl. selbstschließender Wartungstüren",
          "Ladestationen und Torführungen benötigen nichtleitende, lackierfreie elastische Poller",
          "Holmhöhen müssen auf Roboter-Chassis und horizontale LiDAR-Schutzfelder abgestimmt sein",
        ],
        stats: [
          { value: "9,2–16,4 kJ", label: "PAS 13 Polymer-Energiebereich" },
          { value: "80 %", label: "Weniger Bodenanker-Last" },
          { value: ">95 %", label: "Elastische Rückstellung" },
        ],
        imageAlt: "Automatisierter Logistikkorridor für AMR- und FTF-Roboterbetrieb",
        ctaLabel: "AMR-FAHRWEG-PRÜFUNG ANFORDERN",
      },
      fr: {
        name: "Entrepôts Automatisés AMR/AGV & E-Commerce",
        tagline: "Robotique Goods-to-Person, navettes palettes et hubs automatisés",
        description:
          "Dans les entrepôts équipés d'AMR et d'AGV, un choc sur une barrière acier rigide peut fissurer la dalle béton et dégrader les repères QR ou SLAM. Nos barrières polymère à mémoire de forme absorbent l'énergie d'impact, préservent les ancrages de sol et séparent durablement opérateurs et couloirs robotisés.",
        painPoints: [
          "Les chocs sur acier rigide arrachent les ancrages M16 et endommagent les dalles de navigation QR/SLAM",
          "Les zones mixtes piétons-robots exigent une séparation physique avec portillons auto-fermants",
          "Les stations de charge requièrent des potelets non conducteurs sans écaillement de peinture",
          "Les hauteurs de lisse doivent protéger les châssis bas sans perturber les scanners LiDAR",
        ],
        stats: [
          { value: "9,2–16,4 kJ", label: "Plage énergie réf. PAS 13" },
          { value: "80 %", label: "Réduction d'effort sur ancrages" },
          { value: ">95 %", label: "Retour élastique après choc" },
        ],
        imageAlt: "Allée d'entrepôt logistique automatisé adaptée aux flottes AMR et AGV",
        ctaLabel: "DEMANDER UNE ÉTUDE COULOIR AMR",
      },
      nl: {
        name: "AMR/AGV & Geautomatiseerde Fulfilmentcentra",
        tagline: "Goods-to-Person robotica, shuttlestellingen en e-commerce hubs",
        description:
          "In geautomatiseerde magazijnen met AMR- en AGV-robots veroorzaken harde aanrijdingen op star staal vaak betonscheuren rond vloerankers en verstoring van QR- of SLAM-navigatie. Onze memory-polymeer barrières vangen stoten elastisch op, sparen de vloer en scheiden looproutes veilig van robotpaden.",
        painPoints: [
          "Harde staalimpact trekt M16-vloerankers los en beschadigt nauwkeurige QR- en SLAM-vloeren",
          "Gemengde mens-robot zones vragen om fysieke scheiding met zelfsluitende poorten",
          "Laadstations en snelloopdeuren vereisen niet-geleidende, verf-vrije elastische palen",
          "Balkhoogtes moeten aansluiten op robotchassis zonder LiDAR-sensoren te verstoren",
        ],
        stats: [
          { value: "9,2–16,4 kJ", label: "PAS 13 polymeer energiebereik" },
          { value: "80 %", label: "Minder belasting op vloerankers" },
          { value: ">95 %", label: "Elastisch vormherstel" },
        ],
        imageAlt: "Geautomatiseerd magazijnpad geschikt voor AMR- en AGV-robots",
        ctaLabel: "VRAAG AMR-RIJPAD ADVIES AAN",
      },
    },
  },
  {
    id: "logistics-cold-chain",
    name: "3PL Distribution & Cold-Chain Hubs",
    tagline: "High-Throughput Forklift Aisles, Cross-Dock Bays & Sub-Zero Freezers",
    description:
      "Multi-shift 3PL warehouses, cross-dock terminals, and -25°C to -40°C cold-chain facilities combine heavy counterbalance forklifts with continuous trailer turnover. Pairing Q345 steel rack column guards and modular crash barriers with cold-rated PE100 polymer guards reduces rack repair downtime and helps satisfy insurer PAS 13 and OSHA 1910.176 audits.",
    painPoints: [
      "Exposed selective rack uprights and aisle corners take repeated pallet and fork strikes across 24/7 shifts",
      "Loading bay drop-offs and heavy trailer impacts wear down undersized dock bumpers rapidly",
      "Sub-zero cold storage causes standard plastics to shatter — cold-rated PE100 polymer stays resilient to -40°C",
      "Direct factory supply avoids multi-tier distributor markups on full-facility retrofit rollouts",
    ],
    recommendedProducts: [
      "steel-rack-column-guards",
      "hdpe-rack-end-guards",
      "modular-steel-barriers",
      "dock-barrier-systems",
    ],
    stats: [
      { value: "20,000 J", label: "Steel barrier PAS 13 ref." },
      { value: "-40°C", label: "Freezer-rated PE100 HDPE" },
      { value: "24 h", label: "Engineering quote response" },
    ],
    image: "/images/warehouse-protection/warehouse-safety-scene.webp",
    imageAlt: "Industrial distribution warehouse aisle protected with pallet rack guards and safety barriers",
    ctaLabel: "REQUEST 3PL & COLD-CHAIN QUOTE",
    locales: {
      de: {
        name: "3PL-Distributions- & Tiefkühllager",
        tagline: "Hochfrequenz-Staplergassen, Cross-Docking und Tiefkühllogistik bis -40 °C",
        description:
          "Im Mehrschichtbetrieb von 3PL-Lagern, Umschlaghallen und Tiefkühlzentren treffen schwere Stapler auf hohe Torfrequenz. Die Kombination aus Q345-Stahl-Regalschutz, modularen Schutzplanken und tiefkühlfestem PE100-Polymer senkt Ausfallzeiten und unterstützt PAS 13- sowie Versicherungs-Audits.",
        painPoints: [
          "Regalstützen und Gangecken im 24/7-Betrieb sind ständigen Gabel- und Palettenstößen ausgesetzt",
          "Hohe LKW-Wechselraten beanspruchen Rampenpuffer und offene Ladetore extrem stark",
          "Bei -25 °C bis -40 °C verspröden Standardkunststoffe — kältefestes PE100 bleibt elastisch",
          "Direktbezug ab Werk reduziert Beschaffungskosten bei hallenweiten Nachrüstungen",
        ],
        stats: [
          { value: "20.000 J", label: "Stahlbarriere PAS 13 Ref." },
          { value: "-40 °C", label: "Tiefkühl-PE100-HDPE" },
          { value: "24 Std.", label: "Technische Angebotsantwort" },
        ],
        imageAlt: "Industrieller Lagerfahrweg mit Palettenregalen und Rammschutzsystemen",
        ctaLabel: "3PL- & TIEFKÜHL-ANGEBOT ANFORDERN",
      },
      fr: {
        name: "Plateformes 3PL & Entrepôts Frigorifiques",
        tagline: "Allées chariots haute cadence, quais cross-dock et grand froid -40 °C",
        description:
          "Les plateformes 3PL et entrepôts sous température dirigée cumulent trafic intense de chariots frontaux et rotations continues à quai. L'association de sabots acier Q345, garde-corps modulaires et protections PE100 grand froid réduit les arrêts d'exploitation et facilite vos audits assurance PAS 13.",
        painPoints: [
          "Les montants et têtes de racks subissent des chocs répétés en exploitation 24 h/24",
          "Les quais à forte rotation nécessitent des barrières antichute et butoirs renforcés",
          "Les plastiques standards deviennent cassants à -25 °C : le PE100 reste souple jusqu'à -40 °C",
          "L'approvisionnement direct usine optimise le budget des déploiements multi-allées",
        ],
        stats: [
          { value: "20 000 J", label: "Barrière acier réf. PAS 13" },
          { value: "-40 °C", label: "PEHD PE100 grand froid" },
          { value: "24 h", label: "Réponse devis technique" },
        ],
        imageAlt: "Allée de centre de distribution équipée de protections de rayonnage et garde-corps",
        ctaLabel: "DEMANDER UN DEVIS 3PL / FROID",
      },
      nl: {
        name: "3PL Distributiecentra & Koel- en Vrieshuizen",
        tagline: "Intensieve heftruckgangen, cross-dock docks en vriesopslag tot -40 °C",
        description:
          "In 24/7 3PL-magazijnen, overslaghallen en vrieshuizen gaan zware heftrucks samen met hoge dockbezetting. De combinatie van Q345 stalen stellingbescherming, modulaire vangrails en vriesbestendig PE100-polymeer beperkt stilstand en ondersteunt PAS 13-audits.",
        painPoints: [
          "Stellingstaanders en kopkanten krijgen continu klappen tijdens drukke ploegendiensten",
          "Open laaddocks en zware trailers vragen om duurzame dockpoorten en rubberen bumpers",
          "Standaard kunststof breekt bij -25 °C — koudslagvast PE100 blijft flexibel tot -40 °C",
          "Directe fabriekslevering bespaart aanzienlijk op grootschalige magazijnprojecten",
        ],
        stats: [
          { value: "20.000 J", label: "Stalen barrière PAS 13 ref." },
          { value: "-40 °C", label: "Vriesbestendig PE100 HDPE" },
          { value: "24 uur", label: "Technische offerte-reactie" },
        ],
        imageAlt: "Distributiecentrum met palletstellingen en industriële aanrijdbeveiliging",
        ctaLabel: "VRAAG 3PL & KOELHUIS OFFERTE AAN",
      },
    },
  },
];

export const localizedGeneralFaqs: Record<Locale, FAQEntry[]> = {
  en: [
    {
      question: "Why use memory-polymer barriers instead of rigid steel in AMR/AGV corridors?",
      answer:
        "Memory-polymer barriers flex on impact to absorb 9.2–16.4 kJ (BSI PAS 13 reference) and cut floor-anchor shear forces by up to 80%, preventing concrete cracking around QR navigation codes and SLAM reference slabs. They also rebound to >95% original shape without paint chips that can interfere with optical sensors.",
    },
    {
      question: "What standards apply to warehouse rack protectors and safety barriers?",
      answer:
        "Facilities commonly reference OSHA 1910.176 and ANSI MH16.1 for pallet rack structural integrity and column guarding, alongside BSI PAS 13:2017 for testing and rating workplace safety barriers in Joules. Confirm site-specific requirements with your EHS team and rack engineer.",
    },
    {
      question: "When should we choose Q345 steel versus PE100 polymer protection?",
      answer:
        "Select Q345 steel column guards and Schedule 40/80 bollards where heavy counterbalance forklifts operate and zero deflection is required (structural columns, electrical switchgear, rack corners). Choose memory-polymer or PE100 HDPE in AMR/AGV corridors, narrow aisles, pedestrian segregation lanes, and -40°C cold-chain freezers.",
    },
    {
      question: "How fast can AEGIS supply engineering quotes, CAD checks, and export orders?",
      answer:
        "Send your aisle counts or warehouse CAD layout to sales@100guards.com or WhatsApp +1 (786) 408-2951. Our engineering desk responds within 24 hours with a product bill of materials and anchor spec, with standard orders shipping in 15–25 days (FOB / CIF / DDP options to US and EU).",
    },
  ],
  de: [
    {
      question: "Warum sind Memory-Polymer-Barrieren in AMR-/FTF-Fahrwegen besser als starrer Stahl?",
      answer:
        "Memory-Polymer-Barrieren absorbieren 9,2–16,4 kJ (BSI PAS 13-Referenz) durch kontrollierte Verformung und reduzieren die Kräfte auf Bodenanker um bis zu 80 %. Dadurch bleiben Präzisionsböden, QR-Navigationsraster und LiDAR-Sensoren frei von Betonschäden und Lacksplittern.",
    },
    {
      question: "Welche Normen gelten als Referenz für Lager-Rammschutz und Schutzgeländer?",
      answer:
        "In der Praxis dienen BSI PAS 13:2017 (Aufprallenergie in Joule), DGUV/EN-Anforderungen an Regalanfahrschutz sowie international OSHA 1910.176 und ANSI MH16.1 als technische Orientierung. Bitte stimmen Sie standortspezifische Vorgaben mit Ihrer Fachkraft für Arbeitssicherheit ab.",
    },
    {
      question: "Wann sollten Sie Q345-Stahl und wann PE100-/Memory-Polymer einsetzen?",
      answer:
        "Setzen Sie Q345-Stahl und Schedule-40/80-Poller ein, wo schwere Gegengewichtsstapler fahren und null Durchbiegung zulässig ist (Hallenstützen, Schaltschränke, Regalecken). Wählen Sie Memory-Polymer bzw. PE100-HDPE für AMR-/FTF-Fahrwege, Fußgängertrennung und Tiefkühllager bis -40 °C.",
    },
    {
      question: "Wie schnell erhalten Sie Angebot, CAD-Prüfung und Exportlieferung?",
      answer:
        "Senden Sie Ihren Hallenplan oder Stückzahlen an sales@100guards.com oder per WhatsApp an +1 (786) 408-2951. Sie erhalten innerhalb von 24 Stunden eine technische Rückmeldung mit Stückliste und Dübelempfehlung; Standardlieferungen erfolgen in 15–25 Tagen (FOB / CIF / DDP).",
    },
  ],
  fr: [
    {
      question: "Pourquoi choisir des barrières polymère à mémoire de forme dans les couloirs AMR/AGV ?",
      answer:
        "Les barrières polymère absorbent 9,2 à 16,4 kJ (référence BSI PAS 13) par flexion contrôlée et réduisent jusqu'à 80 % l'effort transmis aux ancrages béton. Elles préservent ainsi la planéité des dalles de navigation QR/SLAM et évitent les éclats de peinture face aux capteurs LiDAR.",
    },
    {
      question: "Quelles normes encadrent les protections de rayonnage et barrières d'entrepôt ?",
      answer:
        "Les bureaux d'études se réfèrent couramment à la norme BSI PAS 13:2017 pour les niveaux d'énergie d'impact en Joules, ainsi qu'aux repères OSHA 1910.176 et ANSI MH16.1 pour la protection des montants de racks. Vérifiez les exigences locales avec votre responsable HSE.",
    },
    {
      question: "Comment arbitrer entre acier Q345 et polymère PE100 dans votre entrepôt ?",
      answer:
        "Privilégiez l'acier Q345 et les potelets Schedule 40/80 lorsqu'aucune déflexion n'est permise face aux chariots lourds (poteaux porteurs, armoires électriques, têtes de racks). Choisissez le polymère à mémoire de forme ou PE100 pour les couloirs AMR/AGV, allées piétonnes et chambres froides jusqu'à -40 °C.",
    },
    {
      question: "Quels sont vos délais pour un devis technique, une étude CAO et une expédition ?",
      answer:
        "Transmettez votre plan ou quantitatif à sales@100guards.com ou sur WhatsApp au +1 (786) 408-2951. Notre équipe technique vous répond sous 24 heures avec nomenclature et spécifications d'ancrage ; les références standards sont expédiées en 15 à 25 jours (FOB / CIF / DDP).",
    },
  ],
  nl: [
    {
      question: "Waarom memory-polymeer barrières kiezen in AMR/AGV-rijpaden in plaats van star staal?",
      answer:
        "Memory-polymeer barrières vangen 9,2–16,4 kJ (BSI PAS 13-referentie) elastisch op en verlagen de belasting op vloerankers tot 80 %. Zo blijven vlakke betonvloeren en QR-/SLAM-navigatierasters heel en ontstaan er geen verfschilfers nabij LiDAR-sensoren.",
    },
    {
      question: "Welke richtlijnen gelden voor stellingbescherming en magazijnbarrières?",
      answer:
        "Internationaal worden BSI PAS 13:2017 (impactenergie in Joule), OSHA 1910.176 en ANSI MH16.1 gebruikt als technische referentie naast lokale Arbo- en stellingkeuringseisen. Stem de uiteindelijke specificatie af met je veiligheidskundige.",
    },
    {
      question: "Wanneer kies je voor Q345 staal en wanneer voor PE100 of memory-polymeer?",
      answer:
        "Kies Q345 staal en Schedule 40/80 palen bij zwaar heftruckverkeer waar geen doorbuiging mag optreden (bouwkolommen, schakelkasten, stellingkoppen). Kies memory-polymeer of PE100 HDPE voor AMR/AGV-rijpaden, voetgangersscheiding en vrieshuizen tot -40 °C.",
    },
    {
      question: "Hoe snel ontvang je een offerte, CAD-check en levering?",
      answer:
        "Mail je plattegrond of aantallen naar sales@100guards.com of stuur een bericht via WhatsApp naar +1 (786) 408-2951. Binnen 24 uur ontvang je een technische reactie met stuklijst en ankeradvies; standaardorders vertrekken binnen 15–25 dagen (FOB / CIF / DDP).",
    },
  ],
};

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.id === slug);
}

export function getLocalizedProduct(product: Product, locale: Locale) {
  if (locale === "en") {
    return {
      ...product,
      localizedCategory: product.category,
    };
  }
  const loc = product.locales[locale];
  const cat = productCategories.find((c) => c.slug === product.categorySlug);
  return {
    ...product,
    name: loc.name,
    tagline: loc.tagline,
    description: loc.description,
    specs: loc.specs,
    applications: loc.applications,
    features: loc.features,
    mountingNotes: loc.mountingNotes,
    imageAlt: loc.imageAlt,
    localizedCategory: cat ? cat.locales[locale].name : product.category,
  };
}

export function getLocalizedCategories(locale: Locale) {
  return productCategories.map((cat) => {
    const count = products.filter((p) => p.categorySlug === cat.slug).length;
    if (locale === "en") {
      return {
        slug: cat.slug,
        name: cat.name,
        icon: cat.icon,
        description: cat.description,
        heroImage: cat.heroImage,
        heroAlt: cat.heroAlt,
        keySpecs: cat.keySpecs,
        isBlueOcean: cat.isBlueOcean,
        count,
      };
    }
    const loc = cat.locales[locale];
    return {
      slug: cat.slug,
      name: loc.name,
      icon: cat.icon,
      description: loc.description,
      heroImage: cat.heroImage,
      heroAlt: loc.heroAlt,
      keySpecs: loc.keySpecs,
      isBlueOcean: cat.isBlueOcean,
      count,
    };
  });
}

export function getLocalizedSegments(locale: Locale) {
  return customerSegments.map((seg) => {
    if (locale === "en") {
      return {
        id: seg.id,
        name: seg.name,
        tagline: seg.tagline,
        description: seg.description,
        painPoints: seg.painPoints,
        recommendedProducts: seg.recommendedProducts,
        stats: seg.stats,
        image: seg.image,
        imageAlt: seg.imageAlt,
        ctaLabel: seg.ctaLabel,
      };
    }
    const loc = seg.locales[locale];
    return {
      id: seg.id,
      name: loc.name,
      tagline: loc.tagline,
      description: loc.description,
      painPoints: loc.painPoints,
      recommendedProducts: seg.recommendedProducts,
      stats: loc.stats,
      image: seg.image,
      imageAlt: loc.imageAlt,
      ctaLabel: loc.ctaLabel,
    };
  });
}
