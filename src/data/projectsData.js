export const projectsData = [
  {
    id: "ta-vibrations",
    title: "Predictive QC Vibration Analysis with Machine Learning",
    subtitle: "Automotive Differential Gear Quality Control Prediction System",
    category: "Machine Learning & Industrial IoT",
    filterCategory: "ai-data",
    badge: "Tugas Akhir / Research",
    badgeColor: "purple",
    featured: true,
    repoUrl: "https://github.com/Farrassubahan",
    demoUrl: null,
    summary:
      "Machine learning regression pipeline using XGBoost to predict vibration degradation trends on automotive differential gear components across 10,660+ historical quality control records.",
    imageBg: "from-purple-900/40 via-indigo-950/50 to-slate-900/60",
    icon: "Cpu",
    techStack: [
      "Python",
      "XGBoost",
      "Scikit-Learn",
      "Pandas",
      "Laravel",
      "PostgreSQL",
      "Joblib"
    ],
    highlights: [
      "Analyzed 10,660 vibration measurement points across 1,066 batches for differential gear parts 0K510, 0K540, and 0K530",
      "Modeled 10 distinct torque levels across deceleration (-90 to -20 Nm) and acceleration (+30 to +200 Nm) modes",
      "Engineered time-series lag features (Lag-1, Lag-2, Rolling Mean/Std) avoiding data leakage with chronological splitting",
      "Integrated prediction outputs with a web-based QC tracking dashboard built with Laravel and PostgreSQL"
    ],
    architecture: {
      overview: "Dual-layer pipeline: Python-based data extraction, cleaning, and XGBoost model training feeding into a Laravel web analytics platform for shop-floor QC engineers.",
      flow: [
        "Ingestion: Extract raw Excel QC test spreadsheets (batches & results tables)",
        "EDA & Preprocessing: Handle missing values, filter order_1 vibration signals, map torque levels",
        "Feature Engineering: Extract chronological timestamps, compute rolling statistics per part group",
        "Modeling: XGBoost Regression trained with time-series cross-validation",
        "Serving: Web interface in Laravel displaying threshold violation alerts and trend forecasts"
      ],
      dataset: "10,660 rows across 1,066 manufacturing batches (2016-2026)",
      keyMetrics: "XGBoost Regression | 10 Torque Operating Modes | Sub-millimeter Vibration Threshold Alerts"
    }
  },
  {
    id: "portalagi-igp",
    title: "Automotive Enterprise Manufacturing & QC Intranet",
    subtitle: "Enterprise ERP & Operational Web Platform Modernization",
    category: "Enterprise Systems",
    filterCategory: "enterprise",
    badge: "Enterprise / Manufacturing",
    badgeColor: "blue",
    featured: true,
    repoUrl: "https://github.com/Farrassubahan",
    demoUrl: null,
    summary:
      "Enterprise operational intranet modernization for automotive component manufacturing (PT IGP / AGI ecosystem), upgrading legacy Laravel architecture while integrating Oracle DB and factory Andon telemetry.",
    imageBg: "from-blue-900/40 via-slate-900/50 to-slate-950/70",
    icon: "Server",
    techStack: [
      "Laravel 8",
      "PHP 7.3",
      "Oracle DB (OCI8)",
      "Laratrust (RBAC)",
      "RESTful API",
      "SVN Sandbox"
    ],
    highlights: [
      "Modernized legacy mission-critical codebase from Laravel 5.3 to Laravel 8 preserving high reliability",
      "Direct integration with Oracle Database via ext-oci8 and Oracle Instant Client in strict sandbox networks",
      "Developed real-time factory Andon adaptive logging system for production downtime tracking",
      "Implemented QC Master Calibration tooling management and HR Vocational Training (Vokasi) tracking modules",
      "Managed Electronic Health, Safety & Environment (EHSTS), Invoices, and Delivery Notes (DN) workflows"
    ],
    architecture: {
      overview: "Air-gapped enterprise architecture connecting shop-floor industrial workflows with corporate ERP systems via specialized SVN hop pipelines and Oracle OCI8 connectors.",
      flow: [
        "Client Layer: Factory floor terminal & administrative desktop intranet",
        "Service Core: Laravel 8 application with custom Laratrust Role-Based Access Control",
        "Data Tier: Oracle Database accessed through ext-oci8 with connection pooling",
        "Integrations: Andon adaptive status listener, HR Vocational registry, QC calibration schedules"
      ],
      dataset: "Thousands of active enterprise users across manufacturing divisions",
      keyMetrics: "Laravel 5.3 -> 8.x Migration | Oracle DB Integration | Strict Air-Gapped Compliance"
    }
  },
  {
    id: "bprotic-hub",
    title: "BPROTIC Hub - Robotics Club Ecosystem Platform",
    subtitle: "Comprehensive Organization & Innovation Management Portal",
    category: "Fullstack Web Application",
    filterCategory: "fullstack",
    badge: "Production Ready",
    badgeColor: "emerald",
    featured: true,
    repoUrl: "https://github.com/Farrassubahan",
    demoUrl: null,
    summary:
      "Official digital ecosystem and Content Management System for Buana Perjuangan University Robotics Club (BPROTIC), managing multi-division student research, prototypes, and technical competitions.",
    imageBg: "from-emerald-900/40 via-teal-950/50 to-slate-900/60",
    icon: "Layers",
    techStack: [
      "Laravel 11",
      "Tailwind CSS",
      "Blade",
      "MySQL",
      "Alpine.js",
      "Vite"
    ],
    highlights: [
      "Architected complete public hub and role-based administrative CMS with Laravel 11 and Tailwind CSS",
      "Dynamic management for 4 technical departments: Software Engineering, Artificial Intelligence, IoT, and Hardware",
      "Comprehensive achievement hall of fame, publication engine, and hardware prototype product catalog",
      "Interactive inquiry and member recruitment dispatch system with dynamic site configuration",
      "High-performance responsive UI optimized with modern Tailwind styling and dark-slate accents"
    ],
    architecture: {
      overview: "Modular MVC architecture separating public academic showcase from an administrative back-office with fine-grained access control and dynamic setting repositories.",
      flow: [
        "Public Portal: Responsive Blade views powered by Tailwind CSS showcasing events, achievements, and divisions",
        "Admin Backoffice: Secure dashboard for article authoring, gallery curation, and inquiry tracking",
        "Data Layer: Normalized MySQL schema handling divisions, members, achievements, and products"
      ],
      dataset: "Active university robotics organization serving multiple academic cohorts",
      keyMetrics: "Laravel 11 & Tailwind v4 | 10+ Integrated Admin Modules | Zero External CMS Bloat"
    }
  },
  {
    id: "queue-simulator",
    title: "Distributed Job Queue & Worker Engine Simulator",
    subtitle: "Custom Asynchronous Background Job Processing System & Telemetry",
    category: "Backend & Systems",
    filterCategory: "backend",
    badge: "Architecture Showcase",
    badgeColor: "amber",
    featured: true,
    repoUrl: "https://github.com/Farrassubahan",
    demoUrl: null,
    summary:
      "A framework-free asynchronous background job queue and worker daemon engine built from scratch using Native PHP and MySQL, modeling queue architectures like Laravel Queue, RabbitMQ, and AWS SQS.",
    imageBg: "from-amber-900/40 via-orange-950/50 to-slate-900/60",
    icon: "Terminal",
    techStack: [
      "Native PHP",
      "MySQL",
      "CLI Daemon Worker",
      "AJAX Polling",
      "System Architecture"
    ],
    highlights: [
      "Built complete Producer-Consumer queue pipeline without external framework dependencies",
      "Engineered QueueManager supporting atomic enqueue, dequeue, and state transitions (pending, processing, success, dead)",
      "Implemented resilient retry mechanism with configurable attempt limits and failure simulation",
      "Designed Dead Letter Queue (DLQ) to safely capture and isolate unrecoverable failed jobs",
      "Built real-time web monitoring dashboard with AJAX polling to visualize worker execution latency (ms)"
    ],
    architecture: {
      overview: "Decoupled three-tier architecture: HTTP Producer delegates heavy workloads to a persistent MySQL queue, while independent background PHP worker processes consume and execute jobs asynchronously.",
      flow: [
        "Producer: Pushes tasks (SendEmailJob, GenerateReportJob) to queue within <5ms",
        "Queue Engine: Atomically locks and pops pending jobs to avoid race conditions",
        "Worker Daemon: Executes task logic, logs exact millisecond execution time, and triggers retry on failure",
        "Dead Letter Queue: Automatically captures jobs exceeding max attempts for debugging",
        "Dashboard: Web telemetry UI auto-refreshes queue status via asynchronous polling"
      ],
      dataset: "High-throughput simulated job queues with latency tracking",
      keyMetrics: "Native PHP 8+ | CLI Daemon | Atomic Lock Dequeue | Real-time Telemetry"
    }
  },
  {
    id: "website-jurnal",
    title: "Buana Scientific Journal & Peer-Review System",
    subtitle: "Multi-Role Academic Editorial & Blind Peer-Review Publishing Workflow",
    category: "Fullstack Web Application",
    filterCategory: "fullstack",
    badge: "Academic System",
    badgeColor: "indigo",
    featured: false,
    repoUrl: "https://github.com/Farrassubahan",
    demoUrl: null,
    summary:
      "An academic journal publishing portal featuring multi-guard authentication for Authors, Peer-Reviewers, Editorial Board, and Administrators with strict blind peer-review manuscript lifecycles.",
    imageBg: "from-indigo-900/40 via-blue-950/50 to-slate-900/60",
    icon: "FileText",
    techStack: [
      "Laravel",
      "Blade",
      "Tailwind CSS",
      "MySQL",
      "Multi-Guard Auth",
      "PDF Storage"
    ],
    highlights: [
      "Custom multi-guard role separation: Authors, Reviewers, Editors, and Super Admin",
      "End-to-end manuscript lifecycle: submission, reviewer assignment, blind review iterations, and formal decisions",
      "Secure PDF manuscript storage with versioned author revision upload tracking",
      "Public research paper archive organized by Volume, Issue, and Academic Category with citation metadata"
    ],
    architecture: {
      overview: "Role-segregated workflow engine enforcing academic peer-review rules with audit history and status state machines.",
      flow: [
        "Author Submission: Research paper upload with co-authors and abstract indexing",
        "Editorial Assignment: Editor reviews initial criteria and assigns double-blind peer reviewers",
        "Review Cycle: Reviewers score criteria and request minor/major revisions",
        "Publishing: Accepted papers are bound to Volume and Issue releases"
      ],
      dataset: "Faculty research journal volumes with multi-round review revisions",
      keyMetrics: "4 Separate Auth Guards | Double-Blind Review Pipeline | Versioned Document Archiving"
    }
  },
  {
    id: "jasa-gambar",
    title: "ArtisanHub - Creative Commission & Freelance Marketplace",
    subtitle: "Freelance Illustration Services Platform with OAuth & Payment Gateway",
    category: "Fintech & Marketplace",
    filterCategory: "fullstack",
    badge: "Marketplace / Fintech",
    badgeColor: "pink",
    featured: false,
    repoUrl: "https://github.com/Farrassubahan",
    demoUrl: null,
    summary:
      "A specialized multi-vendor commission marketplace connecting commercial clients with digital artists, featuring tiered commission packages, project briefs, revision pipelines, and payment processing.",
    imageBg: "from-pink-900/40 via-rose-950/50 to-slate-900/60",
    icon: "Sparkles",
    techStack: [
      "Laravel",
      "Blade",
      "Tailwind CSS",
      "MySQL",
      "Google OAuth 2.0",
      "Payment Gateway"
    ],
    highlights: [
      "Dual registration and onboarding workflows for Creative Artists and Commercial Clients with Google OAuth",
      "Artist storefronts with customizable service packages, turnaround times, and portfolio visual galleries",
      "Structured commission order pipeline with customized brief submissions, milestone stages, and review cycles",
      "Payment settings gateway integration with invoice generation and verified client ratings"
    ],
    architecture: {
      overview: "Two-sided digital service marketplace with secure milestone escrow workflow and real-time order status tracking.",
      flow: [
        "Onboarding: Client & Artist registration via Google OAuth",
        "Catalog & Ordering: Clients choose service tier, customize brief specifications, and submit order",
        "Work-in-Progress: Artist delivers drafts, handles revision requests, and uploads high-res deliverables",
        "Settlement: Automated invoice generation and verified testimonial collection"
      ],
      dataset: "Digital artist portfolios, service catalogs, and client order histories",
      keyMetrics: "Google OAuth 2.0 | Multi-Vendor Artist Portfolios | Revision Milestone Pipeline"
    }
  },
  {
    id: "reservasiapi",
    title: "DineTrack - Smart Restaurant Table Reservation & POS",
    subtitle: "Real-Time Seating Booking & Order Routing with Midtrans Integration",
    category: "Fullstack Web Application",
    filterCategory: "fullstack",
    badge: "Fintech / Hospitality",
    badgeColor: "cyan",
    featured: false,
    repoUrl: "https://github.com/Farrassubahan",
    demoUrl: null,
    summary:
      "A real-time restaurant table booking, menu ordering, and kitchen display routing system integrated with Midtrans Snap API for cashless payment settlement.",
    imageBg: "from-cyan-900/40 via-blue-950/50 to-slate-900/60",
    icon: "Utensils",
    techStack: [
      "Laravel",
      "RESTful API",
      "MySQL",
      "Midtrans Snap API",
      "Blade/Tailwind"
    ],
    highlights: [
      "Dynamic table session availability checking endpoint (/reservasi/sesi-tersedia) preventing overbooking",
      "Cashless payment processing integrated with Midtrans Snap API with automatic payment notification webhooks",
      "Multi-role operational dashboards: Customer, Floor Waiter, Kitchen Display (Dapur), and Administrator",
      "End-to-end order pipeline from table seating to kitchen preparation and staff service evaluation"
    ],
    architecture: {
      overview: "Real-time F&B hospitality system syncing online table reservations with physical dining room capacity and kitchen preparation queues.",
      flow: [
        "Customer: Selects dining date, time slot, and table capacity with dynamic availability check",
        "Checkout: Processes booking fee or menu pre-orders through Midtrans Snap payment gateway",
        "Floor Management: Waiters verify arrivals and route food orders directly to kitchen displays",
        "Analytics: Daily and monthly revenue aggregation with waiter performance scoring"
      ],
      dataset: "Multi-table restaurant layouts, digital menus, and transactional reservations",
      keyMetrics: "Midtrans Snap Integration | Conflict-Free Table Slot Engine | Kitchen Display Sync"
    }
  },
  {
    id: "belajar-php-native",
    title: "Decoupled PHP REST API & Client Architecture",
    subtitle: "Framework-Free RESTful API Server & cURL Client Consumer",
    category: "Backend & Systems",
    filterCategory: "backend",
    badge: "Core Engineering",
    badgeColor: "emerald",
    featured: false,
    repoUrl: "https://github.com/Farrassubahan",
    demoUrl: null,
    summary:
      "A pure, framework-free client-server architecture built in native PHP, showcasing strict separation of concerns, stateless RESTful HTTP design, and cURL client consumption.",
    imageBg: "from-emerald-900/40 via-slate-900/50 to-slate-950/60",
    icon: "Code",
    techStack: [
      "Native PHP",
      "MySQL PDO",
      "RESTful API (JSON)",
      "cURL HTTP Client",
      "Clean Architecture"
    ],
    highlights: [
      "Architected pure stateless RESTful API server emitting standardized JSON envelopes and HTTP status codes",
      "Implemented decoupled client consumer communicating strictly via abstracted cURL HTTP requests",
      "Built database abstraction using PDO with prepared statements to guarantee SQL injection immunity",
      "Demonstrated core software engineering principles and HTTP protocol knowledge without framework magic"
    ],
    architecture: {
      overview: "Strict two-tier decoupled architecture separating the backend data service from the presentation client.",
      flow: [
        "Backend Server: Handles routing, database transactions, JSON encoding, and HTTP headers",
        "Frontend Client: Issues cURL requests, deserializes JSON responses, and renders semantic HTML",
        "Security: Input sanitization, prepared PDO statements, and clean HTTP error envelopes"
      ],
      dataset: "Pure architectural demonstration without framework bloat",
      keyMetrics: "Zero Framework Dependencies | PDO Prepared Statements | Decoupled cURL Client"
    }
  }
];

export const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "enterprise", label: "Enterprise & ERP" },
  { id: "fullstack", label: "Fullstack Systems" },
  { id: "backend", label: "Backend & Architecture" },
  { id: "ai-data", label: "AI & Data Science" }
];
