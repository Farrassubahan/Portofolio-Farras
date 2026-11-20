export const skillsData = [
  {
    category: "Backend & Systems Architecture",
    description: "Designing resilient server-side applications, asynchronous workers, and high-security enterprise APIs.",
    icon: "Server",
    skills: [
      { name: "Laravel (v5.3 - v11)", level: "Advanced", tag: "Primary Framework" },
      { name: "PHP (Native & Modern)", level: "Advanced", tag: "Core Language" },
      { name: "RESTful API Engineering", level: "Advanced", tag: "Architecture" },
      { name: "Queue & Background Workers", level: "Advanced", tag: "Asynchronous" },
      { name: "Python (ML & Automation)", level: "Intermediate", tag: "Analytics" },
      { name: "Laratrust (Role-Based Access Control)", level: "Advanced", tag: "Security" },
      { name: "Microservice / Decoupled Patterns", level: "Intermediate", tag: "Architecture" }
    ]
  },
  {
    category: "Databases & Data Engineering",
    description: "Architecting normalized schemas, relational optimization, and industrial time-series analysis.",
    icon: "Database",
    skills: [
      { name: "MySQL / MariaDB", level: "Advanced", tag: "Relational" },
      { name: "PostgreSQL", level: "Intermediate", tag: "Relational" },
      { name: "Oracle Database (OCI8)", level: "Intermediate", tag: "Enterprise" },
      { name: "PDO & Query Optimization", level: "Advanced", tag: "Performance" },
      { name: "Pandas & Data Processing", level: "Intermediate", tag: "Data Analysis" },
      { name: "XGBoost & Scikit-Learn", level: "Intermediate", tag: "Machine Learning" }
    ]
  },
  {
    category: "Frontend & UI Engineering",
    description: "Crafting clean, accessible, and responsive user interfaces with modern toolchains.",
    icon: "Layout",
    skills: [
      { name: "JavaScript (ES6+)", level: "Advanced", tag: "Frontend" },
      { name: "React & Modern SPA", level: "Intermediate", tag: "Component UI" },
      { name: "Tailwind CSS (v3 / v4)", level: "Advanced", tag: "Styling" },
      { name: "Laravel Blade & Vite", level: "Advanced", tag: "Templating" },
      { name: "HTML5 / Semantic UI", level: "Advanced", tag: "Standards" },
      { name: "Alpine.js / AJAX Interaction", level: "Advanced", tag: "Interactivity" }
    ]
  },
  {
    category: "DevOps, Integrations & Tools",
    description: "Streamlining developer workflows, payment gateways, and enterprise runtime environments.",
    icon: "Wrench",
    skills: [
      { name: "Git & GitHub Version Control", level: "Advanced", tag: "VCS" },
      { name: "Midtrans Payment Gateway", level: "Advanced", tag: "Fintech API" },
      { name: "Google OAuth 2.0 Integration", level: "Advanced", tag: "Auth Protocol" },
      { name: "Laragon / Apache / Nginx", level: "Advanced", tag: "Local Server" },
      { name: "Postman & API Testing", level: "Advanced", tag: "Testing" },
      { name: "SVN (Subversion) Sandbox", level: "Intermediate", tag: "Enterprise VCS" }
    ]
  }
];

export const corporateServices = [
  {
    id: "fullstack-dev",
    title: "Fullstack Web Application Development",
    icon: "Code2",
    description:
      "End-to-end web engineering from database schema design and secure backend RESTful APIs to modern, responsive, high-converting user interfaces.",
    deliverables: [
      "Custom Laravel web applications with clean MVC architecture",
      "Dynamic dashboards with real-time analytics and telemetry",
      "Mobile-first, responsive layouts built with modern Tailwind CSS",
      "Production-ready deployment setups with optimized assets"
    ]
  },
  {
    id: "enterprise-modernization",
    title: "Enterprise Systems & Intranet Modernization",
    icon: "ShieldCheck",
    description:
      "Revitalizing legacy enterprise software to modern frameworks, maintaining zero data loss, integrating strict RBAC, and connecting with industrial databases like Oracle DB.",
    deliverables: [
      "Framework upgrades (e.g., Laravel 5.x to 8.x/11.x) with legacy stability",
      "Fine-grained Role-Based Access Control (RBAC) with Laratrust",
      "Oracle DB & multi-database transactional routing",
      "Air-gapped factory floor Andon and QC telemetry workflows"
    ]
  },
  {
    id: "api-fintech",
    title: "RESTful API Design & Fintech Integrations",
    icon: "Coins",
    description:
      "Developing resilient, high-speed API endpoints adhering to RESTful standards and integrating third-party payment gateways like Midtrans Snap.",
    deliverables: [
      "Stateless RESTful APIs with structured JSON envelopes & status codes",
      "Midtrans Snap cashless payment flows with webhook verification",
      "Google OAuth 2.0 and multi-guard authentication workflows",
      "Comprehensive API documentation and Postman collections"
    ]
  },
  {
    id: "queue-performance",
    title: "Asynchronous Queue Architecture & Optimization",
    icon: "Cpu",
    description:
      "Eliminating web latency by shifting heavy workloads (bulk emailing, PDF rendering, automated reports) into decoupled background worker queues.",
    deliverables: [
      "Producer-Consumer worker architecture design",
      "Dead Letter Queue (DLQ) implementation and retry strategies",
      "Real-time monitoring dashboards with latency telemetry",
      "Database query profiling and indexing optimization"
    ]
  }
];
