// ─────────────────────────────────────────────────────────────
// ALL SITE CONTENT LIVES HERE. Edit this file, the pages update.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Aisien Solovev",
  initials: "AS",
  degree: "Economics · Analytics · Strategy",
  tagline: "Structuring complex problems. Backing decisions with data.",
  intro:
    "Where economic theory meets Python engineering and consulting frameworks. A curated archive of business case teardowns, process architecture, and quantitative research.",
  email: "solovevaisien@gmail.com",
  linkedin: "https://www.linkedin.com/in/solovevaisien/",
  github: "https://github.com/aysiens",
  cv: "/CV_Aisien_Solovev.pdf",
  locations: "Brussels / Siena",
};

// ── Journey (home page timeline) ─────────────────────────────
export const journey = [
  {
    year: "01 · Foundations",
    title: "Economic Lens",
    text: "Microeconomics, macroeconomics, and financial accounting—learning how market structure, incentives, and balance sheets drive firm behavior.",
  },
  {
    year: "02 · Quantitative Stack",
    title: "Data & Valuation",
    text: "Corporate finance, statistics, and Python—moving from theory to evidence through pricing analytics, automated pipelines, and financial modeling.",
  },
  {
    year: "03 · Brussels & Beyond",
    title: "Strategy & Execution",
    text: "Consulting case teardowns, BPMN process reengineering, and international venture design—turning ambiguity into defensible recommendations.",
  },
];

// ── Projects ─────────────────────────────────────────────────
export type ProjectFile = {
  title: string;
  format: "DOCX" | "XLSX" | "PPTX" | "PDF";
  size: string;
  description: string;
  fileUrl: string;
};

export type Project = {
  slug?: string;
  name: string;
  group: string;
  area: "Analytics" | "Engineering" | "Management" | "Strategy" | "Operations";
  blurb: string;
  takeaway?: string;
  code?: string;
  ects?: number;
  liveUrl?: string;
  files?: ProjectFile[];
};

export const projects: Project[] = [
  {
    slug: "pack-and-collect",
    name: "Pack & Collect",
    group: "Venture Design & Financial Modeling",
    area: "Strategy",
    code: "ERA 116 / 104",
    blurb:
      "Circular household equipment rental venture for international students in Brussels, backed by empirical survey validation and a 3-year hub.brussels financial plan.",
    takeaway:
      "Capitalizing rental kits as fixed assets (0.7–1.2 rentals CapEx payback) paired with prepaid/split delivery payments generates a −14-day cash conversion cycle and zero-overdraft liquidity across all 36 months.",
    liveUrl: "https://pack-and-collect.vercel.app",
    files: [
      {
        title: "Master Venture & Strategic Marketing Report",
        format: "DOCX",
        size: "12.5 MB",
        description:
          "Complete EPHEC ERA 116 business plan covering Brussels student market sizing (137,010 students), empirical survey (n=35) and interview (n=12) validation, PESTEL, Porter's Five Forces, SWOT, 7Ps marketing mix, BPMN 2.0 customer journey, and ≥60°C sanitization logistics.",
        fileUrl: "/projects/pack-and-collect/pack-and-collect-master-venture-report.docx",
      },
      {
        title: "3-Year Financial Model Workbook (2027–2029)",
        format: "XLSX",
        size: "471 KB",
        description:
          "Dynamic 16-sheet hub.brussels financial model featuring 36-month cash flow projections, annual P&L and balance sheets, 2-year straight-line fleet depreciation schedules, loan amortization tables, quarterly Belgian VAT recovery, and automated KPI ratios.",
        fileUrl: "/projects/pack-and-collect/pack-and-collect-financial-model-2027-2029.xlsx",
      },
      {
        title: "Comprehensive Financial Viability & Capital Report",
        format: "DOCX",
        size: "4.6 MB",
        description:
          "Detailed ERA 104 financial report analyzing the €32,541 start-up CapEx (85% allocated to the 604-kit fleet), €77,500 blended equity/debt structure (including a 0% Funds For Good impact loan), break-even thresholds (350 customers in 2029), and seasonal cash-floor stress tests.",
        fileUrl: "/projects/pack-and-collect/pack-and-collect-financial-plan-report.docx",
      },
      {
        title: "Executive Financial Summary & Ratio Extract",
        format: "DOCX",
        size: "2.7 MB",
        description:
          "Concise 4-page investor and evaluation extract consolidating the 3-year financial statements, unit economics (€155.18 average revenue per student), and 35 core growth, profitability, break-even, and working-capital efficiency ratios.",
        fileUrl: "/projects/pack-and-collect/pack-and-collect-executive-financial-summary.docx",
      },
      {
        title: "Pitch Deck & Q&A Appendix",
        format: "PPTX",
        size: "819 KB",
        description:
          "35-slide presentation deck (16 core pitch slides + 19 data-backed Q&A backup slides) covering the student move-in problem, validation funnel, European competitor benchmarking, closed-loop operations, and 3-year financial trajectory.",
        fileUrl: "/projects/pack-and-collect/pack-and-collect-pitch-deck.pptx",
      },
    ],
  },
  {
    slug: "chevron-financial-analysis",
    name: "Chevron (CVX) — Quarterly Financial & Peer Analysis",
    group: "Corporate Finance & Equity Analysis",
    area: "Analytics",
    code: "SEC 10-Q / 10-K",
    blurb:
      "Five-quarter financial statement model (Q3 2025–Q3 2026), ratio diagnostics, and standardized peer benchmarking of Chevron against ExxonMobil, Shell, and BP.",
    takeaway:
      "Chevron's +180% YoY net profit jump ($9.9B in Q3 2026) was driven by Brent crude rising from $69 to $97/bbl rather than volume growth—making ROCE (3.90% quarterly) and working-capital efficiency (0.2% NWC/revenue) cleaner indicators of underlying quality than headline margins.",
    files: [
      {
        title: "Chevron Financial Statements, Ratio Engine & Peer Benchmark Workbook",
        format: "XLSX",
        size: "59 KB",
        description:
          "7-tab Excel workbook containing quarterly Income Statement, Balance Sheet, and Cash Flow models (Q3 2025–Q3 2026), automated liquidity/profitability/CCC KPIs, 20-point SEC 10-Q/10-K diagnostic analysis, and a standardized peer comparison across Chevron, ExxonMobil, Shell, and BP.",
        fileUrl:
          "/projects/chevron-financial-analysis/cvx-quarterly-financial-analysis.xlsx",
      },
    ],
  },
  {
    slug: "shell-financial-analysis",
    name: "Shell (SHEL) — Annual Financial & Peer Analysis",
    group: "Corporate Finance & Equity Analysis",
    area: "Analytics",
    code: "SEC 20-F / 6-K",
    blurb:
      "Four-year financial statement model (FY 2022–FY 2025), ratio diagnostics, and standardized peer benchmarking of Shell against ExxonMobil, Chevron, and BP.",
    takeaway:
      "Shell's +10.8% YoY reported net profit gain ($17.8B in FY 2025) masked a −21.9% drop in adjusted earnings and operating cash flow once 2024's $7.4B one-off charges are stripped out—while leading peers in ROCE (12.0%) and self-funded shareholder payouts (93.5% of FCF) amid shrinking proved reserves (~8 years).",
    files: [
      {
        title: "Shell Financial Statements, Ratio Engine & Peer Benchmark Workbook",
        format: "XLSX",
        size: "45 KB",
        description:
          "7-tab Excel workbook containing annual Income Statement, Balance Sheet, and Cash Flow models (FY 2022–FY 2025), automated liquidity/profitability/CCC KPIs, 20-point SEC 20-F/6-K diagnostic analysis, and a standardized peer comparison across Shell, ExxonMobil, Chevron, and BP.",
        fileUrl:
          "/projects/shell-financial-analysis/shel-annual-financial-analysis.xlsx",
      },
    ],
  },
  {
    slug: "mitsubishi-financial-analysis",
    name: "Mitsubishi Corp. (8058.T) — Annual Financial & Peer Analysis",
    group: "Corporate Finance & Equity Analysis",
    area: "Analytics",
    code: "TSE / IFRS",
    blurb:
      "Four-year financial statement model (FY Mar 2023–FY Mar 2026), ratio diagnostics, and standardized IFRS peer benchmarking against Mitsui & Co., ITOCHU, and Marubeni.",
    takeaway:
      "Mitsubishi's −15.8% YoY drop in reported net profit masked +3.2% growth in adjusted earnings and +6.5% underlying OCF once FY Mar 2025's JPY 268.8B one-offs and the Lawson deconsolidation are stripped out—yet debt-funded payouts (123.9% of FCF) left it with the peer group's lowest ROCE (7.5%) and longest cash cycle (63.9 days).",
    files: [
      {
        title: "Mitsubishi Corp. Financial Statements, Ratio Engine & Peer Benchmark Workbook",
        format: "XLSX",
        size: "58 KB",
        description:
          "7-tab Excel workbook containing annual Income Statement, Balance Sheet, and Cash Flow models (FY Mar 2023–FY Mar 2026), automated liquidity/profitability/CCC KPIs, 20-point IFRS diagnostic analysis, and a standardized peer comparison across Mitsubishi, Mitsui & Co., ITOCHU, and Marubeni.",
        fileUrl:
          "/projects/mitsubishi-financial-analysis/8058t-annual-financial-analysis.xlsx",
      },
    ],
  },
  {
    slug: "toyota-financial-analysis", // lowercase, hyphens, no spaces
    name: "Toyota (TM) — Annual Financial & Peer Analysis",
    group: "Corporate Finance & Equity Analysis", // must match a key in `programs` to show its banner
    area: "Analytics", // strictly: "Analytics" | "Engineering" | "Management" | "Strategy" | "Operations"
    code: "SEC 20-F / IFRS", // optional
    blurb:
      "One-to-two sentence overview of the model, time window, and peer group.",
    takeaway:
      "Optional headline finding or insight highlighted on the card.",
    // liveUrl: "https://your-site.vercel.app", // optional
    files: [
      {
        title: "Toyota Financial Statements, Ratio Engine & Peer Benchmark Workbook",
        format: "XLSX", // strictly: "DOCX" | "XLSX" | "PPTX" | "PDF"
        size: "52 KB",
        description:
          "Short summary of what tabs, periods, ratios, and peers are inside the workbook.",
        fileUrl:
          "/projects/toyota-financial-analysis/tm-annual-financial-analysis.xlsx",
      },
    ],
  },
  {
    name: "Business Process Analysis",
    group: "Operational Analytics & Systems",
    area: "Operations",
    blurb:
      "Diagnosing problem fields, process bottlenecks, and operational inefficiencies across retail, hospitality, and manufacturing sectors using BPMN and factor mapping.",
  },
];

// Optional banner shown under a group title on the Projects page.
export const programs: Record<
  string,
  { title: string; code: string; ects: number; text: string }
> = {
  "Venture Design & Financial Modeling": {
    title: "International Innovative Entrepreneurial Project",
    code: "ERA 116 / 104",
    ects: 0,
    text: "End-to-end venture creation at Haute École EPHEC (Brussels), combining empirical market discovery, circular supply-chain design, and a 3-year hub.brussels financial plan.",
  },
  "Operational Analytics & Systems": {
    title: "Business Process Analysis & Optimization",
    code: "BPA",
    ects: 0,
    text: "An independent analytical portfolio examining operational workflows, financial risk exposure, and process reengineering across multiple business models.",
  },
  "Corporate Finance & Equity Analysis": {
    title: "Financial Statement Analysis & Peer Benchmarking",
    code: "FIN / 10-Q",
    ects: 0,
    text: "Fundamental corporate finance models built directly from SEC 10-Q/10-K filings, decomposing commodity-price sensitivity, capital allocation, and cross-company ratio comparability.",
  },
};

// ── Library ──────────────────────────────────────────────────
export type Reading = {
  slug: string;
  title: string;
  author: string;
  type: "Book" | "Paper" | "Report" | "Article";
  theme: string;
  note: string;
  fileUrl?: string;
  coverUrl?: string;
};

export const library: Reading[] = [
  {
    slug: "monetary-policy-inflation-crises",
    title:
      "Monetary Policy, Inflation, and Crises: Evidence from History and Administrative Data",
    author:
      "Gabriel Jiménez, Dmitry Kuvshinov, José-Luis Peydró, and Björn Richter",
    type: "Article",
    theme: "Monetary Policy & Financial Stability",
    note: "How prolonged rate cuts followed by rate hikes can fuel credit booms and increase banking crisis risk.",
    fileUrl: "/monetary_policy.pdf",
  },
  {
    slug: "fourth-industrial-revolution-employability",
    title:
      "Consequences and Challenges of the Fourth Industrial Revolution and the Impact on the Development of Employability Skills",
    author:
      "Veronika Bikse, Liva Grinevica, Baiba Rivza, and Peteris Rivza",
    type: "Article",
    theme: "Labor & Future of Work",
    note: "Why traditional degrees fall short and how university–business collaboration drives youth employability.",
    fileUrl: "/Industrial.pdf",
  },
  {
    slug: "eu-economic-security-governance",
    title:
      "Economic Security and the Transformation of European Union Economic Governance: Industrial Policy, Competitiveness, and Strategic Resilience",
    author: "Radoslav Ivančík and Jiří Dušek",
    type: "Article",
    theme: "EU Policy & Macroeconomics",
    note: "In conditions of increasing geopolitical uncertainty, openness alone is no longer sufficient to ensure prosperity.",
    fileUrl: "/EconomicSecurity.pdf",
  },
  {
    slug: "industrial-economics",
    title: "Introduction to Industrial Organization",
    author: "Luis M. B. Cabral",
    type: "Book",
    theme: "Industrial economics",
    note: "Amid shifting geopolitical landscapes, market openness alone is insufficient; understanding imperfect competition, strategic firm behavior, and the balance between antitrust, regulation, and industrial policy is essential to securing economic prosperity",
    fileUrl: "/Industrial_Economics.pdf",
  },
  {
    slug: "Is_there-a-fiscal-resource-curse",
    title:
      "Is there a fiscal resource curse? Resource rents, fiscal capacity and political institutions in developing economies",
    author: "Tania Masi, Antonio Savoia, Kunal Sen",
    type: "Article",
    theme: "State Capacity & Public Finance",
    note: "Point-source resource rents reduce fiscal capacity in developing economies, but institutionalized constraints on the executive can neutralize this negative effect.",
    fileUrl: "/Is_there_a_fiscal resource_curse.pdf",
  },
];

// ── Business cases ───────────────────────────────────────────
export type Case = {
  slug: string;
  type: string;
  title: string;
  summary: string;
  tags: string[];
  link?: string;
  fileUrl?: string;
};

export const cases: Case[] = [
  {
    slug: "tesla-vs-byd",
    type: "Market Strategy",
    title: "Tesla vs. BYD: China's EV Contest",
    summary:
      "Analyzing competitive advantages and market share dynamics in the world's largest electric vehicle market.",
    tags: ["Automotive", "Competitive Strategy", "EV"],
    fileUrl: "/BYD.pdf",
  },
  {
    slug: "hatley-global-expansion",
    type: "Growth Strategy",
    title: "Hatley: Global Expansion",
    summary:
      "Evaluating international growth strategies and post-Brexit adaptation for an apparel brand.",
    tags: ["Retail", "Global Expansion", "E-commerce"],
    fileUrl: "/Hatley.pdf",
  },
  {
    slug: "swissone-vs-toblerone",
    type: "Market Entry",
    title: "SwissOne",
    summary:
      "Analyzing market entry and brand positioning in the highly consolidated Swiss chocolate industry.",
    tags: ["FMCG", "Brand Strategy", "Market Share"],
    fileUrl: "/SwissOne.pdf",
  },
  {
    slug: "marlfield-house",
    type: "Operations & Succession",
    title: "Marlfield House Crossroads",
    summary:
      "Navigating succession, digital transformation, and staff retention at a luxury historic hotel.",
    tags: ["Hospitality", "Digital Strategy", "Operations"],
    fileUrl: "/MarlfieldHouse.pdf",
  },
  {
    slug: "Latam",
    type: "Market Entry & Strategy",
    title: "Arla Foods: Building a 'Milky Way' to Latin America",
    summary:
      "Choosing an entry and growth strategy in LATAM for a Danish dairy cooperative, balancing premium and low-income consumers, local partnerships, and rapid market consolidation.",
    tags: ["Market Entry", "Emerging Markets", "Strategy"],
    fileUrl: "/Latam.pdf",
  },
];

// ── Home page stats (computed from the data above) ───────────
export const stats = [
  { value: "3+", label: "Years in Econ & Data" },
  { value: String(projects.length), label: "Projects" },
  { value: String(cases.length), label: "Business cases" },
  { value: String(library.length), label: "Research notes" },
];