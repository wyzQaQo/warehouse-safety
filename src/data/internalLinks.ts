import { localizedPath, type Locale } from "@/lib/i18n";

/**
 * Editorial internal-link specifications for 100guards.com.
 *
 * Each spec is a tuple [target, en, de, fr, nl]. Every phrase must appear
 * verbatim in the localized paragraph text it is rendered in; an empty string
 * means "no link for that locale". The target is resolved to a locale-prefixed
 * URL via localizedPath(). Only the first non-overlapping occurrence of each
 * phrase is wrapped, so the visible copy stays byte-for-byte identical to the
 * original text — a link is added, never a word changed.
 */

export type LinkTarget =
  | { kind: "product"; slug: string }
  | { kind: "page"; path: string };

type Raw = [LinkTarget, string, string, string, string];

export interface LinkSpec {
  phrase: string;
  href: string;
}

export type ParagraphLinks = LinkSpec[];

export interface ResourcesGuideLinks {
  summary: ParagraphLinks;
  note: ParagraphLinks;
}

export interface ProductPageLinks {
  tagline: ParagraphLinks;
  description: ParagraphLinks;
  mountingNotes: ParagraphLinks;
}

export interface InternalLinkSpecs {
  home: {
    heroDesc: ParagraphLinks;
    blueOceanDesc: ParagraphLinks;
    linesDesc: ParagraphLinks;
  };
  productsPage: {
    subtitle: ParagraphLinks;
    cardDescription: Record<string, ParagraphLinks>;
  };
  about: { subtitle: ParagraphLinks; engineeringDesc: ParagraphLinks };
  resources: { subtitle: ParagraphLinks; guides: ResourcesGuideLinks[] };
  contact: { subtitle: ParagraphLinks; originLine: ParagraphLinks };
  productPages: Record<string, ProductPageLinks>;
}

function P(slug: string): LinkTarget {
  return { kind: "product", slug };
}
function G(path: string): LinkTarget {
  return { kind: "page", path };
}

const LOCALE_COL: Record<Locale, 1 | 2 | 3 | 4> = { en: 1, de: 2, fr: 3, nl: 4 };

/* ------------------------------------------------------------------ HOME */

const HOME_HERO: Raw[] = [
  [P("amr-corridor-flexible-barrier"), "Memory-polymer AMR/AGV corridor guardrails", "Flexible Memory-Polymer-Geländer für AMR-/FTF-Fahrwege", "Barrières polymère à mémoire de forme pour couloirs AMR/AGV", "Flexibele memory-polymeer AMR/AGV-barrières"],
  [P("steel-rack-column-guards"), "Q345 structural steel rack protectors", "Q345-Stahl-Regalschutz", "sabots de rayonnage acier Q345", "Q345 stalen stellingbescherming"],
  [P("modular-steel-barriers"), "modular crash barriers", "modulare Schutzplanken", "garde-corps modulaires", "modulaire aanrijdhekken"],
  [P("hdpe-flexible-bollards"), "PE100 safety bollards", "PE100-Poller", "potelets PE100", "PE100 veiligheidspalen"],
];

const HOME_BLUE_OCEAN: Raw[] = [
  [P("amr-corridor-flexible-barrier"), "9.2–16.4 kJ PAS 13 energy absorption", "9,2–16,4 kJ Energieaufnahme nach PAS 13-Referenz", "absorption 9,2 à 16,4 kJ (réf. PAS 13)", "9,2–16,4 kJ PAS 13 energie-opname"],
  [P("amr-memory-polymer-bollard"), ">95% elastic rebound", ">95 % Rückstellung", "retour élastique >95 %", ">95 % vormherstel"],
];

const HOME_LINES: Raw[] = [
  [P("amr-corridor-flexible-barrier"), "autonomous AMR corridors", "autonomen AMR-Fahrwegen", "couloirs robotisés AMR", "autonome AMR-rijpaden"],
  [P("steel-rack-column-guards"), "high-bay pallet racking", "Hochregallager", "rayonnages grande hauteur", "hoogbouw palletstellingen"],
  [P("dock-barrier-systems"), "loading docks", "Verladerampen", "quais de chargement", "laaddocks"],
  [P("hdpe-rack-end-guards"), "-40°C cold-chain freezers", "-40 °C Tiefkühlhallen", "chambres froides à -40 °C", "-40 °C vrieshuizen"],
];

/* -------------------------------------------------------------- PRODUCTS */

const PRODUCTS_SUBTITLE: Raw[] = [
  [P("modular-steel-barriers"), "PAS 13 energy references", "BSI PAS 13 Energie-Referenzen", "repères d'énergie PAS 13", "PAS 13 energiereferenties"],
  [P("hdpe-rack-end-guards"), "cold-chain temperature ratings", "Tiefkühl-Temperaturbereichen", "tenues grand froid", "vriesgeschikte temperatuurbereiken"],
];

const PRODUCT_CARDS: Record<string, Raw[]> = {
  "amr-corridor-flexible-barrier": [
    [G("/resources"), "BSI PAS 13 test methodology", "BSI PAS 13-Prüfmethodik", "méthodologie de référence BSI PAS 13", "BSI PAS 13-referentiemethodiek"],
    [P("amr-memory-polymer-bollard"), "M16 floor anchors", "M16-Bodenanker", "ancrages M16", "M16-vloerankers"],
  ],
  "amr-pedestrian-segregation-rail": [
    [G("/resources"), "12.8–16.4 kJ PAS 13 reference", "12,8–16,4 kJ nach BSI PAS 13-Referenz", "12,8 à 16,4 kJ, référence PAS 13", "12,8–16,4 kJ PAS 13-referentie"],
    [P("amr-corridor-flexible-barrier"), "mixed human-robot distribution facilities", "gemischtem AMR-/FTF- und Personenverkehr", "entrepôts associant opérateurs et flottes AMR/AGV", "magazijnen waar medewerkers en AMR/AGV-robots samenwerken"],
  ],
  "amr-memory-polymer-bollard": [
    [G("/resources"), "9.2–11.8 kJ impact absorption", "9,2–11,8 kJ Energieaufnahme", "absorber 9,2 à 11,8 kJ", "9,2–11,8 kJ impactabsorptie"],
    [P("amr-corridor-flexible-barrier"), "AMR/AGV charging stations", "AMR-/FTF-Ladestationen", "bornes de recharge AMR/AGV", "AMR/AGV-laadstations"],
  ],
  "steel-rack-column-guards": [
    [P("steel-rack-corner-guard"), "6–12 mm Q345 structural steel", "6–12 mm Q345-Baustahl", "acier de structure Q345 de 6 à 12 mm", "6–12 mm Q345 constructiestaal"],
    [P("modular-steel-barriers"), "15,000 lbs @ 5 mph", "schweren Staplerkollisionen", "chocs de chariots élévateurs", "zonder bestaande palletstellingen te demonteren"],
  ],
  "hdpe-rack-end-guards": [
    [P("warehouse-rack-upright-guard"), "double-wall energy-absorbing internal buffer", "doppelwandiger Pufferkammer", "chambre d'absorption à double paroi", "dubbele schokabsorberende bufferkamer"],
    [G("/resources"), "-40°C cold-chain freezers", "Tiefkühllager", "entrepôt frigorifique", "vriestemperaturen tot -40 °C"],
  ],
  "steel-rack-corner-guard": [
    [P("steel-rack-column-guards"), "double-deep or single rack end frames", "Einzel- und Doppelregalzeilen", "têtes de racks simples ou dos-à-dos", "enkele of dubbele stellingkoppen"],
    [P("modular-steel-barriers"), "89 mm OD x 4.5 mm structural steel tube", "89 mm x 4,5 mm Stahlrohr", "tube acier 89 x 4,5 mm", "Ø 89 x 4,5 mm buis"],
  ],
  "warehouse-rack-upright-guard": [
    [P("hdpe-rack-end-guards"), "internal honeycomb impact ribs", "internen Wabenrippen", "nervures alvéolaires internes", "interne schokribben"],
    [P("hdpe-rack-end-guards"), "rapid strap-fastening", "Gurtbefestigung", "Manchon enveloppant en PEHD haute résistance", "dubbele spanbanden"],
  ],
  "modular-steel-barriers": [
    [G("/resources"), "BSI PAS 13:2017 reference loads up to 20,000 Joules", "bis 20.000 Joule Aufprallenergie (BSI PAS 13-Referenz)", "référence d'impact jusqu'à 20 000 Joules (PAS 13)", "impactreferentie tot 20.000 Joule (BSI PAS 13)"],
    [P("steel-safety-bollards"), "isolate forklift travel lanes, mezzanines, and critical plant equipment", "Staplerfahrwege, Bühnenkanten und kritische Anlagentechnik", "voies de chariots, mezzanines et équipements critiques", "intensief heftruckverkeer, tussenvloeren en machineafscherming"],
  ],
  "dock-barrier-systems": [
    [P("modular-steel-barriers"), "counterbalanced dock safety gates", "gewichtsausgeglichenen Sicherheitsschranken", "barrières relevables équilibrées", "gebalanceerde dockpoorten"],
    [P("steel-safety-bollards"), "60 Shore A laminated rubber dock bumpers", "60-Shore-A-Gummipuffern", "butoirs caoutchouc lamellés 60 Shore A", "60 Shore A gelamineerde rubberen dockbumpers"],
  ],
  "hdpe-flexible-bollards": [
    [P("amr-memory-polymer-bollard"), "internal shock-compression chamber", "integrierter Dämpfungskammer", "chambre interne d'absorption d'énergie", "interne compressiekamer"],
    [G("/resources"), "ISO 4892 for 15+ years outdoor exposure", "ISO 4892-Referenz", "Stabilisés UV (réf. ISO 4892)", "ISO 4892 ref."],
  ],
  "steel-safety-bollards": [
    [P("modular-steel-barriers"), "114 mm and 168 mm OD Schedule 40/80 structural steel pipe bollards", "Stahlrohrpoller mit 114 mm oder 168 mm Außendurchmesser", "Potelets tubulaires en acier Ø 114 ou 168 mm", "Zware stalen buispalen met Ø 114 of 168 mm buitendiameter"],
    [G("/about"), "Hot-dip galvanized with safety-yellow powder coating", "Feuerverzinkt und pulverbeschichtet in RAL 1021", "Galvanisés à chaud avec finition jaune sécurité RAL 1021", "Thermisch verzinkt met veiligheidsgele RAL 1021 poedercoating"],
  ],
};

/* ----------------------------------------------------------------- ABOUT */

const ABOUT_SUBTITLE: Raw[] = [
  [P("steel-rack-column-guards"), "Q345 structural steel rack guards", "Q345-Stahl-Regalanfahrschutz", "sabots acier Q345", "Q345 stalen stellingbeschermers"],
  [P("modular-steel-barriers"), "modular crash barriers", "modulare Schutzgeländer", "garde-corps modulaires", "modulaire vangrails"],
  [P("hdpe-flexible-bollards"), "PE100 flexible bollards", "flexible PE100-Poller", "potelets PE100 flexibles", "flexibele PE100 aanrijdpalen"],
  [P("amr-corridor-flexible-barrier"), "memory-polymer AMR/AGV corridor protection", "Memory-Polymer-Barrieren für AMR-/FTF-Korridore", "barrières polymère à mémoire pour couloirs AMR/AGV", "memory-polymeer AMR/AGV-barrières"],
];

const ABOUT_ENGINEERING: Raw[] = [
  [P("steel-rack-column-guards"), "structural steel fabrication and hot-dip galvanizing", "CNC-Stahlbearbeitung und Feuerverzinkung", "découpe laser et galvanisation à chaud", "CNC-staalbewerking en thermisch verzinken"],
  [P("hdpe-rack-end-guards"), "virgin MDPE/PE100 polymer extrusion and molding", "Extrusion und Formgebung von reinem PE100-/MDPE-Polymer", "extrusion de polymères vierges PE100/MDPE", "extrusie en vormgeving van virgin PE100/MDPE-polymeer"],
];

/* ------------------------------------------------------------- RESOURCES */

const RESOURCES_SUBTITLE: Raw[] = [
  [P("amr-corridor-flexible-barrier"), "specifying AMR/AGV memory-polymer barriers", "AMR-/FTF-Memory-Polymer-Barrieren", "barrières polymère AMR/AGV", "AMR/AGV memory-polymeer barrières"],
  [P("modular-steel-barriers"), "BSI PAS 13 impact ratings", "BSI PAS 13 Aufprallenergie in Joule", "l'énergie d'impact BSI PAS 13", "BSI PAS 13 impactenergie in Joule"],
  [P("steel-rack-column-guards"), "OSHA 1910.176 pallet rack guarding", "Regalanfahrschutz", "protection des rayonnages", "stellingbescherming"],
  [P("hdpe-rack-end-guards"), "cold-chain polymer selection", "Tiefkühl-Werkstoffen", "polymères grand froid", "vrieshuis-materialen"],
];

const RESOURCES_GUIDES: { summary: Raw[]; note: Raw[] }[] = [
  // G1 — AMR/AGV Corridor Segregation & LiDAR Clearance Design
  {
    summary: [
      [P("amr-corridor-flexible-barrier"), "low-chassis impact profiles", "niedrige Anprallzonen", "hauteurs d'impact basses", "Autonome robots rijden laag bij de vloer"],
      [P("modular-steel-barriers"), "traditional rigid steel rails", "Präzisionsböden", "l'acier rigide", "star staal"],
    ],
    note: [
      [P("amr-corridor-flexible-barrier"), "flexible workplace barriers", "flexibler Schutzsysteme", "barrières flexibles", "flexibele barrières"],
    ],
  },
  // G2 — Understanding BSI PAS 13:2017 Impact Energy Ratings (Joules)
  {
    summary: [
      [P("modular-steel-barriers"), "kinetic impact energy in Joules", "kinetische Energie", "l'énergie cinétique réelle", "kinetische impactenergie"],
      [P("steel-rack-column-guards"), "steel thickness alone", "Stahlblechdicke", "épaisseur d'acier", "staaldikte"],
    ],
    note: [],
  },
  // G3 — OSHA 1910.176 & ANSI MH16.1 Pallet Rack Protection Checklist
  {
    summary: [
      [P("steel-rack-column-guards"), "isolating column guards from rack baseplates", "Regalanfahrschutz", "découplage entre sabot et pied d'échelle", "staandervoet"],
      [P("warehouse-rack-upright-guard"), "routine damage inspections", "Regalprüfungen", "inspections périodiques documentées", "volledige palletstelling"],
    ],
    note: [
      [P("steel-rack-column-guards"), "OSHA guidance and your rack OEM", "betrieblichen Regalprüfvorgaben", "recommandations de votre fabricant de racks", "stellinginspecteur"],
    ],
  },
  // G4 — Cold-Chain (-40°C) Polymer vs. Hot-Dip Galvanized Steel
  {
    summary: [
      [P("hdpe-rack-end-guards"), "cheap PVC and painted carbon steel", "einfache Kunststoffe und ungeschützte Lackierungen", "plastiques standards", "vriescellen"],
      [P("hdpe-flexible-bollards"), "wet washdown food facilities", "Nassreinigungsbereichen", "zones agroalimentaires lavées", "vochtige food-ruimtes"],
    ],
    note: [
      [P("hdpe-flexible-bollards"), "cold-room material datasheets and stainless baseplate options", "Materialdatenblätter und Edelstahl-Fußplattenoptionen", "fiches matière grand froid et options platines inox", "materiaalbladen en RVS-voetplaatopties"],
    ],
  },
];

/* --------------------------------------------------------------- CONTACT */

const CONTACT_SUBTITLE: Raw[] = [
  [P("amr-corridor-flexible-barrier"), "aisle lengths", "Laufmeter", "longueurs d'allées", "rijpadlengtes"],
  [P("steel-rack-column-guards"), "rack upright dimensions", "Regalstützen-Anzahl", "profils de rayonnage", "stellingstaanders"],
  [P("amr-pedestrian-segregation-rail"), "AMR corridor layout", "AMR-Layout", "plans AMR", "AMR-plattegrond"],
];

const CONTACT_ORIGIN: Raw[] = [
  [P("steel-rack-column-guards"), "Q345 structural steel rack guards", "Q345-Stahl-Regalanfahrschutz", "sabots acier Q345", "Q345 stalen stellingbeschermers"],
  [P("hdpe-flexible-bollards"), "PE100 safety bollards", "PE100-Poller", "potelets PE100", "PE100 aanrijdpalen"],
];

/* -------------------------------------------------------- PRODUCT PAGES */

const PRODUCT_PAGES: Record<string, { tagline: Raw[]; description: Raw[]; mountingNotes: Raw[] }> = {
  "amr-corridor-flexible-barrier": {
    tagline: [
      [P("amr-pedestrian-segregation-rail"), "Low-Deflection Flexible Polymer Barriers", "Flexibler Polymer-Rammschutz für FTF- und AMR-Roboterfahrwege", "Garde-corps flexible polymère", "Flexibele polymeer vangrail speciaal voor autonome AMR- en AGV-robotroutes"],
    ],
    description: [
      [G("/resources"), "BSI PAS 13 test methodology", "BSI PAS 13-Prüfmethodik", "méthodologie de référence BSI PAS 13", "BSI PAS 13-referentiemethodiek"],
      [P("amr-memory-polymer-bollard"), "M16 floor anchors", "M16-Bodenanker", "ancrages M16", "M16-vloerankers"],
    ],
    mountingNotes: [
      [G("/resources"), "150 mm reinforced concrete slab (C25/30 or equivalent)", "Empfohlene Bodenplatte mind. 150 mm Beton C25/30", "Dalle béton armé recommandée ≥ 150 mm (C25/30)", "Minimaal 150 mm gewapende betonvloer (C25/30)"],
    ],
  },
  "amr-pedestrian-segregation-rail": {
    tagline: [
      [P("amr-corridor-flexible-barrier"), "Hybrid Low-Chassis Robot Guard", "Kombinierter Tiefaufprallschutz und Fußgänger-Leitgeländer", "Protection basse anti-châssis et garde-corps piéton 1 100 mm", "Combinatie van lage robot-aanrijdbalk en 1.100 mm voetgangersleuning"],
    ],
    description: [
      [G("/resources"), "12.8–16.4 kJ PAS 13 reference", "12,8–16,4 kJ nach BSI PAS 13-Referenz", "12,8 à 16,4 kJ, référence PAS 13", "12,8–16,4 kJ PAS 13-referentie"],
      [P("amr-corridor-flexible-barrier"), "heavy-payload AGVs", "gemischtem AMR-/FTF- und Personenverkehr", "entrepôts associant opérateurs et flottes AMR/AGV", "magazijnen waar medewerkers en AMR/AGV-robots samenwerken"],
    ],
    mountingNotes: [
      [P("amr-corridor-flexible-barrier"), "numbered bay connectors and corner posts", "vorkonfektioniert nach Ihrem CAD-Layout", "Livraison pré-découpée selon votre plan CAO", "voorgemonteerd volgens jouw CAD-tekening"],
    ],
  },
  "amr-memory-polymer-bollard": {
    tagline: [
      [P("amr-corridor-flexible-barrier"), "Elastic Polymer Protection Posts", "Elastische Poller für AMR-Ladebuchten", "Potelets élastiques haute absorption", "Elastische aanrijdpalen voor AMR-laadpunten"],
    ],
    description: [
      [G("/resources"), "9.2–11.8 kJ impact absorption", "9,2–11,8 kJ Energieaufnahme", "absorber 9,2 à 11,8 kJ", "9,2–11,8 kJ impactabsorptie"],
      [P("amr-corridor-flexible-barrier"), "AMR/AGV charging stations", "AMR-/FTF-Ladestationen", "bornes de recharge AMR/AGV", "AMR/AGV-laadstations"],
    ],
    mountingNotes: [
      [P("amr-corridor-flexible-barrier"), "Install 150 mm clear of charging contacts", "Mit mindestens 150 mm Sicherheitsabstand zu Ladekontakten", "Prévoir 150 mm de dégagement libre", "Plaats minimaal 150 mm vrij van laadcontacten"],
    ],
  },
  "steel-rack-column-guards": {
    tagline: [
      [P("steel-rack-corner-guard"), "Forklift Impact Protection for Pallet Rack Uprights", "Robuster U-Profil-Anfahrschutz für Palettenregalstützen", "Protection acier Q345 boulonnée pour montants de racks à palettes", "Robuuste stalen stijlbescherming tegen heftruckaanrijdingen"],
    ],
    description: [
      [P("steel-rack-corner-guard"), "Bolt-on floor anchoring", "bodenverankerte Montage ohne Demontage bestehender Regale", "Protège efficacement les échelles de rayonnage", "Voorkomt kostbare schade aan stellingstaanders"],
      [P("modular-steel-barriers"), "15,000 lbs @ 5 mph", "schweren Staplerkollisionen", "chocs de chariots élévateurs", "zonder bestaande palletstellingen te demonteren"],
    ],
    mountingNotes: [
      [G("/resources"), "Anchor directly into the floor slab independent of the rack footplate", "Unabhängig von der Regalfußplatte direkt im Betonboden verankern", "Ancrer directement dans la dalle béton indépendamment du pied d'échelle", "Veranker los van de stellingvoet direct in de betonvloer"],
    ],
  },
  "hdpe-rack-end-guards": {
    tagline: [
      [P("warehouse-rack-upright-guard"), "Virgin PE100 Polymer Column & Rack-Leg Protectors", "Elastischer Kunststoff-Stützenschutz", "Coque polymère PE100 à mémoire de forme", "Flexibele PE100 kunststof stijlbeschermer"],
    ],
    description: [
      [P("warehouse-rack-upright-guard"), "double-wall energy-absorbing internal buffer", "doppelwandiger Pufferkammer", "chambre d'absorption à double paroi", "dubbele schokabsorberende bufferkamer"],
      [G("/resources"), "-40°C cold-chain freezers", "Tiefkühllager", "entrepôt frigorifique", "vriestemperaturen tot -40 °C"],
    ],
    mountingNotes: [
      [P("warehouse-rack-upright-guard"), "heavy-duty hook-and-loop or ratchet tension straps", "Werkzeuglose Direktmontage an der Regalstütze", "Se fixe directement autour du montant par sangles", "Klikt direct om de stellingstaander met zware spanbanden"],
    ],
  },
  "steel-rack-corner-guard": {
    tagline: [
      [P("steel-rack-column-guards"), "Continuous Q345 Steel Tubular Protection", "Durchgehender Q345-Rohrschutz", "Protection tubulaire continue en acier Q345", "Doorlopende Q345 stalen buisbescherming"],
    ],
    description: [
      [P("steel-rack-column-guards"), "double-deep or single rack end frames", "Einzel- und Doppelregalzeilen", "têtes de racks simples ou dos-à-dos", "enkele of dubbele stellingkoppen"],
      [P("modular-steel-barriers"), "89 mm OD x 4.5 mm structural steel tube", "89 mm x 4,5 mm Stahlrohr", "tube acier 89 x 4,5 mm", "Ø 89 x 4,5 mm buis"],
    ],
    mountingNotes: [
      [G("/resources"), "Position 100 mm clear of rack end frames", "Mit 100 mm Abstand vor dem Regalrahmen verankern", "Installer à 100 mm devant l'échelle de rayonnage", "Plaats 100 mm vrij voor de stellingkop"],
    ],
  },
  "warehouse-rack-upright-guard": {
    tagline: [
      [P("hdpe-rack-end-guards"), "High-Visibility 3-Sided Polymer Clip-On Column Sleeve", "Dreiseitiger Polymer-Stützenschutz", "Protection polymère 3 faces", "Driezijdige polymeer kolomhuls"],
    ],
    description: [
      [P("hdpe-rack-end-guards"), "internal honeycomb impact ribs", "internen Wabenrippen", "nervures alvéolaires internes", "interne schokribben"],
      [P("hdpe-rack-end-guards"), "rapid strap-fastening", "Gurtbefestigung", "Manchon enveloppant en PEHD haute résistance", "dubbele spanbanden"],
    ],
    mountingNotes: [
      [G("/resources"), "Inspect strap tension during semi-annual rack audits", "Gurtspannung im Rahmen der halbjährlichen Regalinspektion prüfen", "Contrôler la tension des sangles", "Controleer de bandspanning tijdens periodieke stellingkeuringen"],
    ],
  },
  "modular-steel-barriers": {
    tagline: [
      [P("steel-rack-column-guards"), "Heavy-Duty 20,000 J Corrugated & SHS Steel Crash Guardrails", "Schwerlast-Schutzplanken aus 100x100x5 mm Stahl", "Glissières de sécurité haute résistance", "Zware 100x100x5 mm stalen vangrails"],
    ],
    description: [
      [G("/resources"), "BSI PAS 13:2017 reference loads up to 20,000 Joules", "bis 20.000 Joule Aufprallenergie (BSI PAS 13-Referenz)", "référence d'impact jusqu'à 20 000 Joules (PAS 13)", "impactreferentie tot 20.000 Joule (BSI PAS 13)"],
      [P("steel-safety-bollards"), "isolate forklift travel lanes, mezzanines, and critical plant equipment", "Staplerfahrwege, Bühnenkanten und kritische Anlagentechnik", "voies de chariots, mezzanines et équipements critiques", "intensief heftruckverkeer, tussenvloeren en machineafscherming"],
    ],
    mountingNotes: [
      [P("steel-rack-column-guards"), "Bolt-together modular rails allow single damaged beams to be unbolted", "geschraubter Flanschverbindungen", "L'assemblage boulonné", "Door de boutverbindingen"],
    ],
  },
  "dock-barrier-systems": {
    tagline: [
      [P("modular-steel-barriers"), "Dock-Edge Fall Prevention Gates, Laminated Rubber Bumpers", "Absturzsicherung für offene Ladetore", "Protection antichute pour quais ouverts", "Valbeveiliging voor open laaddeuren"],
    ],
    description: [
      [P("modular-steel-barriers"), "counterbalanced dock safety gates", "gewichtsausgeglichenen Sicherheitsschranken", "barrières relevables équilibrées", "gebalanceerde dockpoorten"],
      [P("steel-safety-bollards"), "60 Shore A laminated rubber dock bumpers", "60-Shore-A-Gummipuffern", "butoirs caoutchouc lamellés 60 Shore A", "60 Shore A gelamineerde rubberen dockbumpers"],
    ],
    mountingNotes: [
      [G("/about"), "dock bumpers directly onto dock pit angle frames", "Schrankenpfosten außerhalb der Torlaufschienen setzen", "Implanter les poteaux en dehors du débattement des coulisses de porte", "Monteer de staanders vrij van de deurgeleiders"],
    ],
  },
  "hdpe-flexible-bollards": {
    tagline: [
      [P("amr-memory-polymer-bollard"), "Energy-Absorbing PE100 Warehouse Bollards", "Energieabsorbierende Rammschutzpoller", "Potelets amortisseurs PE100", "Energie-absorberende PE100 aanrijdpalen"],
    ],
    description: [
      [P("amr-memory-polymer-bollard"), "internal shock-compression chamber", "integrierter Dämpfungskammer", "chambre interne d'absorption d'énergie", "interne compressiekamer"],
      [G("/resources"), "ISO 4892 for 15+ years outdoor exposure", "ISO 4892-Referenz", "Stabilisés UV (réf. ISO 4892)", "ISO 4892 ref."],
    ],
    mountingNotes: [
      [P("steel-safety-bollards"), "galvanized or 304 stainless steel baseplates", "feuerverzinkter oder Edelstahl-304-Fußplatte", "platine galvanisée ou inox 304", "thermisch verzinkte of RVS 304 voetplaat"],
    ],
  },
  "steel-safety-bollards": {
    tagline: [
      [P("modular-steel-barriers"), "Fixed Schedule 40/80 Structural Steel Bollards", "Starre Schwerlast-Stahlpoller", "Poteaux acier forte épaisseur", "Vaste dikwandige stalen aanrijdpalen"],
    ],
    description: [
      [P("modular-steel-barriers"), "114 mm and 168 mm OD Schedule 40/80 structural steel pipe bollards", "Stahlrohrpoller mit 114 mm oder 168 mm Außendurchmesser", "Potelets tubulaires en acier Ø 114 ou 168 mm", "Zware stalen buispalen met Ø 114 of 168 mm buitendiameter"],
      [P("dock-barrier-systems"), "protecting building columns, fire risers, electrical switchgear, and dock leveler pits", "optional vor Ort mit Beton verfüllbar", "remplissage béton possible sur site", "optioneel vol te storten met beton"],
    ],
    mountingNotes: [
      [G("/about"), "core-drilled in-ground embedment (400–500 mm) filled with concrete", "400–500 mm tiefe Einbetonierung", "scellement de 400 à 500 mm", "400–500 mm ingieten met betonvulling"],
    ],
  },
};

function resolveTarget(t: LinkTarget, locale: Locale): string {
  return localizedPath(locale, t.kind === "product" ? `/products/${t.slug}` : t.path);
}

function map(links: Raw[], locale: Locale): ParagraphLinks {
  const col = LOCALE_COL[locale];
  const out: ParagraphLinks = [];
  for (const link of links) {
    const phrase = link[col];
    if (!phrase) continue;
    out.push({ phrase, href: resolveTarget(link[0], locale) });
  }
  return out;
}

export function getLinkSpecs(locale: Locale): InternalLinkSpecs {
  return {
    home: {
      heroDesc: map(HOME_HERO, locale),
      blueOceanDesc: map(HOME_BLUE_OCEAN, locale),
      linesDesc: map(HOME_LINES, locale),
    },
    productsPage: {
      subtitle: map(PRODUCTS_SUBTITLE, locale),
      cardDescription: Object.fromEntries(
        Object.entries(PRODUCT_CARDS).map(([slug, links]) => [slug, map(links, locale)])
      ) as Record<string, ParagraphLinks>,
    },
    about: {
      subtitle: map(ABOUT_SUBTITLE, locale),
      engineeringDesc: map(ABOUT_ENGINEERING, locale),
    },
    resources: {
      subtitle: map(RESOURCES_SUBTITLE, locale),
      guides: RESOURCES_GUIDES.map((g) => ({
        summary: map(g.summary, locale),
        note: map(g.note, locale),
      })),
    },
    contact: { subtitle: map(CONTACT_SUBTITLE, locale), originLine: map(CONTACT_ORIGIN, locale) },
    productPages: Object.fromEntries(
      Object.entries(PRODUCT_PAGES).map(([slug, p]) => [
        slug,
        {
          tagline: map(p.tagline, locale),
          description: map(p.description, locale),
          mountingNotes: map(p.mountingNotes, locale),
        },
      ])
    ) as Record<string, ProductPageLinks>,
  };
}
