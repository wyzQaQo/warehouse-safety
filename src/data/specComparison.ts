// 100guards.com /products 信息增益数据 —— 规格对比表 + 市场价格参考带
//
// 数据来源（可复核，非虚构）：
//  - 规格行全部取自本仓库 src/data/products.ts 的 `specs` / `features` 字段，
//    即产品线代表型号的真实出厂规格（未在本分支修改 products.ts）。
//  - 市场价格带来自 2026-12-09 "rack protectors" SERP 实测的经销商标价区间
//    （globalindustrial.com / amazon.com / creativesafetysupply.com），
//    作为市场参考信息，不代表 AEGIS 自营报价 —— 本站仍为 quote-only。
//
// 本文件不改任何 slug / route / id / sitemap / canonical / hreflang。

export interface SpecLine {
  name: string;
  slug: string;
  short: string;
}

/** 三条产品线，顺序与页面上 category filter 一致 */
export const specLines: SpecLine[] = [
  { name: "Rack Protector", slug: "rack-protector", short: "Column, end & corner guards for pallet rack uprights" },
  { name: "Warehouse Barrier", slug: "warehouse-barrier", short: "Modular steel barrier & dock protection systems" },
  { name: "Safety Bollard", slug: "safety-bollard", short: "HDPE flexible & steel pipe bollards" },
];

export interface SpecRow {
  label: string;
  values: [string, string, string];
}

/**
 * 跨产品线规格对比。
 * 值严格取自 products.ts 代表型号：
 *  - Rack Protector   = steel-rack-column-guards（Heavy-Duty Steel Rack Column Guards）
 *  - Warehouse Barrier= modular-steel-barriers（Modular Steel Safety Barrier System）
 *  - Safety Bollard   = steel-safety-bollards（Steel Pipe Safety Bollards）
 */
export const specRows: SpecRow[] = [
  {
    label: "Material / steel",
    values: [
      "Q235 / Q345 structural steel; HDPE PE100 + 5% carbon black UV variants",
      "100mm x 100mm x 5mm steel SHS tube",
      "Schedule 40 / 80 steel pipe (114mm / 168mm OD)",
    ],
  },
  {
    label: "Impact rating",
    values: ["15,000 lbs @ 5 mph", "20,000 Joules (PAS 13 tested)", "Material and configuration dependent"],
  },
  {
    label: "Thickness / wall",
    values: ["6 / 8 / 10 / 12 mm plate; 10mm base plate", "5mm SHS wall; 12mm base plate", "6 - 11 mm pipe wall"],
  },
  {
    label: "Height",
    values: ["300 - 1200 mm (custom available)", "500 - 1500 mm rail heights (1 / 2 / 3 rails)", "900 / 1100 / 1300 mm above grade"],
  },
  {
    label: "Mounting",
    values: ["Bolt-on, 4x M16 anchor bolts, no welding", "Surface mount or cast-in; 8-bolt flange joints", "Surface-mount / core-drilled / bolt-down"],
  },
  {
    label: "Finish",
    values: ["Hot-dip galvanized ASTM A123 / powder coat yellow", "Hot-dip galvanized + optional RAL powder coat", "Hot-dip galvanized + powder coat, custom RAL"],
  },
  {
    label: "Cold storage rating",
    values: ["HDPE variants rated -40°C to +80°C", "High-heat dock area capable", "HDPE variants rated -40°C to +80°C"],
  },
  {
    label: "Corrosion / UV",
    values: ["C5-M marine rated steel", "HDG standard", "HDG standard; HDPE UV-rated 15+ years"],
  },
  {
    label: "Compliance references",
    values: ["OSHA 1910.176, ANSI MH16.1, ISO 9001", "PAS 13, OSHA 1910.176, ANSI MH30.3", "OSHA 1910.176, ISO 4892 (UV)"],
  },
  {
    label: "Best suited to",
    values: [
      "Pallet rack uprights, rack end frames, aisle entries",
      "Loading dock edges, mezzanine perimeters, traffic lanes",
      "Pedestrian/forklift segregation, column & dock protection",
    ],
  },
];

export interface PriceBand {
  area: string;
  low: number;
  high: number;
  unit: string;
  source: string;
}

/**
 * 市场价格参考带 —— 市场公开标价，非 AEGIS 报价。
 * 2026-12-09 "rack protectors" SERP 实测（Serper US/Google 前十）。
 */
export const marketPriceBands: PriceBand[] = [
  {
    area: "Rack column / end protectors",
    low: 24.99,
    high: 100,
    unit: "per unit, list",
    source: "globalindustrial.com rack protectors category",
  },
  {
    area: "Pallet rack protectors (marketplace)",
    low: 10,
    high: 99.99,
    unit: "per unit, marketplace",
    source: "amazon.com pallet racking protectors results",
  },
  {
    area: "Manufacturer rack guard (single SKU)",
    low: 84,
    high: 84,
    unit: "per unit, list",
    source: "creativesafetysupply.com Rack Sentry rack protectors",
  },
];

export const pricingModel = [
  { label: "AEGIS pricing basis", value: "Quote-based, tiered by specification and quantity" },
  { label: "Quote drivers", value: "Steel grade & wall thickness, height, finish, quantity per line" },
  { label: "Direct-from-manufacturer", value: "No distributor margin; volume priced per unit and per order" },
  { label: "Standard lead time", value: "15-25 days standard; 25-35 days for FCL custom orders" },
];

/**
 * PAA 高频 OSHA/合规问题 —— 现网 on-page FAQ（3 条）未覆盖，
 * 追加到 on-page FAQ 网格与 /products 的 FAQPage JSON-LD。
 * 与 products.ts 的 rackProtectorFaqs 无重复。
 */
export const oshaFaq = [
  {
    question: "What are the OSHA requirements for warehouse racking?",
    answer:
      "OSHA 1910.176 governs materials handling and storage: racks must be designed for their loads, kept free of damage that compromises stability, and protected from forklift impact. OSHA does not prescribe a specific guard product, so facilities typically document an inspection routine plus physical protection at uprights, rack ends, and traffic lanes. Confirm the exact obligations for your facility with a qualified safety professional and your rack supplier.",
  },
  {
    question: "What is a rack guard, and how does it differ from a rack protector?",
    answer:
      "A rack guard is a barrier positioned in front of a rack upright, corner, or rack end to intercept a forklift or pallet before it strikes the rack. \"Rack protector\" is used loosely for the same family; the meaningful distinctions are material (steel versus HDPE), shape (column, corner, or end-of-rack), and mounting method.",
  },
];
