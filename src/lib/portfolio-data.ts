import projectDwImg from "@/assets/project-dw.jpg";
import projectAirportImg from "@/assets/project-airport.jpg";
import projectPizzaImg from "@/assets/project-pizza.jpg";

export const PERSONAL = {
  name: "ANIKET JADHAV",
  role: "Data Analyst",
  tagline: "Turning raw data into decisions that matter.",
  subTagline: "Power BI · SQL · Python · ETL · DAX",
  email: "aniketjadhav09607@gmail.com",
  phone: "7045530096",
  location: "Mumbai, Maharashtra",
  linkedin: "https://www.linkedin.com/in/aniket-45-jadhav/",
  github: "https://github.com/Anujadhav23",
  resumeUrl: "/resume.pdf",
  gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=aniketjadhav09607@gmail.com&su=${encodeURIComponent("Opportunity / Connection - Data Analyst Portfolio")}&body=${encodeURIComponent("Hi Aniket,\n\nI saw your data analyst portfolio and wanted to connect regarding a potential opportunity...\n\nBest regards,\n[Your Name]")}`,
};

export const ROLES = [
  "Data Analyst",
  "Power BI Developer",
  "SQL Engineer",
  "Dashboard Builder",
];

export const STATS = [
  { value: 10, suffix: "+", label: "Tools & Tech" },
  { value: 3, suffix: "+", label: "Flagship Projects" },
  { value: 3, suffix: "", label: "Certifications" },
  { value: 1.5, suffix: "M+", label: "Data Rows Cleaned" },
];

export const SKILL_CATEGORIES = [
  {
    title: "Analytics & BI",
    icon: "chart",
    skills: ["Power BI", "DAX", "Dashboard Dev", "KPI Reporting", "Data Visualization", "Power Query"],
  },
  {
    title: "Programming & Data",
    icon: "code",
    skills: ["SQL", "Python", "Pandas", "NumPy", "MS SQL Server", "MySQL"],
  },
  {
    title: "Methods & Tools",
    icon: "database",
    skills: ["ETL Workflows", "Data Cleaning", "Statistics", "Streamlit", "GitHub", "Google Sheets"],
  },
];

export const PROFICIENCY = [
  { name: "Power BI", level: 92 },
  { name: "SQL", level: 90 },
  { name: "Python", level: 80 },
  { name: "Excel", level: 88 },
  { name: "DAX", level: 85 },
];

export type Project = {
  id: string;
  category: string;
  title: string;
  description: string;
  impact: string;
  tools: string[];
  tags: string[];
  links: { label: string; href: string }[];
  featured?: boolean;
  image?: string;
  overview?: string;
  challenge?: string;
  approach?: string[];
  results?: string[];
  tech?: string[];
  duration?: string;
  role?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "dw",
    category: "Data Warehousing",
    title: "Data Warehouse & Analytics — MIS Reporting",
    description:
      "Designed a full data warehouse using Medallion Architecture (Bronze/Silver/Gold layers), processing multi-source ERP and CRM CSV data. Built ETL pipelines with cleansing and normalization, and modeled a star schema in the Gold layer for optimized querying.",
    impact:
      "Delivered ready-to-use MIS outputs for customer behaviour, product performance, and sales trend decisions.",
    tools: ["SQL Server", "ETL", "T-SQL"],
    tags: ["SQL", "ETL"],
    links: [{ label: "GitHub Code", href: "https://github.com/Anujadhav23" }],
    featured: true,
    image: projectDwImg,
    duration: "6 weeks",
    role: "Solo · Data Engineer / Analyst",
    overview:
      "An end-to-end data warehouse built on Microsoft SQL Server that ingests raw ERP and CRM exports and exposes a clean, query-ready analytics layer for MIS reporting on customers, products, and sales.",
    challenge:
      "Source CSVs were inconsistent — duplicate keys, mixed casing, missing values, and no shared customer ID across ERP and CRM. Business users needed a single source of truth they could query for monthly MIS without writing joins across raw tables.",
    approach: [
      "Adopted Medallion Architecture — Bronze (raw landing), Silver (cleansed & conformed), Gold (business-ready star schema).",
      "Wrote T-SQL ETL stored procedures for ingestion, deduplication, type-casting, and surrogate-key generation.",
      "Modeled fact_sales with dim_customer, dim_product, and dim_date in the Gold layer for fast slice-and-dice.",
      "Added data-quality checks and load-audit tables to track row counts per layer per run.",
    ],
    results: [
      "Cut analyst query complexity from multi-join raw SQL to single-fact lookups.",
      "Enabled repeatable monthly MIS refresh in under 10 minutes.",
      "Star schema powers downstream Power BI dashboards with no remodeling.",
    ],
    tech: ["SQL Server", "T-SQL", "ETL", "Star Schema", "Medallion", "Data Modeling"],
  },
  {
    id: "airport",
    category: "EDA & Time-Series",
    title: "Airport Flight Data Analysis",
    description:
      "Analyzed a large Indigo flight delay dataset with complex MySQL queries — high-traffic corridors, route patterns, and city-level airport performance. Built modular SQL pipelines for cleaning, time-series analysis, and correlation between city population and air traffic.",
    impact:
      "Produced temporal analysis tracking passenger volumes and route optimization opportunities.",
    tools: ["MySQL"],
    tags: ["SQL", "Python"],
    links: [{ label: "GitHub Code", href: "https://github.com/Anujadhav23" }],
    image: projectAirportImg,
    duration: "3 weeks",
    role: "Solo · Data Analyst",
    overview:
      "Deep EDA on a large IndiGo domestic flight dataset to surface route performance, delay patterns, and the relationship between city population and air-traffic volume.",
    challenge:
      "Raw flight records had inconsistent timestamps, free-text airport names, and no obvious way to compare airport performance across India without normalizing the data first.",
    approach: [
      "Built modular MySQL views — cleaned_flights → routes → daily_summary → airport_performance.",
      "Wrote window-function queries for hour-of-day delay curves and rolling 7-day passenger volume.",
      "Joined city-population reference data to score airports by traffic-per-capita.",
      "Validated outliers (weather days, festivals) before drawing trend conclusions.",
    ],
    results: [
      "Identified the top 5 busiest BOM-/DEL-/BLR-anchored corridors driving 40%+ of traffic.",
      "Found delay hotspots concentrated in the 7–9 PM evening band — a route-scheduling lever.",
      "Produced a reusable SQL toolkit other analysts can point at fresh monthly extracts.",
    ],
    tech: ["MySQL", "Window Functions", "Time-Series", "EDA", "Python", "Pandas"],
  },
  {
    id: "pizza",
    category: "Business Intelligence",
    title: "Pizza Sales Analysis Dashboard",
    description:
      "Analyzed multi-category sales data with SQL to identify peak hours, top-performing items and revenue trends. Developed 5+ KPI measures in Power BI and built an interactive dashboard revealing that the top 5 pizzas contribute 35%+ of total revenue.",
    impact:
      "Enabled targeted menu and pricing decisions via an interactive Power BI dashboard.",
    tools: ["SQL", "Power BI"],
    tags: ["SQL", "Power BI"],
    links: [
      { label: "Power BI Dashboard", href: "https://github.com/Anujadhav23" },
      { label: "GitHub Code", href: "https://github.com/Anujadhav23" },
    ],
    image: projectPizzaImg,
    duration: "2 weeks",
    role: "Solo · BI Developer",
    overview:
      "An interactive Power BI dashboard on top of a SQL-modeled pizza-sales dataset, designed to give the operations team a single-screen view of revenue, mix, and demand patterns.",
    challenge:
      "The team had Excel exports but no way to see which pizzas, categories, and time-slots actually drove revenue — pricing and menu decisions were going on gut feel.",
    approach: [
      "Wrote SQL aggregations for revenue, AOV, units, and category mix as the dashboard source.",
      "Authored 5+ DAX measures: Total Revenue, YoY %, Avg Order Value, Top-5 Share, Peak Hour Revenue.",
      "Designed a 1-page Power BI layout: KPI band, category donut, top-pizzas bar, day-x-hour heatmap.",
      "Tuned visuals for fast filtering — every chart cross-highlights from a single category click.",
    ],
    results: [
      "Surfaced that the top 5 pizzas contribute 35%+ of total revenue — direct input to a menu rebuild.",
      "Identified Friday 7–9 PM as the clear demand peak, informing staffing.",
      "Cut weekly reporting time for the ops manager from ~3 hrs to under 15 minutes.",
    ],
    tech: ["Power BI", "DAX", "SQL", "Power Query", "Data Modeling", "KPI Design"],
  },
];

export const PROJECT_FILTERS = ["All", "SQL", "Power BI", "Python", "ETL"];

export const CERTIFICATIONS = [
  {
    label: "Credential 01",
    name: "PW Skills Data Analytics Certification",
    issuer: "PW Skills",
    pdfUrl: "/certifications/Data_Analytics.pdf",
    color: "purple",
  },
  {
    label: "Credential 02",
    name: "Oracle OCI Foundations Certification",
    issuer: "Oracle University",
    pdfUrl: "/certifications/OracleOCI.pdf",
    color: "blue",
  },
  {
    label: "Credential 03",
    name: "ICT Academy Cybersecurity Certification",
    issuer: "ICT Academy",
    pdfUrl: "/certifications/ICT_Academy.pdf",
    color: "emerald",
  },
];

export const EDUCATION = [
  {
    degree: "Bachelor of Computer Engineering",
    institution: "VIVA Institute of Technology",
    location: "Virar, Mumbai",
    period: "2023 — 2026",
    score: "7.0 CGPA",
    current: true,
  },
  {
    degree: "Diploma in Computer Engineering",
    institution: "Government Polytechnic Ratnagiri",
    location: "Ratnagiri, Maharashtra",
    period: "2020 — 2023",
    score: "78.23%",
    current: false,
  },
];

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];