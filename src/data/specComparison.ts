import type { Locale } from "@/lib/i18n";

export interface SpecLine {
  name: string;
  slug: string;
  short: string;
}

export interface SpecRow {
  label: string;
  values: [string, string, string, string];
}

export interface PriceBand {
  area: string;
  low: number;
  high: number;
  unit: string;
  source: string;
}

export interface SpecComparisonData {
  lines: SpecLine[];
  rows: SpecRow[];
  priceBands: PriceBand[];
  pricingModel: { label: string; value: string }[];
  complianceFaqs: { question: string; answer: string }[];
}

export const SPEC_COMPARISON_BY_LOCALE: Record<Locale, SpecComparisonData> = {
  en: {
    lines: [
      {
        name: "AMR/AGV Polymer",
        slug: "amr-agv-corridor",
        short: "Memory-polymer guardrails & elastic charging-bay bollards",
      },
      {
        name: "Rack Protector",
        slug: "rack-protector",
        short: "Column, end-of-aisle & wrap-around rack upright guards",
      },
      {
        name: "Warehouse Barrier",
        slug: "warehouse-barrier",
        short: "Modular structural steel barriers & loading dock systems",
      },
      {
        name: "Safety Bollard",
        slug: "safety-bollard",
        short: "Flexible PE100 HDPE & fixed Schedule 40/80 steel bollards",
      },
    ],
    rows: [
      {
        label: "Core material",
        values: [
          "Virgin MDPE/HDPE memory-elastomer composite",
          "Q235/Q345 structural steel; virgin PE100 HDPE sleeves",
          "100 x 100 x 5 mm steel SHS tube + 60 Shore A rubber",
          "PE100 HDPE flexible or Sch 40/80 steel pipe",
        ],
      },
      {
        label: "Impact rating ref.",
        values: [
          "9.2–16.4 kJ (BSI PAS 13:2017 reference)",
          "15,000 lbs @ 5 mph (steel column guard ref.)",
          "Up to 20,000 Joules (BSI PAS 13:2017 reference)",
          "9.2–11.8 kJ polymer / rigid concrete-fill steel",
        ],
      },
      {
        label: "Floor anchor load",
        values: [
          "Up to 80% shear-load reduction (protects QR/SLAM slabs)",
          "Floor-bolted 4x M16 independent of rack footplate",
          "250 x 250 x 12 mm baseplate, 4x M16 heavy anchors",
          "Surface plate (4x M16/M20) or 400 mm embedment",
        ],
      },
      {
        label: "Height range",
        values: [
          "180 / 350 / 520 mm robot rail; 1,100 mm pedestrian",
          "300 – 1,200 mm steel; 400 – 600 mm polymer",
          "500 – 1,500 mm (1, 2 or 3 rails); 2.4–3.0 m dock gates",
          "900 / 1,100 / 1,300 mm above finished floor",
        ],
      },
      {
        label: "Cold-chain rating",
        values: [
          "-30°C to +60°C (bollards rated to -40°C)",
          "PE100 sleeves rated -40°C to +80°C; HDG steel option",
          "Hot-dip galvanized steel for cold dock aprons",
          "HDPE bollards rated -40°C to +80°C",
        ],
      },
      {
        label: "LiDAR / corrosion",
        values: [
          "Matte RAL 1021 through-color, non-conductive, zero rust",
          "HDG ASTM A123 or powder coat; zero-rust PE100 options",
          "HDG ASTM A123 + optional RAL 1021 powder coat",
          "ISO 4892 UV polymer or HDG + RAL 1021 steel",
        ],
      },
      {
        label: "Best suited to",
        values: [
          "AMR/AGV robot aisles, mixed pedestrian zones, charging docks",
          "Pallet rack uprights, aisle corners, VNA storage lanes",
          "Heavy forklift lanes, mezzanines, loading bay drop-offs",
          "Structural columns, overhead doors, switchgear & yards",
        ],
      },
    ],
    priceBands: [
      {
        area: "Steel rack column / end guards",
        low: 25,
        high: 105,
        unit: "USD per unit, distributor list",
        source: "Observed North American industrial distributor benchmarks",
      },
      {
        area: "Flexible polymer AMR barrier",
        low: 145,
        high: 320,
        unit: "USD per linear meter, market ref.",
        source: "Observed EU/US polymer safety barrier market benchmarks",
      },
      {
        area: "Safety bollards (HDPE / steel)",
        low: 68,
        high: 240,
        unit: "USD per post, distributor list",
        source: "Observed industrial warehouse catalog benchmarks",
      },
    ],
    pricingModel: [
      { label: "AEGIS pricing basis", value: "Factory-direct quotation tiered by spec & project volume" },
      { label: "Primary quote drivers", value: "Energy rating (kJ), steel wall/polymer OD, anchor kit, finish" },
      { label: "CAD layout review", value: "Complimentary bill-of-materials check within 24–48 hours" },
      { label: "Standard production lead", value: "15–25 days standard; FCL/LCL FOB, CIF or DDP shipping" },
    ],
    complianceFaqs: [
      {
        question: "How does BSI PAS 13:2017 relate to AMR/AGV polymer barriers?",
        answer:
          "BSI PAS 13:2017 defines standardized impact energy testing in Joules and deflection-zone clearance rules for workplace safety barriers. Specifying AMR/AGV barriers in kJ (rather than steel thickness alone) lets engineers match barrier absorption to actual robot mass, speed, and aisle width.",
      },
      {
        question: "What are the OSHA 1910.176 considerations for pallet rack guards?",
        answer:
          "OSHA 1910.176 requires stored materials and racks to remain stable and protected from physical damage. Facilities typically pair documented rack inspections with floor-anchored steel or polymer column guards at exposed aisle ends and high-traffic intersections.",
      },
    ],
  },
  de: {
    lines: [
      {
        name: "AMR/AGV Polymer",
        slug: "amr-agv-corridor",
        short: "Memory-Polymer-Geländer & elastische Ladestations-Poller",
      },
      {
        name: "Regalanfahrschutz",
        slug: "rack-protector",
        short: "Stahl- & PE100-Stützenschutz sowie Regalendenschutz",
      },
      {
        name: "Schutzgeländer",
        slug: "warehouse-barrier",
        short: "Modulare Stahlbarrieren & Verladerampen-Systeme",
      },
      {
        name: "Rammschutzpoller",
        slug: "safety-bollard",
        short: "Flexible PE100-HDPE- & starre Schedule-40/80-Stahlpoller",
      },
    ],
    rows: [
      {
        label: "Kernwerkstoff",
        values: [
          "Reines MDPE/HDPE Memory-Elastomer-Verbundsystem",
          "Q235/Q345 Baustahl; PE100-HDPE-Schutzmanschetten",
          "100 x 100 x 5 mm Stahlprofil + 60 Shore A Gummi",
          "Flexibles PE100-HDPE oder Sch 40/80 Stahlrohr",
        ],
      },
      {
        label: "Aufprall-Referenz",
        values: [
          "9,2–16,4 kJ (BSI PAS 13:2017 Referenz)",
          "15.000 lbs bei 5 mph (Stahl-Stützenschutz Ref.)",
          "Bis 20.000 Joule (BSI PAS 13:2017 Referenz)",
          "9,2–11,8 kJ Polymer / starre Beton-Stahlpoller",
        ],
      },
      {
        label: "Bodenanker-Last",
        values: [
          "Bis zu 80 % geringere Scherlast (schützt QR-/SLAM-Böden)",
          "4x M16 bodenverankert, getrennt vom Regalfuß",
          "250 x 250 x 12 mm Fußplatte mit 4x M16 Ankern",
          "Aufdübelplatte (4x M16/M20) oder 400 mm Einbetonierung",
        ],
      },
      {
        label: "Bauhöhen",
        values: [
          "180 / 350 / 520 mm Roboterholm; 1.100 mm Fußgänger",
          "300 – 1.200 mm Stahl; 400 – 600 mm Polymer",
          "500 – 1.500 mm (1–3 Holme); 2,4–3,0 m Rampentore",
          "900 / 1.100 / 1.300 mm über Hallenboden",
        ],
      },
      {
        label: "Tiefkühl-Eignung",
        values: [
          "-30 °C bis +60 °C (Poller bis -40 °C)",
          "PE100-Varianten -40 °C bis +80 °C; HDG-Stahl",
          "Feuerverzinkter Stahl für kalte Rampenzonen",
          "HDPE-Poller -40 °C bis +80 °C",
        ],
      },
      {
        label: "LiDAR / Korrosion",
        values: [
          "Matt RAL 1021 durchgefärbt, nichtleitend, rostfrei",
          "Feuerverzinkt ASTM A123 oder RAL 1021; rostfreies PE100",
          "Feuerverzinkt ASTM A123 + RAL 1021 Pulverbeschichtung",
          "ISO 4892 UV-Polymer oder HDG + RAL 1021 Stahl",
        ],
      },
      {
        label: "Ideal geeignet für",
        values: [
          "AMR-/FTF-Gassen, Fußgängertrennung, Roboter-Ladestationen",
          "Palettenregalstützen, Gangecken, VNA-Schmalgänge",
          "Schwerlast-Staplerwege, Lagerbühnen, Verladerampen",
          "Hallenstützen, Sektionaltore, Schaltschränke, Außenhöfe",
        ],
      },
    ],
    priceBands: [
      {
        area: "Stahl-Regalanfahrschutz",
        low: 25,
        high: 105,
        unit: "USD je Stück, Händler-Marktreferenz",
        source: "Beobachtete Großhandels-Richtwerte im Industriebereich",
      },
      {
        area: "Flexible Polymer-AMR-Barriere",
        low: 145,
        high: 320,
        unit: "USD je Laufmeter, Marktreferenz",
        source: "Beobachtete EU-/US-Richtwerte für Polymer-Rammschutz",
      },
      {
        area: "Rammschutzpoller (HDPE / Stahl)",
        low: 68,
        high: 240,
        unit: "USD je Poller, Händler-Marktreferenz",
        source: "Beobachtete Katalog-Richtwerte im Lagerbedarf",
      },
    ],
    pricingModel: [
      { label: "AEGIS Preismodell", value: "Direktangebot ab Werk nach Spezifikation & Projektmenge" },
      { label: "Kostentreiber", value: "Energieklasse (kJ), Wandstärke/Ø, Ankersatz, Oberfläche" },
      { label: "CAD-Layoutprüfung", value: "Kostenfreie Stücklisten- und Abstands-Prüfung in 24–48 Std." },
      { label: "Standard-Lieferzeit", value: "15–25 Tage Produktion; FOB, CIF oder DDP EU/US" },
    ],
    complianceFaqs: [
      {
        question: "Welche Rolle spielt BSI PAS 13:2017 für AMR-/FTF-Polymerbarrieren?",
        answer:
          "BSI PAS 13:2017 beschreibt standardisierte Aufprallprüfungen in Joule sowie erforderliche Durchbiegungsabstände. Dadurch lassen sich AMR-/FTF-Barrieren exakt auf Fahrzeuggewicht, Geschwindigkeit und Gangbreite auslegen statt nur nach Blechstärke zu wählen.",
      },
      {
        question: "Worauf sollten Sie beim Regalanfahrschutz im laufenden Lagerbetrieb achten?",
        answer:
          "Verankern Sie Stahl-Anfahrschutz getrennt von der Regalfußplatte direkt im Betonboden, damit Stöße die Regalstütze nicht verformen. Für geleaste Hallen oder Tiefkühllager bieten sich bohrfreie PE100-Schutzmanschetten an.",
      },
    ],
  },
  fr: {
    lines: [
      {
        name: "Polymère AMR/AGV",
        slug: "amr-agv-corridor",
        short: "Barrières à mémoire de forme & potelets bornes de charge",
      },
      {
        name: "Protection Rack",
        slug: "rack-protector",
        short: "Sabots acier, extrémités d'allée et manchons PE100",
      },
      {
        name: "Barrière Entrepôt",
        slug: "warehouse-barrier",
        short: "Garde-corps modulaires acier & équipements de quai",
      },
      {
        name: "Potelet Sécurité",
        slug: "safety-bollard",
        short: "Potelets flexibles PE100 & tubes acier Sch 40/80",
      },
    ],
    rows: [
      {
        label: "Matériau principal",
        values: [
          "Composite élastomère à mémoire MDPE/HDPE vierge",
          "Acier Q235/Q345 ; coques PEHD PE100 vierge",
          "Tube acier 100 x 100 x 5 mm + caoutchouc 60 Shore A",
          "PEHD PE100 flexible ou tube acier Sch 40/80",
        ],
      },
      {
        label: "Réf. énergie impact",
        values: [
          "9,2 à 16,4 kJ (référence BSI PAS 13:2017)",
          "15 000 lbs à 5 mph (réf. sabot acier)",
          "Jusqu'à 20 000 Joules (référence BSI PAS 13:2017)",
          "9,2–11,8 kJ polymère / acier rigide rempli béton",
        ],
      },
      {
        label: "Effort sur ancrages",
        values: [
          "Réduction jusqu'à 80 % (préserve dalles QR/SLAM)",
          "4 ancrages M16 indépendants du pied de rack",
          "Platine 250 x 250 x 12 mm, 4 chevilles M16",
          "Platine boulonnée (4x M16/M20) ou scellement 400 mm",
        ],
      },
      {
        label: "Plage de hauteurs",
        values: [
          "180 / 350 / 520 mm robot ; 1 100 mm piéton",
          "300 – 1 200 mm acier ; 400 – 600 mm polymère",
          "500 – 1 500 mm (1 à 3 lisses) ; barrières quai 2,4–3,0 m",
          "900 / 1 100 / 1 300 mm hors sol",
        ],
      },
      {
        label: "Tenue grand froid",
        values: [
          "-30 °C à +60 °C (potelets jusqu'à -40 °C)",
          "PE100 certifié -40 °C à +80 °C ; option acier HDG",
          "Acier galvanisé à chaud pour quais réfrigérés",
          "Potelets PEHD -40 °C à +80 °C",
        ],
      },
      {
        label: "LiDAR / corrosion",
        values: [
          "RAL 1021 mat teinté masse, non conducteur, sans rouille",
          "Galvanisé ASTM A123 ou RAL 1021 ; PE100 inoxydable",
          "Galvanisé ASTM A123 + thermolaquage RAL 1021",
          "Polymère UV ISO 4892 ou acier HDG + RAL 1021",
        ],
      },
      {
        label: "Usage recommandé",
        values: [
          "Couloirs AMR/AGV, zones mixtes piétons, bornes de charge",
          "Montants de racks, têtes d'allée, allées étroites VNA",
          "Voies chariots lourds, mezzanines, bords de quais",
          "Poteaux de bâtiment, portes rapides, armoires électriques",
        ],
      },
    ],
    priceBands: [
      {
        area: "Sabots acier / protections rack",
        low: 25,
        high: 105,
        unit: "USD par unité, tarif distributeur",
        source: "Repères publics observés sur catalogues industriels",
      },
      {
        area: "Barrière polymère couloir AMR",
        low: 145,
        high: 320,
        unit: "USD par mètre linéaire, réf. marché",
        source: "Repères observés sur le marché EU/US des barrières polymère",
      },
      {
        area: "Potelets sécurité (PEHD / acier)",
        low: 68,
        high: 240,
        unit: "USD par potelet, tarif distributeur",
        source: "Repères observés sur catalogues d'équipement d'entrepôt",
      },
    ],
    pricingModel: [
      { label: "Base tarifaire AEGIS", value: "Devis direct usine dégressif selon volume et spécifications" },
      { label: "Critères de chiffrage", value: "Classe d'énergie (kJ), épaisseur/diamètre, ancrages, finition" },
      { label: "Revue de plan CAO", value: "Vérification gratuite de nomenclature sous 24 à 48 heures" },
      { label: "Délai de fabrication", value: "15 à 25 jours standards ; expédition FOB, CIF ou DDP" },
    ],
    complianceFaqs: [
      {
        question: "Pourquoi utiliser la référence BSI PAS 13:2017 pour les couloirs AMR/AGV ?",
        answer:
          "La norme BSI PAS 13:2017 encadre la mesure de l'énergie d'impact en Joules et les zones de déflexion des barrières industrielles. Vous dimensionnez ainsi vos protections en fonction de la masse et de la vitesse réelles des robots.",
      },
      {
        question: "Quelle différence entre sabot acier boulonné et manchon polymère sans perçage ?",
        answer:
          "Le sabot acier Q345 ancré au sol offre une rigidité maximale face aux chariots lourds en tête d'allée. Le manchon PE100 sanglé s'installe en moins d'une minute sans percer la dalle, idéal en chambres froides ou bâtiments loués.",
      },
    ],
  },
  nl: {
    lines: [
      {
        name: "AMR/AGV Polymeer",
        slug: "amr-agv-corridor",
        short: "Memory-polymeer vangrails & elastische laadstation-palen",
      },
      {
        name: "Stellingbescherming",
        slug: "rack-protector",
        short: "Stalen & PE100 stijlbeschermers en kopse beugels",
      },
      {
        name: "Aanrijdhekwerk",
        slug: "warehouse-barrier",
        short: "Modulaire stalen vangrails & laaddock-beveiliging",
      },
      {
        name: "Veiligheidspalen",
        slug: "safety-bollard",
        short: "Flexibele PE100 HDPE & vaste Sch 40/80 stalen palen",
      },
    ],
    rows: [
      {
        label: "Kernmateriaal",
        values: [
          "Virgin MDPE/HDPE memory-elastomeercomposiet",
          "Q235/Q345 constructiestaal; virgin PE100 HDPE-hoezen",
          "100 x 100 x 5 mm stalen koker + 60 Shore A rubber",
          "Flexibel PE100 HDPE of Sch 40/80 stalen buis",
        ],
      },
      {
        label: "Impactreferentie",
        values: [
          "9,2–16,4 kJ (BSI PAS 13:2017 referentie)",
          "15.000 lbs bij 5 mph (stalen stijlbeschermer ref.)",
          "Tot 20.000 Joule (BSI PAS 13:2017 referentie)",
          "9,2–11,8 kJ polymeer / starre betongevulde staalpaal",
        ],
      },
      {
        label: "Vloerankerbelasting",
        values: [
          "Tot 80 % lagere afschuifkracht (spaart QR-/SLAM-vloeren)",
          "4x M16 vloerankers los van de stellingvoet",
          "250 x 250 x 12 mm voetplaat, 4x M16 zware ankers",
          "Voetplaat (4x M16/M20) of 400 mm instortdiepte",
        ],
      },
      {
        label: "Hoogtebereik",
        values: [
          "180 / 350 / 520 mm robotbalk; 1.100 mm voetganger",
          "300 – 1.200 mm staal; 400 – 600 mm polymeer",
          "500 – 1.500 mm (1–3 liggers); 2,4–3,0 m dockpoorten",
          "900 / 1.100 / 1.300 mm boven vloerniveau",
        ],
      },
      {
        label: "Vriesbestendigheid",
        values: [
          "-30 °C tot +60 °C (palen tot -40 °C)",
          "PE100 hoezen -40 °C tot +80 °C; HDG staaloptie",
          "Thermisch verzinkt staal voor gekoelde laaddocks",
          "HDPE palen -40 °C tot +80 °C",
        ],
      },
      {
        label: "LiDAR / corrosie",
        values: [
          "Mat RAL 1021 doorgekleurd, niet-geleidend, roestvrij",
          "Thermisch verzinkt ASTM A123 of RAL 1021; PE100",
          "Thermisch verzinkt ASTM A123 + RAL 1021 coating",
          "ISO 4892 UV-polymeer of HDG + RAL 1021 staal",
        ],
      },
      {
        label: "Meest geschikt voor",
        values: [
          "AMR/AGV-rijpaden, looppadscheiding, robot-laadstations",
          "Palletstellingstaanders, gangpadhoeken, VNA-gangen",
          "Zware heftruckroutes, tussenvloeren, open laaddocks",
          "Bouwkolommen, overheaddeuren, schakelkasten, terreinen",
        ],
      },
    ],
    priceBands: [
      {
        area: "Stalen stelling- / kopbeschermers",
        low: 25,
        high: 105,
        unit: "USD per stuk, distributeur-richtprijs",
        source: "Waargenomen internationale groothandels-benchmarks",
      },
      {
        area: "Flexibele polymeer AMR-barrière",
        low: 145,
        high: 320,
        unit: "USD per strekkende meter, marktref.",
        source: "Waargenomen EU/US marktbenchmarks voor polymeer barrières",
      },
      {
        area: "Veiligheidspalen (HDPE / staal)",
        low: 68,
        high: 240,
        unit: "USD per paal, distributeur-richtprijs",
        source: "Waargenomen magazijninrichting catalogus-benchmarks",
      },
    ],
    pricingModel: [
      { label: "AEGIS prijsmodel", value: "Directe fabrieksofferte op basis van specificatie en volume" },
      { label: "Belangrijkste factoren", value: "Energieklasse (kJ), wanddikte/diameter, ankers, afwerking" },
      { label: "CAD-layout review", value: "Vrijblijvende stuklijst- en afstandsbeoordeling binnen 24–48 uur" },
      { label: "Standaard levertijd", value: "15–25 dagen productie; levering FOB, CIF of DDP EU/US" },
    ],
    complianceFaqs: [
      {
        question: "Hoe helpt BSI PAS 13:2017 bij het kiezen van AMR/AGV-barrières?",
        answer:
          "BSI PAS 13:2017 definieert impacttesten in Joule en vereiste doorbuigingszones. Zo stem je de barrière af op het werkelijke gewicht en de snelheid van je AMR/AGV-vloot en heftrucks in plaats van op gevoel.",
      },
      {
        question: "Wanneer kies je voor vloerverankerde stalen bescherming versus boorvrije PE100-hoezen?",
        answer:
          "Gebruik vloerverankerd Q345 staal op drukbezochte kopkanten en hoeken waar zware heftrucks draaien. Gebruik boorvrije PE100-hoezen in huurmagazijnen, koelhuizen of voor snelle uitrol zonder stilstand.",
      },
    ],
  },
};
