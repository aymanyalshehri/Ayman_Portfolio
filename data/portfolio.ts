import {
  BarChart3,
  BrainCircuit,
  CloudCog,
  Database,
  FileSpreadsheet,
  HeartHandshake,
  Layers,
  LineChart,
  ShieldCheck,
  Sigma,
  Workflow,
} from "lucide-react";

export const profile = {
  name: "أيمن يحيى الشهري",
  nameEn: "Ayman Yahya Alshehri",
  title: "خريج نظم معلومات إدارية | محلل بيانات وذكاء أعمال",
  titleEn: "MIS Graduate | Data & Business Intelligence Analyst",
  headline: "أحوّل البيانات إلى قرارات أوضح",
  headlineEn: "Turning Raw Data Into Clear Decisions",
  subtitle:
    "خريج نظم المعلومات الإدارية (MIS) من جامعة طيبة، أجمع بين فهم الأعمال والأدوات التقنية لتنظيم البيانات وتحليلها وتحويل النتائج إلى تقارير ولوحات معلومات تفاعلية تدعم المتابعة واتخاذ القرار.",
  subtitleEn:
    "Management Information Systems (MIS) graduate from Taibah University, combining business acumen with technical analytics (Power BI, SQL, Excel, Python) to organize data and deliver executive dashboards that support confident decision-making.",
  intro:
    "أنا أيمن يحيى الشهري، خريج بكالوريوس نظم المعلومات الإدارية (MIS) من جامعة طيبة. أمتلك مهارات في تحليل البيانات وذكاء الأعمال واستخدام الأنظمة والأدوات التقنية، إلى جانب فهم العمليات الإدارية والتجارية. من خلال خبرتي التطوعية في جمعية رواد الأعمال وتدريبي التعاوني في بلدية خميس مشيط (360 ساعة)، شاركت في تنظيم البيانات وتحديثها وإعداد التقارير ومراجعة السجلات وحل بعض المشكلات التقنية. كما طورت مشروعات لوحات معلومات باستخدام Power BI لأعرض البيانات بصورة واضحة وقابلة للفهم وتطبيق التقنية لتحسين سير العمل ودعم اتخاذ القرار.",
  introEn:
    "I am Ayman Yahya Alshehri, a Bachelor of Management Information Systems (MIS) graduate from Taibah University. I specialize in data analytics, business intelligence, and operational reporting, combining business understanding with hands-on technical tools. Through my volunteer work with the Entrepreneurs Association and my 360-hour cooperative training at Khamis Mushait Municipality, I organized datasets, audited records, built structured Excel reports, and supported technical workflows. I also build interactive Power BI dashboards and T-SQL analytical queries that turn complex data into actionable decisions.",
  email: "ayman.y.alshehri@gmail.com",
  phone: "+966 54 424 4085",
  location: "المملكة العربية السعودية — مستعد للعمل حالاً",
  locationEn: "Saudi Arabia — Ready to Start Immediately",
  linkedin: "https://www.linkedin.com/in/ayman-yahya-alshehri",
  github: "https://github.com/aymanyalshehri",
  resumeUrl: "/resume",
  avatar: "/ayman/ayman-photo.jpg",
};

export const stats = [
  { value: "10+", label: "مشاريع تحليلية ولوحات تحكم", labelEn: "Analytics & BI Projects" },
  { value: "13+", label: "مهارة وأداة تقنية متقنة", labelEn: "Technical Skills & Tools" },
  { value: "185+", label: "ساعة تدريب معتمد", labelEn: "Certified Training Hours" },
  { value: "3", label: "شهادات مهنية معتمدة", labelEn: "Professional Certifications" },
];

export const skills = [
  // التحليل وذكاء الأعمال
  { name: "Microsoft Power BI", nameEn: "Microsoft Power BI", group: "ذكاء الأعمال والتحليل", groupEn: "BI & Analytics", level: 92, icon: BarChart3 },
  { name: "Microsoft Excel", nameEn: "Microsoft Excel", group: "ذكاء الأعمال والتحليل", groupEn: "BI & Analytics", level: 94, icon: FileSpreadsheet },
  { name: "Power Query & ETL", nameEn: "Power Query & ETL", group: "ذكاء الأعمال والتحليل", groupEn: "BI & Analytics", level: 88, icon: Workflow },
  { name: "DAX & Data Modeling", nameEn: "DAX & Data Modeling", group: "ذكاء الأعمال والتحليل", groupEn: "BI & Analytics", level: 86, icon: Sigma },
  { name: "تصميم لوحات المعلومات (Dashboards)", nameEn: "Executive Dashboard Design", group: "ذكاء الأعمال والتحليل", groupEn: "BI & Analytics", level: 92, icon: Layers },
  { name: "إعداد التقارير ومؤشرات الأداء (KPIs)", nameEn: "KPI Reporting & Performance Tracking", group: "ذكاء الأعمال والتحليل", groupEn: "BI & Analytics", level: 90, icon: LineChart },

  // البرمجة وقواعد البيانات
  { name: "SQL (T-SQL / SQL Server)", nameEn: "SQL (T-SQL / SQL Server)", group: "البرمجة وقواعد البيانات", groupEn: "SQL & Data Engineering", level: 85, icon: Database },
  { name: "Python (pandas)", nameEn: "Python (pandas)", group: "البرمجة وقواعد البيانات", groupEn: "SQL & Data Engineering", level: 82, icon: BrainCircuit },
  { name: "معالجة وتنظيف البيانات (Data Cleaning)", nameEn: "Data Cleaning & Transformation", group: "البرمجة وقواعد البيانات", groupEn: "SQL & Data Engineering", level: 90, icon: Workflow },

  // جودة البيانات والعمليات
  { name: "التحقق من جودة البيانات ومراجعة الدقة", nameEn: "Data Quality Auditing & Validation", group: "جودة البيانات والعمليات", groupEn: "Data Quality & Operations", level: 92, icon: ShieldCheck },
  { name: "حل المشكلات التقنية", nameEn: "Technical Troubleshooting", group: "جودة البيانات والعمليات", groupEn: "Data Quality & Operations", level: 88, icon: CloudCog },
  { name: "دعم العمليات الإدارية والتقنية", nameEn: "Administrative & Technical Operations", group: "جودة البيانات والعمليات", groupEn: "Data Quality & Operations", level: 90, icon: HeartHandshake },
  { name: "Microsoft Word & Office Suite", nameEn: "Microsoft Word & Office Suite", group: "جودة البيانات والعمليات", groupEn: "Data Quality & Operations", level: 92, icon: FileSpreadsheet },
];

export const experiences = [
  {
    period: "أغسطس 2026 — حتى الآن · عمل تطوعي",
    periodEn: "August 2026 – Present · Volunteer",
    role: "مساندة تحليل البيانات وإعداد التقارير",
    roleEn: "Data Analysis & Reporting Support",
    company: "جمعية رواد الأعمال",
    companyEn: "Entrepreneurs Association",
    summary:
      "المساهمة في تنظيم البيانات وتحديثها ومراجعة دقتها، وإعداد التقارير الدورية واستخدام Excel لمعالجة البيانات واستخراج النتائج وإعداد الرسوم البيانية ولوحات المعلومات لدعم رواد الأعمال.",
    summaryEn:
      "Contributing to dataset organization, updates, and accuracy validation; preparing periodic reports, processing program data in Excel, and building visual charts and KPI dashboards to support entrepreneurs.",
    achievements: [
      "تنظيم وتحديث قواعد البيانات ومراجعة دقتها لضمان موثوقية السجلات.",
      "إعداد التقارير الدورية واستخدام Excel المتقدم في معالجة وتحليل البيانات.",
      "تحليل مؤشرات رواد الأعمال واستخراج الرؤى التحليلية لدعم الإدارة.",
      "إعداد الرسوم البيانية ولوحات المعلومات لعرض الأداء بصورة واضحة.",
    ],
    achievementsEn: [
      "Organized, updated, and audited program databases to maintain reliable records.",
      "Prepared recurring analytical reports using advanced Excel processing workflows.",
      "Analyzed entrepreneur program KPIs to extract actionable insights for management.",
      "Built clear charts and summary dashboards to communicate performance at a glance.",
    ],
    technologies: ["Microsoft Excel", "Power BI", "Data Cleaning", "KPI Reporting", "Data Visualization"],
  },
  {
    period: "يونيو — سبتمبر 2025 · تدريب تعاوني",
    periodEn: "June – September 2025 · Co-op Training",
    role: "تدريب تعاوني — دعم الأعمال الإدارية والتقنية",
    roleEn: "Cooperative Training — Admin & Tech Support",
    company: "بلدية خميس مشيط (360 ساعة)",
    companyEn: "Khamis Mushait Municipality (360 Hours)",
    summary:
      "إدخال البيانات وتحديث السجلات ومراجعتها وتصحيح الأخطاء، وإعداد وكتابة التقارير وتنظيم الملفات والمستندات باستخدام Excel وحزم برامج Microsoft Office وحل المشكلات التقنية.",
    summaryEn:
      "Handled municipal data entry, record auditing, and error correction; drafted administrative reports, structured digital files in Excel and Microsoft Office, and assisted teams with technical service tickets.",
    achievements: [
      "إدخال البيانات وتحديث ومراجعة السجلات الإدارية وتصحيح الأخطاء لضمان دقة الملفات.",
      "إعداد وكتابة التقارير الرسمية وتنظيم الأرشيف والمستندات الإلكترونية.",
      "استخدام Excel وبرامج Microsoft Office في تنظيم ومتابعة سير المعاملات.",
      "المساعدة في حل المشكلات التقنية البسيطة وتقديم الدعم الإداري والتقني للفرق.",
    ],
    achievementsEn: [
      "Audited and updated municipal administrative records, correcting discrepancies to ensure data integrity.",
      "Drafted formal administrative reports and organized electronic document archives.",
      "Tracked workflow transactions using Excel and Microsoft Office tools.",
      "Assisted staff in resolving day-to-day technical issues and service requests.",
    ],
    technologies: ["Excel", "Microsoft Office", "Data Entry", "Quality Control", "Technical Support"],
  },
];

export const education = [
  {
    degree: "بكالوريوس نظم المعلومات الإدارية (MIS)",
    degreeEn: "Bachelor of Management Information Systems (MIS)",
    school: "جامعة طيبة",
    schoolEn: "Taibah University",
    period: "خريج",
    periodEn: "Graduate",
    details:
      "تخصص يدمج بين الفهم الإداري والتجاري والتقنيات الحديثة، مع التركيز على تحليل البيانات، قواعد البيانات، ذكاء الأعمال، وهندسة العمليات لدعم اتخاذ القرار المؤسسي.",
    detailsEn:
      "A multidisciplinary degree bridging business administration and modern technology, with core focus on data analytics, databases, business intelligence, and process modeling for enterprise decision support.",
  },
];

export const certifications = [
  "دبلوم مهني في تحليل البيانات — Tech Mind (120 ساعة تدريبية)",
  "دورة مهارات Excel وتحليل البيانات — معهد وسام المعرفة للتدريب (40 ساعة تدريبية)",
  "دورة تحليل البيانات — معهد هاش بلس للتدريب (25 ساعة تدريبية)",
];

export const certificationsEn = [
  "Professional Diploma in Data Analytics — Tech Mind (120 Training Hours)",
  "Excel Skills & Data Analysis Course — Wasm Al Maarefa Institute (40 Training Hours)",
  "Data Analysis Course — Hash Plus Training Institute (25 Training Hours)",
];

export const languages = ["العربية: لغة أم (Native)", "الإنجليزية: مهنية (Professional)"];
export const languagesEn = ["Arabic: Native", "English: Professional Working Proficiency"];

export const philosophy = [
  {
    title: "تحليل البيانات",
    titleEn: "Data Analysis",
    description: "استخراج المؤشرات والنتائج باستخدام Excel وSQL وPython لدعم فهم العمليات والاتجاهات.",
    descriptionEn: "Extracting KPIs and trends using Excel, SQL, and Python to clarify business operations.",
    icon: Database,
  },
  {
    title: "لوحات المعلومات",
    titleEn: "Interactive Dashboards",
    description: "عرض مؤشرات الأداء بصريًا وتفاعليًا باستخدام Power BI وExcel لسهولة المتابعة وسرعة القراءة.",
    descriptionEn: "Presenting KPIs visually in Power BI and Excel for fast executive scanning and tracking.",
    icon: BarChart3,
  },
  {
    title: "جودة البيانات",
    titleEn: "Data Quality",
    description: "مراجعة السجلات وتصحيح الأخطاء والتحقق من الدقة قبل بناء النماذج والتقارير.",
    descriptionEn: "Auditing records, fixing anomalies, and validating accuracy before modeling or reporting.",
    icon: ShieldCheck,
  },
  {
    title: "دعم الأعمال",
    titleEn: "Decision Support",
    description: "تنظيم المعلومات وإعداد التقارير الإدارية والتنفيذية لتمكين متخذي القرار من رؤية المشهد بدقة.",
    descriptionEn: "Structuring executive and operational reports that give decision-makers a clear view.",
    icon: HeartHandshake,
  },
];

export type ProjectCategory =
  | "الكل"
  | "SQL وتحليل البيانات"
  | "تجزئة وتجارة إلكترونية"
  | "إدارة مرافق وعمليات"
  | "تحليلات العملاء"
  | "فنادق وسياحة"
  | "موارد بشرية"
  | "تحليل مبيعات"
  | "إعلانات رقمية"
  | "الطقس"
  | "قطاع صحي";

export const projectCategories: ProjectCategory[] = [
  "الكل",
  "SQL وتحليل البيانات",
  "تجزئة وتجارة إلكترونية",
  "إدارة مرافق وعمليات",
  "تحليلات العملاء",
  "فنادق وسياحة",
  "موارد بشرية",
  "تحليل مبيعات",
  "إعلانات رقمية",
  "الطقس",
  "قطاع صحي",
];

export const categoryLabelsEn: Record<ProjectCategory, string> = {
  "الكل": "All Projects",
  "SQL وتحليل البيانات": "SQL & Data Analysis",
  "تجزئة وتجارة إلكترونية": "Retail & E-Commerce",
  "إدارة مرافق وعمليات": "Facilities & Operations",
  "تحليلات العملاء": "Customer Analytics",
  "فنادق وسياحة": "Hotels & Tourism",
  "موارد بشرية": "Human Resources",
  "تحليل مبيعات": "Sales Analytics",
  "إعلانات رقمية": "Digital Advertising",
  "الطقس": "Weather & Climate",
  "قطاع صحي": "Healthcare Operations",
};

export type ProjectMetric = {
  value: string;
  valueEn?: string;
  label: string;
  labelEn?: string;
};

export type Project = {
  slug: string;
  title: string;
  titleEn?: string;
  category: ProjectCategory;
  categoryEn?: string;
  accent: "teal" | "violet" | "amber" | "coral" | "pink";
  summary: string;
  summaryEn?: string;
  problem: string;
  problemEn?: string;
  approach: string;
  approachEn?: string;
  result: string;
  resultEn?: string;
  technologies: string[];
  github: string;
  demo: string;
  imageUrl: string;
  gallery?: string[];
  metrics: ProjectMetric[];
  dataset: string;
  datasetEn?: string;
  preprocessing: string;
  preprocessingEn?: string;
  architecture: string;
  architectureEn?: string;
  evaluation: string;
  evaluationEn?: string;
  impact: string;
  impactEn?: string;
  challenges: string;
  challengesEn?: string;
};

export const projects: Project[] = [
  {
    slug: "adventureworks-executive-sql-yoy-analysis",
    title: "تحليل المبيعات والربحية (T-SQL – AdventureWorks)",
    titleEn: "Sales & Profitability Analysis (T-SQL – AdventureWorks)",
    category: "SQL وتحليل البيانات",
    categoryEn: "SQL & Data Analysis",
    accent: "teal",
    summary:
      "استعلام T-SQL لتحليل الإيرادات وصافي الربح والنمو السنوي (YoY) عبر الأقاليم والفئات، مع فلترة تلقائية للسنوات المكتملة فقط.",
    summaryEn:
      "T-SQL query analyzing revenue, net profit, and YoY growth across territories and categories, dynamically filtering to complete 12-month years.",
    problem:
      "وجود سنوات تقويمية غير مكتملة (أقل من 12 شهراً) في البيانات الخام يؤدي إلى نسب نمو سنوية مضللة.",
    problemEn:
      "Incomplete calendar years (< 12 months) in raw order tables distort Year-over-Year (YoY) growth percentages.",
    approach:
      "بناء 4 طبقات CTE مع Window Functions (LAG, DENSE_RANK) وحصر التحليل ديناميكياً في السنوات المكتملة (12 شهراً) باستخدام NULLIF.",
    approachEn:
      "Built a 4-layer CTE pipeline with Window Functions (LAG, DENSE_RANK, running SUM), dynamically restricting to complete 12-month years with NULLIF division protection.",
    result:
      "تحليل $43.34M إيرادات و$3.28M صافي ربح لعام 2013 عبر 9 قطاعات، وكشف هامش 49.63% للإكسسوارات مقابل 2.03% لدراجات أمريكا الشمالية.",
    resultEn:
      "Analyzed $43.34M in 2013 revenue and $3.28M net profit across 9 segments, surfacing 49.63% margin in Europe Accessories vs. 2.03% in North America Bikes.",
    technologies: ["T-SQL", "SQL Server", "Window Functions", "Data Quality"],
    github:
      "https://github.com/aymanyalshehri/Ayman_Portfolio/blob/main/projects/sql/sales_profitability_yoy_analysis.sql",
    demo: "/projects/adventureworks-executive-sql-yoy-analysis",
    imageUrl: "/images/adventureworks-sql-preview.png",
    metrics: [
      { value: "$43.34M", label: "الإيرادات (2013)", labelEn: "Revenue (2013)" },
      { value: "$3.28M", label: "صافي الربح", labelEn: "Net Profit" },
      { value: "49.63%", label: "أعلى هامش ربح", labelEn: "Highest Margin" },
      { value: "2.03%", label: "أضعف هامش ربح", labelEn: "Lowest Margin" },
    ],
    dataset: "قاعدة بيانات AdventureWorks2022 لطلبات المبيعات المعتمدة (Status = 5).",
    datasetEn: "AdventureWorks2022 relational database filtered to completed sales orders (Status = 5).",
    preprocessing: "استبعاد السنوات غير المكتملة ديناميكياً وحماية القسمة بـ NULLIF.",
    preprocessingEn: "Dynamic exclusion of incomplete calendar years and zero-division protection via NULLIF.",
    architecture: "4 طبقات CTEs ودوال النوافذ (LAG, DENSE_RANK, Running SUM).",
    architectureEn: "4-layer modular CTEs combined with Window Functions (LAG, DENSE_RANK, Running SUM).",
    evaluation: "التحقق من مطابقة إجمالي 2013 ($43.34M إيرادات و$3.28M صافي ربح).",
    evaluationEn: "Reconciled 2013 totals ($43.34M revenue and $3.28M net profit) against raw order lines.",
    impact: "مراجعة تسعير دراجات أمريكا الشمالية والتركيز على الإكسسوارات عالية الهامش.",
    impactEn: "Highlights pricing pressure in North America Bikes and high-margin growth opportunities in Accessories.",
    challenges: "ضبط تصفية سنة الأساس بعد حساب LAG() للحفاظ على دقة النسب.",
    challengesEn: "Filtering out the baseline year only after computing LAG() to preserve accurate YoY comparisons.",
  },
  {
    slug: "retail-branches-targets-discounts-analytics",
    title: "منظومة تحليل مبيعات التجزئة والفروع والخصومات",
    titleEn: "Retail Branches, Discounts & Channels Analytics",
    category: "تجزئة وتجارة إلكترونية",
    categoryEn: "Retail & E-Commerce",
    accent: "teal",
    summary:
      "منظومة Power BI تنفيذية من 4 صفحات مترابطة تتابع صافي مبيعات 9.77M ر.س وصافي ربح 2.80M ر.س (هامش 28.6%) عبر 10 فروع، وتكشف للمدير مباشرة أثر الخصومات والمرتجعات على تحقيق المستهدف السنوي (97.4%).",
    summaryEn:
      "4-page executive Power BI suite tracking SAR 9.77M net sales and SAR 2.80M net profit (28.6% margin) across 10 branches, revealing how discounts and returns impact annual target attainment (97.4%).",
    problem:
      "عدم وضوح أثر الخصومات العالية والمرتجعات (3.9%) على تآكل هامش الربح رغم ارتفاع المبيعات في مواسم الذروة مثل نوفمبر، وصعوبة مقارنة تحقيق الأهداف بين الفروع والقنوات البيعية.",
    problemEn:
      "Lack of visibility into how heavy discounts and 3.9% returns erode profit margins during peak months like November, alongside difficulty comparing target attainment across branches and channels.",
    approach:
      "تصميم نموذج تحليلي من 4 صفحات: (1) النظرة العامة واتجاه المبيعات مقابل الهدف، (2) أداء الفروع والأهداف، (3) المنتجات وأثر الخصومات، (4) سلوك العملاء وقنوات البيع وطرق الدفع.",
    approachEn:
      "Designed a 4-page interactive model: (1) Executive Overview & Sales vs. Target, (2) Branch Performance, (3) Product & Discount Impact, and (4) Customer Behavior, Channels & Payment Methods.",
    result:
      "كشف أن هامش الربح بدون خصم يبلغ 34.1% وينخفض إلى 11.2% عند خصم 25%، وتحديد فرع الرياض-العليا كأعلى فرع مبيعات (1.48M ر.س) وفرع مكة كأعلى تحقيق للمستهدف (100.1%)، مع إبراز مساهمة الفروع بـ 61% من الإيرادات.",
    resultEn:
      "Revealed that profit margin drops from 34.1% (no discount) to 11.2% at 25% discount; identified Riyadh-Olaya as top revenue branch (SAR 1.48M) and Makkah as highest target achiever (100.1%), with physical stores driving 61% of revenue.",
    technologies: ["Power BI", "DAX", "Retail KPIs", "Discount Impact", "Branch Targets", "Star Schema"],
    github: "https://github.com/aymanyalshehri",
    demo: "#",
    imageUrl: "/ayman/retail-analytics-overview.jpg",
    gallery: [
      "/ayman/retail-analytics-overview.jpg",
      "/ayman/retail-analytics-branches.jpg",
      "/ayman/retail-analytics-products.jpg",
      "/ayman/retail-analytics-channels.jpg",
    ],
    metrics: [
      { value: "9.77M ر.س", valueEn: "SAR 9.77M", label: "صافي المبيعات", labelEn: "Net Sales" },
      { value: "2.80M ر.س", valueEn: "SAR 2.80M", label: "صافي الربح (28.6%)", labelEn: "Net Profit (28.6%)" },
      { value: "97.4%", label: "تحقيق المستهدف", labelEn: "Target Attainment" },
      { value: "4 صفحات", valueEn: "4 Pages", label: "تحليلية مترابطة", labelEn: "Linked Report Pages" },
    ],
    dataset: "بيانات مبيعات تجزئة (2024–2025) لـ 8,080 طلباً و1,197 عميلاً نشطاً عبر 10 فروع و3 قنوات بيع و5 طرق دفع.",
    datasetEn: "Retail sales dataset (2024–2025) covering 8,080 orders and 1,197 active customers across 10 branches, 3 channels, and 5 payment methods.",
    preprocessing: "تنظيف سجلات الفواتير والمرتجعات في Power Query، وربط جداول الأهداف الشهرية ومستويات الخصم لكل منتج وفرع.",
    preprocessingEn: "Cleaned invoices and returns in Power Query, linking monthly target tables and discount tiers per product and branch.",
    architecture: "نموذج نجمي (Star Schema) يربط الفروع والمنتجات والعملاء مع مقاييس DAX لحساب الفجوة عن الهدف قبل وبعد المرتجعات.",
    architectureEn: "Star Schema linking branches, products, and customers with DAX measures calculating target gaps before and after returns.",
    evaluation: "التحقق من مطابقة صافي المبيعات (9,772,728 ر.س) والربح (2,796,392 ر.س) عبر الصفحات الأربع.",
    evaluationEn: "Validated net sales (SAR 9,772,728) and net profit (SAR 2,796,392) consistency across all four report pages.",
    impact: "يمكّن المدير التنفيذي ومدير المبيعات من ضبط سقف الخصومات عند 15% لحماية الهامش، ومعالجة عجز الفروع الأقل تحقيقاً للهدف (-262 ألف ر.س).",
    impactEn: "Enables leadership to cap discounts at 15% to protect margins and address underperforming branch gaps (-SAR 262K).",
    challenges: "فصل أثر المرتجعات (392.5 ألف ر.س) عن إجمالي المبيعات لقياس نسبة تحقيق الهدف الفعلية (93.5% صافي مقابل 97.4% إجمالي).",
    challengesEn: "Isolating SAR 392.5K in returns from gross sales to measure true net target attainment (93.5% net vs. 97.4% gross).",
  },
  {
    slug: "customer-reviews-sentiment-diagnostics-dashboard",
    title: "لوحة تشخيص تقييمات العملاء ونقاط الضعف",
    titleEn: "Customer Reviews & Weakness Diagnostics Dashboard",
    category: "تحليلات العملاء",
    categoryEn: "Customer Analytics",
    accent: "amber",
    summary:
      "لوحة تشخيصية من 3 صفحات تحلل 3,050 تقييماً عبر 447 موقعاً (مطاعم، كافيهات، مولات)، وتوضح للمدير بدقة: كيف يقيم الناس؟ وماذا يمدحون أو يشتكون منه؟ وأين تتركز الأماكن الضعيفة لمعالجتها فوراً.",
    summaryEn:
      "3-page diagnostic dashboard analyzing 3,050 customer reviews across 447 venues (restaurants, cafes, malls), pinpointing praise drivers, complaint themes, and underperforming locations.",
    problem:
      "تشتت آلاف التقييمات النصية والرقمية وعدم قدرة الإدارة على تحديد السبب الجذري لانخفاض التقييم في بعض الفروع أو المناطق (هل المشكلة في السعر أم الخدمة أم الازدحام؟).",
    problemEn:
      "Scattered text and star reviews prevented management from pinpointing root causes behind low branch ratings (pricing, service, or crowding).",
    approach:
      "تقسيم التحليل إلى 3 صفحات تفاعلية: (1) الصورة العامة وخريطة الضعف جغرافياً وحسب الفئة، (2) تحليل المواضيع المتكررة في المديح والشكوى، (3) تصنيف الأماكن القوية (153 موقعاً) والضعيفة (84 موقعاً).",
    approachEn:
      "Structured into 3 pages: (1) Geographic & Category Weakness Map, (2) Recurring Praise vs. Complaint Topic Analysis, and (3) Strong (153) vs. Weak (84) Venue Diagnostics.",
    result:
      "متوسط تقييم عام 4.08 وصافي رضا +59.9% (75.7% تقييمات عالية مقابل 15.8% منخفضة)، مع كشف أن «الازدحام والانتظار» (-0.28) و«المواقف» (-0.14) و«الأسعار» هي أبرز مسببات الشكاوى، بينما «الأجواء» و«النظافة» تتصدر المديح.",
    resultEn:
      "Measured a 4.08 average rating and +59.9% net satisfaction, uncovering Crowding (-0.28), Parking (-0.14), and Pricing as top complaint drivers while Ambience and Cleanliness led praise.",
    technologies: ["Power BI", "DAX", "Customer Experience (CX)", "Text & Topic Analysis", "Heatmap Matrix"],
    github: "https://github.com/aymanyalshehri",
    demo: "#",
    imageUrl: "/ayman/customer-reviews-overview.jpg",
    gallery: [
      "/ayman/customer-reviews-overview.jpg",
      "/ayman/customer-reviews-topics.jpg",
      "/ayman/customer-reviews-places.png",
    ],
    metrics: [
      { value: "3,050", label: "تقييم محلل", labelEn: "Reviews Analyzed" },
      { value: "447", label: "موقعاً مشمولاً", labelEn: "Venues Covered" },
      { value: "+59.9%", label: "صافي الرضا", labelEn: "Net Satisfaction" },
      { value: "3 صفحات", valueEn: "3 Pages", label: "تشخيصية شاملة", labelEn: "Diagnostic Pages" },
    ],
    dataset: "3,050 تقييماً للعملاء موزعة على 447 موقعاً عبر 14 منطقة لثلاث فئات (كافيهات، مطاعم، مولات) مع نصوص المراجعات.",
    datasetEn: "3,050 reviews across 447 locations and 14 regions covering cafes, restaurants, and malls with full review text.",
    preprocessing: "تصنيف نصوص التقييمات إلى 7 محاور رئيسية (الطعم، الخدمة، الأجواء، الأسعار، النظافة، الازدحام، المواقف) وحساب طول التقييم وحداثته.",
    preprocessingEn: "Classified review text into 7 operational themes (taste, service, ambience, pricing, cleanliness, crowding, parking) with length and recency flags.",
    architecture: "مصفوفات حرارية (Heatmaps) تقارن كل محور في كل منطقة، مع مؤشرات انحراف عن المتوسط العام لتحديد نقاط الضعف باللون الأحمر.",
    architectureEn: "Regional theme heatmaps with variance-from-mean indicators flagging weak operational areas in red.",
    evaluation: "التحقق من العلاقة بين طول التقييم ومستوى الرضا (التقييمات الطويلة متوسطها 3.88 مقابل 4.25 للقصيرة لأن العميل يكتب بالتفصيل عند الشكوى).",
    evaluationEn: "Validated correlation between review length and rating (longer reviews average 3.88 vs. 4.25 for short reviews due to detailed complaints).",
    impact: "تمنح مدير العمليات وتجربة العميل قائمة أولويات فورية بأضعف 10 مواقع والمحور المسبب للشكوى في كل منها لتوجيه فرق التحسين.",
    impactEn: "Gives CX and operations leaders an immediate priority list of the 10 weakest venues and each venue's primary complaint driver.",
    challenges: "تحويل آراء العملاء النصية إلى مؤشرات كمية قابلة للمقارنة العادلة بين الفئات والمناطق.",
    challengesEn: "Converting unstructured customer feedback into quantitative metrics comparable across categories and regions.",
  },
  {
    slug: "ecommerce-profitability-delivery-analytics",
    title: "لوحة مبيعات المتجر الإلكتروني وأثر الخصومات والتوصيل",
    titleEn: "E-Commerce Profitability & Delivery Analytics Dashboard",
    category: "تجزئة وتجارة إلكترونية",
    categoryEn: "Retail & E-Commerce",
    accent: "coral",
    summary:
      "لوحة قيادة للمتاجر الإلكترونية تتابع صافي مبيعات 2.07M ر.س وصافي ربح 680.8K ر.س (نمو +23.9%) عبر 6,000 طلب، وتكشف للمدير التركيبات الترويجية الخاسرة وأثر تأخر التوصيل على تقييم العملاء.",
    summaryEn:
      "E-commerce executive dashboard tracking SAR 2.07M net sales and SAR 680.8K net profit (+23.9% growth) across 6,000 orders, exposing loss-making promotions and delivery delay impacts on ratings.",
    problem:
      "تآكل الأرباح في المواسم الترويجية نتيجة عروض خصم غير مدروسة، وارتفاع نسبة الإرجاع وتدني تقييم العملاء في بعض المناطق دون معرفة السبب اللوجستي.",
    problemEn:
      "Profit erosion during promotional seasons from uncalibrated discounts, paired with higher return rates and lower regional customer ratings.",
    approach:
      "ربط المبيعات الشهرية ومقارنة الفئات مع مصفوفة (الموسم × نسبة الخصم)، ودمج أداء قنوات البيع مع تحليل سرعة التوصيل ورضا العملاء جغرافياً.",
    approachEn:
      "Combined monthly sales and category comparisons with a Season × Discount profitability matrix, linking channels to delivery speed and regional ratings.",
    result:
      "اكتشاف أن خصم 40% في «الجمعة البيضاء» يسبب خسارة مباشرة بهامش (-4.3% عبر 134 طلباً)، وأن تأخر التوصيل لـ 5 أيام فأكثر (19.5% من الطلبات) يخفض تقييم العميل بمقدار -0.60 نقطة، مع تصدر تطبيق الجوال بـ 43.3% من المبيعات.",
    resultEn:
      "Identified that 40% White Friday discounts generated a -4.3% loss across 134 orders, deliveries taking 5+ days (19.5% of orders) reduced customer ratings by -0.60 points, and the mobile app led sales at 43.3%.",
    technologies: ["Power BI", "DAX", "E-Commerce Analytics", "Pricing & Promotions", "Logistics SLA"],
    github: "https://github.com/aymanyalshehri",
    demo: "#",
    imageUrl: "/ayman/ecommerce-sales-dashboard.jpg",
    metrics: [
      { value: "2.07M ر.س", valueEn: "SAR 2.07M", label: "صافي المبيعات (+23.5%)", labelEn: "Net Sales (+23.5%)" },
      { value: "680.8K ر.س", valueEn: "SAR 680.8K", label: "صافي الربح (32.8%)", labelEn: "Net Profit (32.8%)" },
      { value: "6,000", label: "إجمالي الطلبات", labelEn: "Total Orders" },
      { value: "4.11 / 5", label: "متوسط التقييم", labelEn: "Average Rating" },
    ],
    dataset: "بيانات متجر إلكتروني (2024–2025) تشمل 6,000 طلب لـ 2,224 عميلاً، الفئات الخمس، المواسم الترويجية، قنوات البيع، وأيام التوصيل.",
    datasetEn: "E-commerce dataset (2024–2025) covering 6,000 orders from 2,224 customers across 5 categories, promo seasons, channels, and delivery days.",
    preprocessing: "حساب صافي الهامش بعد الخصم وتكلفة المرتجعات (9.7%)، وتصنيف فترات التوصيل وربطها بتقييمات العملاء.",
    preprocessingEn: "Calculated net margin after discounts and 9.7% returns, bucketing delivery lead times against customer satisfaction.",
    architecture: "لوحة تنفيذية موحدة تجمع المؤشرات المالية واللوجستية والتسويقية في شاشة قرار واحدة.",
    architectureEn: "Unified single-screen executive dashboard integrating financial, promotional, and logistics KPIs.",
    evaluation: "مطابقة إجمالي الخصومات (243,166 ر.س أي 9.6% من قيمة الطلبات) والتحقق من أثر الخصم فوق 25% الذي يهبط بالهامش إلى 12.5%.",
    evaluationEn: "Reconciled SAR 243,166 in total discounts (9.6% of order value) and verified margin compression to 12.5% above 25% discount.",
    impact: "تساعد المدير التجاري على إيقاف خصومات 40% الخاسرة في المواسم، وتحسين شركات الشحن في المناطق التي يتجاوز توصيلها 5.5 أيام.",
    impactEn: "Helps commercial leaders eliminate loss-making 40% seasonal discounts and optimize couriers in regions exceeding 5.5-day delivery.",
    challenges: "الربط بين بيانات التسويق (المواسم والخصومات) وبيانات العمليات اللوجستية (أيام التوصيل والمرتجعات) في نموذج واحد.",
    challengesEn: "Unifying marketing campaign data (seasons & discounts) with logistics fulfillment metrics in one analytical model.",
  },
  {
    slug: "nwc-executive-sla-workorders-dashboard",
    title: "النظرة التنفيذية لأوامر العمل والالتزام بـ SLA — شركة المياه الوطنية",
    titleEn: "Executive Work Orders & SLA Compliance — NWC Dashboard",
    category: "إدارة مرافق وعمليات",
    categoryEn: "Facilities & Operations",
    accent: "teal",
    summary:
      "منظومة Power BI متكاملة من 5 صفحات (النظرة التنفيذية، أوامر العمل، الالتزام بـ SLA، طلبات الخدمة، ورضا العملاء) تتابع 16,028 أمر عمل و15,807 طلبات خدمة بنسبة التزام SLA بلغت 99.5%.",
    summaryEn:
      "5-page Power BI operations suite (Executive Overview, Work Orders, SLA Compliance, Service Requests, Customer Satisfaction) tracking 16,028 work orders and 15,807 service requests at 99.5% SLA compliance.",
    problem:
      "الحاجة إلى مراقبة فورية لحجم أوامر العمل المتزايد (+54.5% شهرياً) والتأكد من التزام وحدات الأعمال بمعايير SLA وعدم تراكم البلاغات المفتوحة.",
    problemEn:
      "Need for real-time oversight over surging work-order volume (+54.5% MoM) while maintaining strict SLA compliance across business units.",
    approach:
      "تصميم 5 صفحات مترابطة: (1) النظرة التنفيذية، (2) تحليل أوامر العمل والمباني النشطة (159 مبنى)، (3) مراقبة SLA والسجلات غير الملتزمة (75 سجلاً)، (4) طلبات الخدمة ومتوسط الإنجاز (11.3 ساعة)، (5) رضا العملاء عبر 5 مستويات تقييم.",
    approachEn:
      "Built 5 linked pages covering Executive Overview, 159 active facilities, SLA exception tracking (75 breaches), 11.3h average service resolution, and 5-tier customer satisfaction.",
    result:
      "تحقيق نسبة التزام SLA بلغت 99.5% (+3.8 نقطة عن الشهر السابق)، وإغلاق 91.4% من إجمالي أوامر العمل، وتحديد وحدة أعمال مكة كأعلى منطقة ضغط تشغيلي بـ 8,206 أوامر عمل تليها جدة بـ 3,694 أمراً.",
    resultEn:
      "Tracked 99.5% SLA compliance (+3.8 pts MoM) and 91.4% closure rate, identifying Makkah (8,206 orders) and Jeddah (3,694) as the highest operational workload clusters.",
    technologies: ["Power BI", "DAX", "SLA Compliance", "Work Order Management", "Customer Satisfaction"],
    github: "https://github.com/aymanyalshehri",
    demo: "#",
    imageUrl: "/ayman/nwc-executive-sla-dashboard.jpg",
    gallery: [
      "/ayman/nwc-executive-sla-dashboard.jpg",
      "/ayman/nwc-work-orders.jpg",
      "/ayman/nwc-sla-compliance.png",
      "/ayman/nwc-service-requests.jpg",
      "/ayman/nwc-customer-satisfaction.jpg",
    ],
    metrics: [
      { value: "99.5%", label: "الالتزام بـ SLA", labelEn: "SLA Compliance" },
      { value: "16,028", label: "إجمالي أوامر العمل", labelEn: "Total Work Orders" },
      { value: "91.4%", label: "معدل إغلاق الأوامر", labelEn: "Closure Rate" },
      { value: "94.6%", label: "نسبة رضا العملاء", labelEn: "Customer Satisfaction" },
      { value: "5 صفحات", valueEn: "5 Pages", label: "تحليلية متكاملة", labelEn: "Integrated Pages" },
    ],
    dataset: "سجلات أوامر العمل وطلبات الخدمة وتقييمات العملاء (6,652 تقييماً) موزعة شهرياً وحسب وحدات الأعمال.",
    datasetEn: "Monthly work orders, service requests, and 6,652 customer satisfaction surveys segmented by business unit.",
    preprocessing: "احتساب مدد الاستجابة والإغلاق ومقارنتها بمعيار SLA المستهدف (90%)، وتصنيف التقييمات إلى راضين ومحايدين وغير راضين.",
    preprocessingEn: "Calculated response/closure durations against the 90% SLA benchmark and grouped surveys into satisfied, neutral, and dissatisfied tiers.",
    architecture: "تصميم تنفيذي نظيف بشريط تنقل جانبي ومؤشرات مقارنة شهرية (MoM) تبرز نسب النمو والتحسن بوضوح.",
    architectureEn: "Clean executive layout with sidebar navigation and month-over-month (MoM) delta indicators.",
    evaluation: "مطابقة أعداد الراضين (6,296 عميلاً أي 94.6%) وغير الراضين (252 عميلاً أي 3.8%) مع إجمالي التقييمات.",
    evaluationEn: "Reconciled 6,296 satisfied (94.6%) and 252 dissatisfied (3.8%) responses against total survey volume.",
    impact: "تمكّن مدير العمليات من إعادة توزيع الفرق الميدانية نحو وحدات الأعمال الأعلى كثافة في أوامر العمل، والحفاظ على مستوى SLA فوق 99%.",
    impactEn: "Enables operations directors to rebalance field crews toward peak-demand units while sustaining >99% SLA compliance.",
    challenges: "مواكبة الارتفاع القياسي في أوامر العمل (+54.5%) وطلبات الخدمة (+32.2%) مع الحفاظ على سرعة الإغلاق وجودة الخدمة.",
    challengesEn: "Monitoring rapid workload growth (+54.5% work orders, +32.2% service requests) without sacrificing resolution speed.",
  },
  {
    slug: "hotel-tourism-performance-analytics-dashboard",
    title: "لوحة تحليل أداء الفنادق والسياحة",
    titleEn: "Hotel & Tourism Performance Analytics Dashboard",
    category: "فنادق وسياحة",
    categoryEn: "Hotels & Tourism",
    accent: "amber",
    summary:
      "لوحة تفاعلية تنفيذية متكاملة لقطاع الفنادق والسياحة، تتابع مؤشرات وأرباح 108 فنادق عبر الدول العربية بإجمالي إيرادات 25.77 مليار ر.س، وتفصّل الحجوزات ونسب الإلغاء والتقييمات والأداء الشهري والموسمية.",
    summaryEn:
      "3-page hospitality analytics suite tracking 108 hotels across 12 Arab countries with SAR 25.77B in room revenue, detailing bookings, cancellations, guest ratings, and seasonality.",
    problem:
      "صعوبة تتبع حركة الحجوزات والقدرة الاستيعابية وتفاوت الإشغال ومعدلات الإلغاء عبر 108 فنادق موزعة في عدة دول عربية، مع الحاجة لربط التقييمات برضا النزلاء وحساب العائد لكل غرفة متاحة (RevPAR).",
    problemEn:
      "Difficulty tracking occupancy, cancellations, RevPAR, and guest satisfaction across 108 hotels operating in multiple Arab markets.",
    approach:
      "تصميم لوحة قيادة في Power BI مقسمة إلى 3 صفحات تخصصية: النظرة العامة والمؤشرات التنفيذية الرئيسية، الحجوزات والتقييمات والولاء، والأداء الشهري والمقارنات السنوية، مع نمذجة العلاقات لحساب التكاليف التشغيلية والأرباح الصافية.",
    approachEn:
      "Structured into 3 specialized Power BI pages: Executive KPIs, Bookings & Guest Loyalty, and Monthly/Annual Trends with full operating cost and net profit modeling.",
    result:
      "رصد إيرادات غرف بلغت 25.77 مليار ر.س وصافي ربح تشغيلي 9.77 مليار ر.س بهامش 37.9%، ومتابعة 51.6 مليون ليلة مباعة بنسبة إشغال 58.8% ومتوسط سعر ليلة 499.4 ر.س، ومتوسط تقييم 4.07 من 5، وتحليل قنوات الحجز (Booking بنسبة 32.2%) ومعدل إلغاء 12.4% عبر 12 دولة عربية.",
    resultEn:
      "Tracked SAR 25.77B room revenue, SAR 9.77B net operating profit (37.9% margin), 51.6M room nights sold at 58.8% occupancy (SAR 499.4 ADR), 4.07/5 rating, and 12.4% cancellation rate.",
    technologies: ["Power BI", "DAX", "Data Modeling", "Hospitality Analytics", "Revenue Management", "ETL"],
    github: "https://github.com/aymanyalshehri",
    demo: "#",
    imageUrl: "/ayman/hotel-tourism-analytics-overview.jpg",
    gallery: [
      "/ayman/hotel-tourism-analytics-overview.jpg",
      "/ayman/hotel-tourism-analytics-bookings.jpg",
      "/ayman/hotel-tourism-analytics-monthly.jpg",
    ],
    metrics: [
      { value: "25.77B ر.س", valueEn: "SAR 25.77B", label: "إيرادات الغرف", labelEn: "Room Revenue" },
      { value: "9.77B ر.س", valueEn: "SAR 9.77B", label: "صافي الأرباح التشغيلية", labelEn: "Net Operating Profit" },
      { value: "37.9%", label: "هامش الربح", labelEn: "Profit Margin" },
      { value: "108", label: "فندقاً في الدول العربية", labelEn: "Hotels Tracked" },
      { value: "58.8%", label: "نسبة الإشغال", labelEn: "Occupancy Rate" },
      { value: "4.07 / 5", label: "متوسط التقييم العام", labelEn: "Average Guest Rating" },
    ],
    dataset:
      "بيانات تشغيلية ومالية شاملة لـ 108 فنادق موزعة عبر 12 دولة عربية، تغطي سجلات الحجز، الليالي المتاحة والمباعة، فئات الفنادق (اقتصادي، متوسط، فاخر)، قنوات التوزيع، وتكاليف التشغيل وتفاصيل تقييمات النزلاء.",
    datasetEn:
      "Financial and operational dataset for 108 hotels across 12 Arab countries covering bookings, room nights, hotel tiers, distribution channels, operating costs, and guest reviews.",
    preprocessing:
      "معالجة وتطهير سجلات الحجز عبر Power Query، توحيد العملات للريال السعودي، واستحداث مقاييس DAX لحساب RevPAR، نسب الإلغاء، ومتوسط قيمة الحجز، وتوزيع إيرادات الغرف.",
    preprocessingEn:
      "Standardized currencies to SAR in Power Query and built DAX measures for RevPAR, cancellation rates, ADR, and revenue share.",
    architecture:
      "نموذج تحليلي متعدد الأبعاد يربط جداول الفنادق والحجوزات والنزلاء بالتقويم الزمني، مدعوم بأزرار تنقل ديناميكية وفلاتر تفاعلية للدول والسنوات والفئات.",
    architectureEn:
      "Multidimensional star model connecting hotels, bookings, guests, and calendar tables with dynamic page navigation and slicers.",
    evaluation:
      "مطابقة إجمالي الإيرادات وتكاليف التشغيل والأرباح مع الدفاتر المالية المجمعة، والتحقق من حسابات RevPAR ونسب الإشغال الفعلية والموسمية.",
    evaluationEn:
      "Reconciled room revenue, operating costs, and RevPAR calculations against consolidated financial totals.",
    impact:
      "تمكين قيادات قطاع الضيافة من اتخاذ قرارات تسعير ديناميكية، والحد من قنوات الحجز ذات الإلغاء المرتفع، ورفع كفاءة استغلال الطاقة الفندقية.",
    impactEn:
      "Empowers hospitality executives to optimize dynamic pricing, reduce high-cancellation booking channels, and boost occupancy.",
    challenges:
      "تعدد قنوات الحجز واختلاف العملات ومواسم السياحة بين مختلف الدول العربية، وتوحيد معايير تصنيف شكاوى النزلاء.",
    challengesEn:
      "Normalizing multi-currency booking channels, varied regional tourism seasons, and guest feedback categories.",
  },
  {
    slug: "facilities-management-executive-dashboard",
    title: "لوحة الأداء التنفيذي لإدارة المرافق",
    titleEn: "Facilities Management Executive Dashboard",
    category: "إدارة مرافق وعمليات",
    categoryEn: "Facilities & Operations",
    accent: "violet",
    summary:
      "لوحة قيادة تنفيذية شاملة لإدارة المرافق والصيانة ومشاريع التطوير، تغطي 31,472 وحدة سكنية مدارة وتتابع 8,010 أوامر صيانة واستثمارات تطويرية بقيمة 6.48 مليار دولار بنسبة التزام بالمواعيد 83%.",
    summaryEn:
      "Executive facilities and capital projects command center covering 31,472 managed residential units, 8,010 maintenance orders, and $6.48B in development investments at 83% on-time compliance.",
    problem:
      "صعوبة تتبع أوامر الصيانة المتراكمة وحجم الضغط التشغيلي ومعدلات الإنجاز عبر آلاف الوحدات السكنية، مع غياب الربط بين عمليات الصيانة الدورية وخريطة نضج الاستثمارات الرأسمالية ومشاريع التطوير.",
    problemEn:
      "Fragmented visibility across maintenance backlogs, operational load per unit, and long-term capital development project maturity.",
    approach:
      "بناء لوحة تحكم تنفيذية في Power BI تدمج بين مركز عمليات الصيانة ومحفظة مشاريع التطوير، مع مؤشرات للالتزام بالمواعيد، والضغط التشغيلي لكل 10 آلاف وحدة، ومراحل نضج الاستثمارات الرأسمالية ونسب الإنجاز المرجح.",
    approachEn:
      "Integrated maintenance operations and capital project portfolios into one Power BI executive view with on-time KPIs, workload per 10K units, and investment-weighted progress.",
    result:
      "إدارة 31,472 وحدة سكنية مدارة (+23.6% YoY)، وإنجاز 7,867 أمر صيانة (+33.1% YoY) وتقليص الأوامر المفتوحة إلى 507 أوامر (-13.9%) بنسبة التزام بالموعد بلغت 83.0%، مع متابعة 15 مشروع تطوير باستثمارات 6.48 مليار دولار وإنجاز مرجح 48.2%.",
    resultEn:
      "Tracked 31,472 managed units (+23.6% YoY), 7,867 completed orders (+33.1% YoY), reduced backlog to 507 open orders (-13.9%) at 83.0% on-time delivery, and monitored 15 capital projects ($6.48B, 48.2% weighted progress).",
    technologies: ["Power BI", "DAX", "Facilities Intelligence", "Maintenance Operations", "Capital Investment", "KPI Analytics"],
    github: "https://github.com/aymanyalshehri",
    demo: "#",
    imageUrl: "/ayman/facilities-management-dashboard.jpg",
    metrics: [
      { value: "31,472", label: "وحدة سكنية مدارة", labelEn: "Managed Units" },
      { value: "8,010", label: "أوامر صيانة جديدة", labelEn: "New Work Orders" },
      { value: "7,867", label: "أوامر صيانة منجزة", labelEn: "Completed Orders" },
      { value: "83.0%", label: "الالتزام بموعد الصيانة", labelEn: "On-Time SLA" },
      { value: "$6.48B", label: "استثمارات التطوير", labelEn: "Capital Investments" },
      { value: "48.2%", label: "الإنجاز المرجح بالاستثمار", labelEn: "Weighted Progress" },
    ],
    dataset:
      "بيانات نظم إدارة الصيانة المحوسبة (CMMS) وسجلات محفظة مشاريع التطوير الرأسمالية: أوامر العمل، أوقات الاستجابة، تصنيفات الوحدات السكنية، جداول الصرف، ونسب إنجاز المشاريع.",
    datasetEn:
      "CMMS maintenance logs and capital development portfolio records including work orders, response times, unit classifications, budgets, and completion rates.",
    preprocessing:
      "تنظيف تواريخ البلاغات وأوقات الإغلاق، واحتساب معدل الأوامر المفتوحة لكل 10 آلاف وحدة، وبناء نماذج أوزان نسبية لنضج الاستثمار الرأسمالي عبر مختلف المراحل.",
    preprocessingEn:
      "Cleaned ticket timestamps, calculated open-order intensity per 10K units, and modeled investment-weighted project maturity.",
    architecture:
      "نموذج تحليلي تنفيذي يربط عمليات الصيانة التشغيلية ببوصلة الجودة وخريطة نضج المشاريع مع فلاتر زمنية سنوية وربع سنوية (Quarterly).",
    architectureEn:
      "Executive analytical model linking daily maintenance KPIs with capital project maturity maps across yearly and quarterly slicers.",
    evaluation:
      "مقارنة مؤشرات النمو السنوي (YoY) ومطابقة أوامر الصيانة المنفذة مع سجلات الإشغال الميداني واختبار تفاعلية مؤشرات الضغط التشغيلي.",
    evaluationEn:
      "Validated YoY growth rates and reconciled completed maintenance orders against occupancy records.",
    impact:
      "توفير مركز قيادة استباقي للإدارة التنفيذية لتقليل فجوة مواعيد الصيانة، ترشيد تكاليف التشغيل، وضمان تقدم مشاريع التطوير وفق الميزانيات المعتمدة.",
    impactEn:
      "Provides leadership with a proactive command center to close SLA gaps, control operating costs, and keep capital projects on budget.",
    challenges:
      "الموازنة بين سرعة إغلاق البلاغات وجودة المعالجة، وربط المشاريع الرأسمالية طويلة المدى مع عمليات الصيانة اليومية في واجهة واحدة موحدة.",
    challengesEn:
      "Unifying long-horizon capital investments and daily maintenance operations into one coherent executive view.",
  },
  {
    slug: "saudi-arabia-weather-dashboard",
    title: "لوحة بيانات الطقس والمناخ في المملكة",
    titleEn: "Saudi Arabia Weather & Climate Dashboard",
    category: "الطقس",
    categoryEn: "Weather & Climate",
    accent: "teal",
    summary:
      "لوحة Power BI مترابطة من أربع صفحات تحليلية، تتابع مؤشرات الطقس عبر 12 منطقة في المملكة و6 سنوات (2021–2026)، مع فلاتر تفاعلية للسنة والشهر والمنطقة.",
    summaryEn:
      "4-page interactive Power BI climate suite tracking weather indicators across 12 Saudi regions over 6 years (2021–2026) with dynamic year, month, and city slicers.",
    problem:
      "تشتت السجلات المناخية وصعوبة مقارنة التغيرات الجوية ومعدلات الأمطار والرطوبة وسرعة الرياح عبر مناطق المملكة المتسعة على مدار سنوات متعددة.",
    problemEn:
      "Scattered meteorological records made multi-year comparisons of temperature, rainfall, humidity, and wind speed across Saudi regions difficult.",
    approach:
      "بناء نموذج تحليلي متعدد الأبعاد في Power BI يربط 12 منطقة رئيسية على مدى 6 سنوات وتوزيع التحليل عبر 4 صفحات تخصصية: نظرة عامة ومقارنة المناطق، تحليل درجات الحرارة، تحليل الأمطار، ومؤشرات الرطوبة والرياح مع أدوات تفاعلية للمقارنة والفلترة.",
    approachEn:
      "Built a 4-page multidimensional Power BI model covering Regional Overview, Temperature Analysis, Rainfall Patterns, and Humidity & Wind Speed.",
    result:
      "إتاحة مقارنة فورية بين المناطق؛ حيث تُظهر اللوحة مكة المكرمة بأعلى متوسط حرارة (31.1°م) وأبها بأدنى متوسط (17.0°م)، وتحديد أبها كأعلى المناطق هطولاً للأمطار بإجمالي 6,809 ملم، ومتوسط سرعة رياح 13.12 كم/س على مستوى المملكة.",
    resultEn:
      "Enabled instant regional comparisons: Makkah averaged highest temperature (31.1°C), Abha lowest (17.0°C) and highest cumulative rainfall (6,809 mm), with a kingdom-wide 13.12 km/h average wind speed.",
    technologies: ["Power BI", "Power Query", "DAX", "Data Modeling", "Weather Analytics"],
    github: "https://github.com/aymanyalshehri",
    demo: "#",
    imageUrl: "/ayman/03_الملخص_العام_للطقس_ومقارنة_المدن.png",
    gallery: [
      "/ayman/03_الملخص_العام_للطقس_ومقارنة_المدن.png",
      "/ayman/04_تحليل_درجات_الحرارة.png",
      "/ayman/05_تحليل_هطول_الأمطار.png",
      "/ayman/06_تحليل_الرطوبة_والرياح.png",
    ],
    metrics: [
      { value: "12", label: "منطقة مشمولة", labelEn: "Regions Covered" },
      { value: "2021–2026", label: "الفترة المعروضة", labelEn: "Time Span" },
      { value: "25.44°م", valueEn: "25.44°C", label: "متوسط الحرارة", labelEn: "Avg Temperature" },
      { value: "6,809 ملم", valueEn: "6,809 mm", label: "إجمالي الأمطار", labelEn: "Total Rainfall" },
      { value: "13.12 كم/س", valueEn: "13.12 km/h", label: "متوسط سرعة الرياح", labelEn: "Avg Wind Speed" },
      { value: "4", label: "صفحات تحليلية", labelEn: "Report Pages" },
    ],
    dataset:
      "بيانات أرصاد ومناخ ممتدة على مدار 6 سنوات لـ12 منطقة رئيسية في المملكة تشمل درجات الحرارة العظمى والصغرى، معدلات الهطول، الرطوبة، وسرعات الرياح.",
    datasetEn:
      "6-year meteorological dataset across 12 major Saudi regions covering min/max temperatures, precipitation, humidity, and wind speeds.",
    preprocessing:
      "تنظيف ومعالجة البيانات عبر Power Query، توحيد المقاييس الزمنية، واستحداث جداول التقويم والجغرافيا للربط الفعال.",
    preprocessingEn:
      "Cleaned weather records in Power Query, normalized time granularities, and built dedicated Date and Geography dimensions.",
    architecture:
      "نموذج نجمي (Star Schema) في Power BI مع مقاييس DAX لحساب المتوسطات الوزنية ومعدلات الهطول التراكمية ومقارنات المناطق.",
    architectureEn:
      "Power BI Star Schema with DAX measures for weighted averages, cumulative precipitation, and cross-region benchmarks.",
    evaluation:
      "مطابقة أرقام اللوحة مع المجاميع التاريخية واختبار تفاعلية الفلاتر عبر 4 صفحات متصلة.",
    evaluationEn:
      "Verified dashboard figures against historical totals and tested cross-page filter synchronization.",
    impact:
      "توفير رؤية موحدة وسريعة تخدم التخطيط الزراعي واللوجستي والبيئي في مناطق المملكة المختلفة.",
    impactEn:
      "Delivers a unified climate view supporting agricultural, logistics, and environmental planning across Saudi regions.",
    challenges:
      "التعامل مع الفروق الكبيرة بين درجات حرارة المناطق الساحلية والجبلية وتوحيد مقاييس الرسم لتسهيل المقارنة المباشرة.",
    challengesEn:
      "Balancing chart scales across sharply contrasting coastal, desert, and highland climates for clear visual comparison.",
  },
  {
    slug: "retail-sales-operations-dashboard",
    title: "لوحة مبيعات وعمليات التجزئة",
    titleEn: "Retail Sales & Operations Dashboard",
    category: "تجزئة وتجارة إلكترونية",
    categoryEn: "Retail & E-Commerce",
    accent: "violet",
    summary:
      "لوحة أداء مبيعات التجزئة تتابع الإيرادات والربحية والعملاء والطلبات، وتتيح المقارنة بين المناطق والفئات والسنوات لدعم خطط التوسع والتشغيل.",
    summaryEn:
      "Retail performance dashboard tracking $2.30M in sales, 12.47% profit margin, 5,009 orders, and 793 customers across regions, categories, and years.",
    problem:
      "الحاجة لربط مبيعات التجزئة بحجم الأرباح الصافية وتصنيف المنتجات والفروع الأكثر ربحية لتجنب التركيز على المنتجات ذات الهامش المنخفض.",
    problemEn:
      "Need to connect retail sales volume directly to net profitability to avoid over-investing in low-margin products.",
    approach:
      "بناء لوحة قياس تشغيلية ومالية في Power BI تتضمن تحليلات هوامش الربح لكل فئة وسلوك شراء العملاء وتوزيع الطلبات جغرافياً.",
    approachEn:
      "Built an operational and financial Power BI dashboard featuring category profit margins, customer purchase behavior, and regional order distribution.",
    result:
      "تتبّع دقيق لإجمالي مبيعات بلغ نحو 2.30 مليون دولار و5,009 طلبات لـ793 عميلاً بهامش ربح 12.47%، مع إبراز فئة الهواتف كالمتصدرة للإيرادات.",
    resultEn:
      "Tracked $2.30M in revenue and 5,009 orders across 793 customers at a 12.47% profit margin, highlighting Phones as the top revenue category.",
    technologies: ["Power BI", "DAX", "Power Query", "Retail Operations", "Financial Modeling"],
    github: "https://github.com/aymanyalshehri",
    demo: "#",
    imageUrl: "/ayman/07_لوحة_Retail_Sales__amp__Operations_Dashb.png",
    metrics: [
      { value: "$2.30M", label: "إجمالي المبيعات", labelEn: "Total Sales" },
      { value: "12.47%", label: "هامش الربح", labelEn: "Profit Margin" },
      { value: "5,009", label: "الطلبات", labelEn: "Orders" },
      { value: "793", label: "العملاء", labelEn: "Customers" },
    ],
    dataset: "سجلات مبيعات التجزئة متضمنة المنتجات، تكلفة البضاعة، أسعار البيع، بيانات العملاء، والمناطق.",
    datasetEn: "Retail transaction records including products, COGS, selling prices, customers, and territories.",
    preprocessing: "تجهيز بيانات المعاملات، استبعاد التكرارات، واستخراج صافي الهوامش ومعدلات تكرار الشراء.",
    preprocessingEn: "Deduplicated order lines and calculated net margins and repeat purchase rates.",
    architecture: "نموذج علاقات يربط جدول المبيعات بجداول المنتجات والعملاء والمناطق مع مقاييس DAX متقدمة.",
    architectureEn: "Relational Power BI model connecting sales facts to product, customer, and geography dimensions.",
    evaluation: "التحقق من صحة نسب هوامش الربح وربط إجمالي المبيعات مع دفاتر الحسابات التشغيلية.",
    evaluationEn: "Verified margin percentages and reconciled gross sales totals with operational ledgers.",
    impact: "تمكين إدارة المبيعات من تعديل استراتيجيات التسعير ودعم المنتجات ذات الهامش المرتفع.",
    impactEn: "Enables sales teams to refine pricing strategies and prioritize higher-margin product lines.",
    challenges: "فصل التكاليف التشغيلية عن تكلفة البضاعة لحساب الهامش الحقيقي بدقة.",
    challengesEn: "Separating operating expenses from COGS to report accurate net profitability.",
  },
  {
    slug: "hr-workforce-analytics-dashboard",
    title: "لوحة معلومات الموارد البشرية",
    titleEn: "HR Workforce Analytics Dashboard",
    category: "موارد بشرية",
    categoryEn: "Human Resources",
    accent: "amber",
    summary:
      "لوحة مؤشرات للقوى العاملة تساعد على فهم توزيع الموظفين والأقسام وقنوات التوظيف ومستويات الأداء والرضا الوظيفي لدعم استراتيجية الموارد البشرية.",
    summaryEn:
      "Workforce KPI dashboard analyzing 311 employees across departments, recruitment channels, performance ratings, and satisfaction to support HR strategy.",
    problem:
      "عدم وضوح مؤشرات الأداء والتركيبة السكانية للقوى العاملة ومعدلات النشاط وتأثير قنوات الاستقطاب على كفاءة الموظفين.",
    problemEn:
      "Limited visibility into workforce demographics, active headcount ratios, and hiring channel effectiveness.",
    approach:
      "تصميم لوحة HR شاملة في Power BI تحلل بيانات 311 موظفاً وتصنفهم حسب النوع والقسم والتقييم وقنوات التوظيف والرضا الوظيفي.",
    approachEn:
      "Designed a comprehensive HR Power BI dashboard segmenting 311 employees by department, gender, performance tier, recruitment source, and satisfaction.",
    result:
      "عرض شامل لـ311 موظفاً بنسبة نشاط 67% وتوزيع متوازن (57% موظفات، 43% موظفون)، ورصد تقييم Fully Meets الأعلى بـ243 موظفاً مع قياس مصادر التوظيف الأكثر فاعلية.",
    resultEn:
      "Visualized 311 employees (67% active, 57% female / 43% male), with 243 rated Fully Meets, identifying the highest-performing recruitment channels.",
    technologies: ["Power BI", "DAX", "HR Analytics", "Workforce Planning", "Data Storytelling"],
    github: "https://github.com/aymanyalshehri",
    demo: "#",
    imageUrl: "/ayman/08_لوحة_HR_Dashboard.png",
    metrics: [
      { value: "311", label: "إجمالي الموظفين", labelEn: "Total Employees" },
      { value: "67%", label: "نسبة النشاط", labelEn: "Active Rate" },
      { value: "43%", label: "موظفون", labelEn: "Male" },
      { value: "57%", label: "موظفات", labelEn: "Female" },
      { value: "243", label: "تقييم Fully Meets", labelEn: "Fully Meets Rating" },
    ],
    dataset: "بيانات شؤون الموظفين بما في ذلك التقييمات السنوية، قنوات التوظيف، الأقسام، وحالات الدوام.",
    datasetEn: "HR records including annual performance reviews, recruitment channels, departments, and employment status.",
    preprocessing: "تأمين سرية البيانات الشخصية، تصنيف فئات الأداء، وحساب نسب النشاط والرضا.",
    preprocessingEn: "Anonymized personal identifiers, grouped performance bands, and calculated active/satisfaction ratios.",
    architecture: "لوحة موحدة تفاعلية مع فلاتر للمناطق والأقسام وسنوات الخدمة.",
    architectureEn: "Interactive single-view HR dashboard with department, region, and tenure filters.",
    evaluation: "مراجعة شجرة التوزيع الإداري والتحقق من انسجام تقييمات الأداء مع معايير المنشأة.",
    evaluationEn: "Validated organizational hierarchy rollups and performance tier distributions.",
    impact: "تزويد إدارة الموارد البشرية برؤية استباقية لدعم برامج التطوير والتأهيل والاستبقاء.",
    impactEn: "Equips HR leadership with clear metrics to guide talent development, hiring allocation, and retention.",
    challenges: "تحديد مؤشرات موحدة للرضا الوظيفي عبر مختلف المستويات الإدارية.",
    challengesEn: "Standardizing satisfaction benchmarks across diverse departments and seniority levels.",
  },
  {
    slug: "sales-profit-analytics-dashboard",
    title: "لوحة تحليل المبيعات والأرباح",
    titleEn: "Sales & Profit Analytics Dashboard",
    category: "تحليل مبيعات",
    categoryEn: "Sales Analytics",
    accent: "teal",
    summary:
      "لوحة تفاعلية تربط أداء المبيعات بالأرباح والفئات وشرائح العملاء، مع عرض التغيّر الشهري خلال الفترة المعروضة لاكتشاف مصادر القيمة.",
    summaryEn:
      "Interactive financial sales dashboard tracking $14.92M in revenue and $1.52M profit across 8,399 orders, uncovering peak profit periods and high-value customer segments.",
    problem:
      "صعوبة رصد أشهر الذروة ومطابقة الأرباح مع شرائح العملاء لمعرفة ما إذا كان نمو المبيعات يترجم إلى نمو حقيقي في صافي الأرباح.",
    problemEn:
      "Difficulty distinguishing top-line revenue spikes from genuine bottom-line profit growth across customer segments.",
    approach:
      "بناء نموذج تحليلي مالي متقدم يربط إجمالي المبيعات، إجمالي الأرباح، متوسط سعر الوحدة، والطلبات بفئات المنتجات والمناطق.",
    approachEn:
      "Built a financial Power BI semantic model linking total sales, net profit, average unit price, and order counts across categories and regions.",
    result:
      "متابعة مبيعات بنحو 14.92 مليون دولار وصافي ربح 1.52 مليون دولار عبر 8,399 طلباً بمتوسط سعر وحدة 89.33 دولار مع كشف فترات الربح القياسية.",
    resultEn:
      "Monitored $14.92M in sales and $1.52M net profit across 8,399 orders ($89.33 avg unit price), pinpointing peak profit months.",
    technologies: ["Power BI", "DAX", "Financial Analysis", "Time Intelligence", "Sales Metrics"],
    github: "https://github.com/aymanyalshehri",
    demo: "#",
    imageUrl: "/ayman/09_لوحة_Sales__amp__Profit_Analytics.png",
    metrics: [
      { value: "$14.92M", label: "إجمالي المبيعات", labelEn: "Total Sales" },
      { value: "$1.52M", label: "إجمالي الربح", labelEn: "Total Profit" },
      { value: "$89.33", label: "متوسط سعر الوحدة", labelEn: "Avg Unit Price" },
      { value: "8,399", label: "الطلبات", labelEn: "Total Orders" },
    ],
    dataset: "مجموعة بيانات تجارية تغطي آلاف المعاملات وسجلات التسعير والتكاليف وهوامش الأرباح.",
    datasetEn: "Commercial sales dataset covering thousands of orders, pricing tiers, unit costs, and margins.",
    preprocessing: "حساب التكاليف المتغيرة وتجميع الإيرادات شهرياً وضبط تواريخ الفواتير والعملات.",
    preprocessingEn: "Computed variable costs, aggregated monthly revenue, and standardized invoice dates.",
    architecture: "Semantic model في Power BI يضم مقاييس Time Intelligence لحساب النمو السنوي والشهري.",
    architectureEn: "Power BI semantic model powered by DAX Time Intelligence for MoM and YoY growth tracking.",
    evaluation: "مطابقة إجمالي الأرباح مع تقارير الإغلاق المالي للتحقق من سلامة المعادلات.",
    evaluationEn: "Reconciled profit totals against financial closing summaries to verify DAX formulas.",
    impact: "دعم القرارات الاستثمارية في الفئات الأكثر درّاً للأرباح وتعديل سياسات الخصومات.",
    impactEn: "Supports capital allocation toward the highest-margin product categories and smarter discounting.",
    challenges: "توحيد أسعار المنتجات ذات المتغيرات المتعددة لحساب متوسط سعر وحدة عادل.",
    challengesEn: "Normalizing multi-variant product pricing to compute an accurate average unit price.",
  },
  {
    slug: "digital-ad-performance-dashboard",
    title: "لوحة أداء الإعلانات الرقمية",
    titleEn: "Digital Ad Performance Dashboard",
    category: "إعلانات رقمية",
    categoryEn: "Digital Advertising",
    accent: "coral",
    summary:
      "لوحة تسويق رقمي تجمع نتائج أربع منصات إعلانية وتقارن بين التحويلات والعائد على الإنفاق الإعلاني (ROAS) والفئات المستهدفة.",
    summaryEn:
      "Multi-channel marketing dashboard unifying 4 ad platforms to compare $249K conversion value, 896 conversions, 30.43% conversion rate, and 4.91x ROAS.",
    problem:
      "تشتت نتائج الحملات عبر المنصات الإعلانية وصعوبة معرفة القنوات الأكثر ربحية وتحديد الجمهور المستهدف الأمثل للحملات القادمة.",
    problemEn:
      "Fragmented ad platform reporting made it hard to identify the highest-ROAS channels and best-converting audience segments.",
    approach:
      "دمج بيانات الحملات من 4 منصات في تقرير موحد، وحساب مؤشرات التحويل ومعدلات العائد على الإنفاق الإعلاني وفئات المنتجات والجمهور.",
    approachEn:
      "Consolidated 4 ad platforms into one unified report tracking conversions, ROAS, audience demographics, and campaign ROI.",
    result:
      "قياس 896 تحويلاً بقيمة 249 ألف دولار مع عائد إنفاق إعلاني ROAS بلغ 4.91x ومعدل تحويل قياسي 30.43%، مما مكّن الفريق من إعادة توزيع الميزانية بذكاء.",
    resultEn:
      "Measured 896 conversions worth $249K at 4.91x ROAS and 30.43% conversion rate, enabling data-driven budget reallocation.",
    technologies: ["Power BI", "Marketing Analytics", "ROAS Modeling", "Conversion Optimization"],
    github: "https://github.com/aymanyalshehri",
    demo: "#",
    imageUrl: "/ayman/10_لوحة_Digital_Ad_Performance_Dashboard_20.png",
    metrics: [
      { value: "$249K", label: "قيمة التحويلات", labelEn: "Conversion Value" },
      { value: "896", label: "إجمالي التحويلات", labelEn: "Total Conversions" },
      { value: "30.43%", label: "معدل التحويل", labelEn: "Conversion Rate" },
      { value: "4.91x", label: "عائد الإنفاق ROAS", labelEn: "ROAS" },
    ],
    dataset: "بيانات حملات إعلانية تشمل النقرات، الظهور، الميزانيات، التحويلات، والفئات العمرية والجغرافية.",
    datasetEn: "Ad campaign dataset covering impressions, clicks, spend, conversions, and demographic segments.",
    preprocessing: "توحيد تسميات الحملات ومطابقة مفاهيم التحويل بين المنصات المختلفة.",
    preprocessingEn: "Standardized campaign naming conventions and aligned conversion definitions across platforms.",
    architecture: "لوحة قيادة تفاعلية بمؤشرات ديناميكية للمقارنة بين المنصات الإعلانية.",
    architectureEn: "Interactive cross-platform marketing dashboard with dynamic channel comparison slicers.",
    evaluation: "التأكد من دقة حساب ROAS ومعدل التحويل وفق المعايير التسويقية العالمية.",
    evaluationEn: "Verified ROAS and conversion rate formulas against standard digital marketing benchmarks.",
    impact: "تحسين كفاءة الإنفاق الإعلاني وتوجيه الميزانيات للقنوات ذات أعلى عائد استثماري.",
    impactEn: "Improves ad spend efficiency by shifting budgets toward top-ROAS channels.",
    challenges: "اختلاف نوافذ الإسناد (Attribution Windows) بين المنصات الإعلانية وضبطها في نموذج موحد.",
    challengesEn: "Reconciling differing attribution windows across ad networks into a consistent reporting model.",
  },
  {
    slug: "king-khalid-hospital-operations-dashboard",
    title: "لوحة تحكم العمليات والبلاغات — مستشفى الملك خالد",
    titleEn: "Hospital Operations & Incident Response — King Khalid Hospital",
    category: "قطاع صحي",
    categoryEn: "Healthcare Operations",
    accent: "pink",
    summary:
      "لوحة متابعة تشغيلية فورية للبلاغات والمكالمات وأزمنة الاستجابة وحالة كاميرات المراقبة في مباني المستشفى لدعم السلامة وإدارة الحوادث.",
    summaryEn:
      "Real-time hospital command-center dashboard tracking 121 incident reports (97.5% closure), 248 emergency calls, 04:32 average response time, and CCTV camera readiness.",
    problem:
      "الحاجة إلى غرفة تحكم ومتابعة تشغيلية ترصد البلاغات الواردة وزمن استجابة الفرق الأمنية والصيانة وجاهزية الكاميرات في المنشأة الصحية.",
    problemEn:
      "Need for a centralized operational view monitoring incoming incidents, security/maintenance response times, and camera uptime across hospital buildings.",
    approach:
      "تطوير لوحة تحكم عمليات في Power BI تربط بيانات المكالمات، سجلات البلاغات، المباني والأقسام، وحالة إغلاق الحوادث مع قياس سرعة التدخل.",
    approachEn:
      "Developed a Power BI command dashboard linking call logs, incident tickets, hospital zones, closure status, and response SLAs.",
    result:
      "متابعة 121 بلاغاً منها 118 بلاغاً مغلقاً بنسبة نجاح 97.5%، وتسجيل متوسط زمن استجابة قياسي 04:32 دقيقة ورصد 248 مكالمة لتحديد الأولويات التشغيلية.",
    resultEn:
      "Tracked 121 incidents with 118 closed (97.5% resolution), recorded a 04:32 average response time, and analyzed 248 calls to prioritize dispatch.",
    technologies: ["Power BI", "Healthcare Operations", "Incident Response", "Safety Analytics"],
    github: "https://github.com/aymanyalshehri",
    demo: "#",
    imageUrl: "/ayman/11_لوحة_تحكم_العمليات_والبلاغات_-_مستشفى_ال.png",
    metrics: [
      { value: "121", label: "إجمالي البلاغات", labelEn: "Total Incidents" },
      { value: "118", label: "بلاغات مغلقة", labelEn: "Closed Incidents" },
      { value: "04:32", label: "متوسط الاستجابة", labelEn: "Avg Response Time" },
      { value: "248", label: "إجمالي المكالمات", labelEn: "Total Calls" },
    ],
    dataset: "سجلات مركز القيادة والتحكم بالمستشفى تشمل أوقات المكالمات، أنواع الحوادث، مواقع المباني، وأزمنة الإغلاق.",
    datasetEn: "Hospital command center logs including call timestamps, incident categories, building locations, and closure times.",
    preprocessing: "حساب فوارق الأزمنة بالدقائق والثواني، وتصنيف البلاغات حسب الخطورة والأقسام.",
    preprocessingEn: "Computed response intervals in minutes/seconds and categorized incidents by severity and wing.",
    architecture: "لوحة مراقبة فورية تدعم التنبيهات التشغيلية والتوزيع الجغرافي للحوادث داخل مجمع المستشفى.",
    architectureEn: "Live-ready monitoring layout highlighting incident hotspots and SLA alerts across hospital facilities.",
    evaluation: "مطابقة أوقات الإغلاق مع تقارير المشرفين والتحقق من عدم وجود بلاغات حرجة معلقة.",
    evaluationEn: "Audited closure timestamps against shift supervisor logs to confirm zero overdue critical incidents.",
    impact: "رفع كفاءة الاستجابة لحوادث السلامة ودعم الرقابة على أداء المنظومة التشغيلية للمستشفى.",
    impactEn: "Strengthens safety response speed and operational oversight across the hospital campus.",
    challenges: "التعامل مع تفاوت دقة توثيق أزمنة الاستجابة اليدوية وضبط مقاييس زمنية معيارية دقيقة.",
    challengesEn: "Cleaning inconsistent manual timestamp entries into standardized response-time metrics.",
  },
];
