/**
 * Central Data Configuration for Mahdi Hemdane Portfolio
 * 100% verified source of truth aligned with CV and experience
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Mahdi Hemdane",
    role: "Software Engineer | Full Stack Developer | DevOps Enthusiast",
    tagline: "Building scalable applications, automating workflows, and transforming ideas into digital solutions.",
    location: "Ariana, Tunisia",
    email: "mahdihmd11@gmail.com",
    phone: "+216 58 146 031",
    linkedin: "https://www.linkedin.com/in/mahdi-hemdane1/",
    github: "https://github.com/", // Editable placeholder
    status: "Available for engineering roles & scalable projects",
    bio: "Recently graduated Software Engineer with strong SQL, Python, Java, and relational database fundamentals, hands-on experience with event-driven data flows (Kafka), OCR pipelines, and API integration, and a genuine passion for modern cloud analytics, DevOps automation, and scalable architectures. Analytical, curious, and quick to learn; experienced with remote client collaboration across Europe and North Africa.",
    stats: [
      { label: "Engineering Disciplines", value: "Full Stack & DevOps", suffix: "" },
      { label: "Containerized Services", value: "9+", suffix: "" },
      { label: "Production Platforms", value: "5+", suffix: "" },
      { label: "CI/CD & Security Gates", value: "100%", suffix: "Automated" }
    ],
    languages: [
      { language: "Arabic", level: "Native" },
      { language: "French", level: "Fluent" },
      { language: "English", level: "Fluent" }
    ],
    interests: ["Football", "Cooking", "Volunteering", "Table tennis"]
  },

  pillars: [
    {
      id: "fullstack",
      title: "Full Stack Development",
      icon: "code",
      accent: "#3867FF",
      description: "Building responsive, resilient user interfaces with React.js & modern frontend ecosystems, backed by robust Spring Boot and Python FastAPI microservices.",
      tags: ["React.js", "Vue.js", "Next.js", "Spring Boot", "FastAPI", "Tailwind CSS"]
    },
    {
      id: "devops",
      title: "DevSecOps & CI/CD",
      icon: "cpu",
      accent: "#8B5CF6",
      description: "Automating zero-downtime deployment pipelines with GitHub Actions, containerizing architectures with Docker & Kubernetes, and enforcing SonarQube & Trivy security gates.",
      tags: ["Docker", "Kubernetes", "GitHub Actions", "SonarQube", "Trivy", "Prometheus"]
    },
    {
      id: "architecture",
      title: "Software & Event Architecture",
      icon: "git-merge",
      accent: "#00F0FF",
      description: "Designing event-driven microservices using Apache Kafka, high-speed Redis caching, and clean RESTful API contracts following domain-driven design principles.",
      tags: ["Kafka", "Redis", "Microservices", "RESTful APIs", "Swagger", "JPA/Hibernate"]
    },
    {
      id: "erp",
      title: "ERP & Enterprise Solutions",
      icon: "layers",
      accent: "#3867FF",
      description: "Customizing Odoo 15 ERP business modules, developing tax-compliant e-invoicing pipelines, and deploying collaborative customer portals that streamline corporate operations.",
      tags: ["Odoo 15", "Python", "E-Invoicing", "Sales & Orders", "PostgreSQL"]
    },
    {
      id: "ai",
      title: "Artificial Intelligence Integration",
      icon: "sparkles",
      accent: "#8B5CF6",
      description: "Connecting enterprise applications to Hugging Face generative AI models, OCR automated document extraction pipelines, and hospital readmission predictive analytics.",
      tags: ["Hugging Face", "OCR Pipelines", "Predictive Analytics", "FastAPI"]
    },
    {
      id: "digital",
      title: "Digital & Marketing Platforms",
      icon: "globe",
      accent: "#00F0FF",
      description: "Delivering customized WordPress & Elementor Pro business platforms integrated with HubSpot CRM APIs, Mailchimp email automation, and conversion-optimized architectures.",
      tags: ["WordPress", "Elementor Pro", "HubSpot CRM", "Mailchimp", "SEO"]
    }
  ],

  experiences: [
    {
      id: "vertex",
      role: "Fullstack & DevSecOps Intern",
      company: "Vertex Vision Ltd",
      location: "Tunis, Tunisia",
      period: "Feb 2026 – Jul 2026",
      category: "devops",
      highlights: [
        "Architected event-driven data flows with Apache Kafka and Redis caching between microservices for high-throughput messaging.",
        "Built Python (FastAPI) microservices equipped with OCR pipelines exposed through secure REST APIs.",
        "Engineered data modeling and queries in PostgreSQL (JPA/Hibernate) and MongoDB for secure medical records.",
        "Executed Docker containerization of 9 interconnected services and created automated deployment pipelines."
      ],
      technologies: ["Apache Kafka", "Redis", "Python (FastAPI)", "PostgreSQL", "MongoDB", "Docker", "REST APIs", "JPA/Hibernate"]
    },
    {
      id: "medinsight",
      role: "Academic Project: E-Health MedInsight",
      company: "SESAME University",
      location: "Tunis, Tunisia",
      period: "2025",
      category: "academic",
      highlights: [
        "Implemented an AI predictive analysis module forecasting hospital readmissions with high accuracy.",
        "Architected AWS cloud infrastructure and Kubernetes cluster deployment for fault-tolerant operation.",
        "Automated CI/CD pipelines via GitHub Actions with Prometheus and Grafana monitoring.",
        "Authored comprehensive OpenAPI/Swagger documentation for multi-team integration."
      ],
      technologies: ["AWS", "Kubernetes", "GitHub Actions", "Prometheus", "Grafana", "Python AI", "Swagger", "Docker"]
    },
    {
      id: "capgemini",
      role: "Frontend Engineer Intern",
      company: "Capgemini / Altran Telnet",
      location: "Tunis, Tunisia",
      period: "Jul 2025 – Sep 2025",
      category: "frontend",
      highlights: [
        "Developed modern, responsive web interfaces with React.js adhering to enterprise design systems.",
        "Designed and implemented REST APIs connecting the frontend application to Hugging Face generative AI models.",
        "Collaborated in cross-functional software development sprints, code reviews, and quality assurance."
      ],
      technologies: ["React.js", "Hugging Face AI", "REST APIs", "JavaScript", "Modern UI", "Git"]
    },
    {
      id: "freelance",
      role: "Freelance Software & Web Developer",
      company: "Remote (France & Tunisia)",
      location: "Remote",
      period: "2023 – 2026",
      category: "freelance",
      highlights: [
        "Integrated HubSpot CRM and Mailchimp automation into client websites and enterprise applications.",
        "Delivered web applications with registration, invoicing, and certification autonomously with international clients.",
        "Developed virtual event management solutions, online conference interfaces, certificates, and invoicing (CoDiT).",
        "Constructed WordPress platforms including Diarifood restaurant website and training organization blogs (Nexify)."
      ],
      technologies: ["HubSpot CRM", "Mailchimp", "WordPress", "Web Apps", "Invoicing Systems", "REST Integrations"]
    },
    {
      id: "quest",
      role: "ERP & E-Invoicing Intern",
      company: "Quest SARL (Qweeby)",
      location: "Tunis, Tunisia",
      period: "Feb 2023 – Jun 2023",
      category: "erp",
      highlights: [
        "Engineered Odoo ERP development for a collaborative multi-tenant customer platform.",
        "Built a specialized e-invoicing module strictly compliant with government tax rules and financial regulations.",
        "Customized and integrated Odoo business modules covering sales, invoicing, orders, and accounting workflows."
      ],
      technologies: ["Odoo 15", "Python", "PostgreSQL", "E-Invoicing", "Tax Compliance", "Business Modules"]
    },
    {
      id: "vastsky",
      role: "Web Development Intern",
      company: "VastSky 123 Co. Ltd",
      location: "Tunisia",
      period: "2022",
      category: "frontend",
      highlights: [
        "Engineered modular React.js user interface components with reusable component architectures.",
        "Utilized Tailwind CSS for pixel-perfect, responsive cross-device layout design.",
        "Participated in frontend code reviews, performance optimizations, and Git version control workflows."
      ],
      technologies: ["React.js", "Tailwind CSS", "JavaScript", "HTML5/CSS3", "Responsive Design"]
    }
  ],

  skills: {
    frontend: [
      { name: "React.js", level: "Advanced", desc: "Hooks, Context, State Management, Component Architecture" },
      { name: "Vue.js", level: "Proficient", desc: "Vue 3 Composition API, Reactive State, Micro-Frontends" },
      { name: "Next.js", level: "Proficient", desc: "Server-side rendering, App Router, Static Optimization" },
      { name: "JavaScript (ES6+)", level: "Advanced", desc: "Async/Await, Closures, DOM APIs, Modular Code" },
      { name: "HTML5 / CSS3", level: "Advanced", desc: "Semantic Markup, Modern Flexbox/Grid, Responsive Design" },
      { name: "Tailwind CSS", level: "Advanced", desc: "Utility-first design systems, custom themes, animations" }
    ],
    backend: [
      { name: "Java", level: "Proficient", desc: "Core Java, OOP principles, collections, multithreading" },
      { name: "Spring Boot 3", level: "Proficient", desc: "Microservices, Spring Data JPA, Spring Security, REST" },
      { name: "Python", level: "Advanced", desc: "Backend scripting, data structures, automation" },
      { name: "FastAPI", level: "Advanced", desc: "High-performance async APIs, Pydantic validation" },
      { name: "Node.js", level: "Proficient", desc: "Express, asynchronous I/O, NPM ecosystem" },
      { name: "REST APIs & Microservices", level: "Advanced", desc: "API Contracts, Decoupled Architecture, Gateway routing" }
    ],
    devops: [
      { name: "Docker", level: "Advanced", desc: "Multi-stage Dockerfiles, Docker Compose, Microservice stacks" },
      { name: "Kubernetes", level: "Proficient", desc: "Pod orchestration, Deployments, Services, ConfigMaps" },
      { name: "Git & GitHub Actions", level: "Advanced", desc: "Branching strategies, automated CI/CD workflows" },
      { name: "CI/CD Automation", level: "Advanced", desc: "Automated testing, build pipelines, artifact release" },
      { name: "SonarQube & Trivy", level: "Proficient", desc: "Static code analysis (SAST) & container security audit" },
      { name: "Prometheus & Grafana", level: "Proficient", desc: "Application telemetry, metric scraping, live dashboards" },
      { name: "AWS Cloud", level: "Proficient", desc: "EC2, S3, IAM, Cloud deployment fundamentals" }
    ],
    databases: [
      { name: "PostgreSQL", level: "Advanced", desc: "Relational modeling, indexing, JPA/Hibernate queries" },
      { name: "MySQL", level: "Proficient", desc: "ACID transactions, relational normalization, optimization" },
      { name: "MongoDB", level: "Proficient", desc: "NoSQL document storage, flexible schemas, aggregation" },
      { name: "Redis", level: "Proficient", desc: "In-memory caching, pub/sub messaging, session storage" },
      { name: "Apache Kafka", level: "Proficient", desc: "Event-driven architecture, distributed stream topics" }
    ],
    erp_cms: [
      { name: "Odoo ERP", level: "Advanced", desc: "Odoo 15 module development, ORM, automated workflows" },
      { name: "E-Invoicing Systems", level: "Advanced", desc: "Tax compliance rules, structured invoice generation" },
      { name: "WordPress", level: "Advanced", desc: "Theme & plugin architecture, customization, security" },
      { name: "Elementor Pro", level: "Advanced", desc: "Pixel-perfect visual design, responsive layouts" },
      { name: "HubSpot CRM", level: "Proficient", desc: "API integrations, lead pipeline automation, webhooks" },
      { name: "Mailchimp", level: "Proficient", desc: "Email marketing automation, API contact sync" }
    ],
    tools: [
      { name: "Postman", level: "Advanced", desc: "API testing, automated test collections, documentation" },
      { name: "Swagger / OpenAPI", level: "Advanced", desc: "Interactive API specs, client generation, contracts" },
      { name: "Maven", level: "Proficient", desc: "Java dependency management, build lifecycles" },
      { name: "Figma", level: "Proficient", desc: "UI/UX wireframing, prototyping, design handoff" },
      { name: "OCR Pipelines", level: "Proficient", desc: "Optical character recognition for medical/tax documents" },
      { name: "Hugging Face AI", level: "Proficient", desc: "Transformer models, generative AI endpoints" }
    ]
  },

  projects: [
    {
      id: "medinsight-hospital",
      title: "Hospital Management Platform with AI (MedInsight)",
      subtitle: "Event-driven healthcare platform with predictive AI & OCR pipelines",
      category: "Full Stack & AI",
      badge: "Flagship Architecture",
      accent: "#3867FF",
      description: "An enterprise healthcare platform containerized across 9 Docker services. Integrates Spring Boot 3, Angular/React, Python FastAPI, Apache Kafka event streams, Redis caching, Keycloak authentication, and an AI predictive analysis module forecasting hospital readmissions alongside OCR medical record ingestion.",
      technologies: [
        "Spring Boot 3", "Python FastAPI", "React / Angular", "PostgreSQL",
        "MongoDB", "Apache Kafka", "Redis", "Keycloak", "Docker", "Hugging Face AI"
      ],
      features: [
        "9 Containerized microservices orchestrated via Docker Compose",
        "AI module predicting hospital readmission risk based on clinical parameters",
        "Automated OCR document ingestion converting paper medical files into structured records",
        "High-throughput event streaming via Apache Kafka and low-latency Redis cache",
        "Centralized Keycloak Identity & Access Management with role-based security"
      ],
      architecture: "Client Layer (React/Angular) ➔ Spring Boot API Gateway (Keycloak Auth) ➔ Kafka Event Broker ➔ Python FastAPI OCR & AI Service + Spring Medical Service ➔ Redis Cache + PostgreSQL & MongoDB",
      github: "https://github.com/mahdihemdane", // Placeholder link
      demo: null
    },
    {
      id: "vaerdia-devops",
      title: "VAERDIA DevSecOps Pipeline & Infrastructure",
      subtitle: "Automated CI/CD with SAST code quality & container vulnerability scanning",
      category: "DevOps & Cloud",
      badge: "DevSecOps",
      accent: "#8B5CF6",
      description: "An end-to-end continuous integration and continuous deployment infrastructure built for high-security applications. Incorporates automated SonarQube SAST code quality gates, Trivy container security vulnerability scanning, GitHub Actions automation, AWS/Kubernetes deployment, and Prometheus/Grafana real-time observability telemetry.",
      technologies: [
        "Docker", "Kubernetes", "GitHub Actions", "SonarQube",
        "Trivy", "Prometheus", "Grafana", "AWS Cloud", "Git"
      ],
      features: [
        "Automated CI/CD workflows triggering lint, build, test, and security audit on every push",
        "SonarQube Quality Gate enforcing zero critical code smells and security vulnerabilities",
        "Trivy automated image scanning blocking high-severity CVE containers from deployment",
        "Kubernetes orchestration on AWS with health probes and zero-downtime rolling updates",
        "Prometheus metric scrapers paired with Grafana interactive operations dashboards"
      ],
      architecture: "Git Push ➔ GitHub Actions ➔ SonarQube SAST ➔ Docker Multi-Stage Build ➔ Trivy Vulnerability Scan ➔ AWS EKS K8s Deploy ➔ Prometheus & Grafana Monitoring",
      github: "https://github.com/mahdihemdane",
      demo: null
    },
    {
      id: "datanalyse-redesign",
      title: "Datanalyse Enterprise Redesign & CRM Automation",
      subtitle: "Corporate digital transformation with HubSpot CRM & SEO overhaul",
      category: "Web & Digital",
      badge: "Business Digital",
      accent: "#00F0FF",
      description: "Complete redesign and architecture overhaul of Datanalyse's corporate digital presence. Implemented modern responsive design with WordPress and Elementor Pro, bi-directional HubSpot CRM synchronization, marketing lead automation workflows, and technical search engine optimization.",
      technologies: [
        "WordPress", "Elementor Pro", "HubSpot CRM", "Marketing Automation",
        "SEO Optimization", "PHP", "REST APIs", "Analytics"
      ],
      features: [
        "Custom responsive design engineered for executive decision-makers and high conversion",
        "Automated HubSpot CRM webhook pipeline capturing, qualifying, and assigning inbound leads",
        "Automated email onboarding sequences synchronized with Mailchimp and HubSpot workflows",
        "Performance-tuned landing pages achieving sub-second load times and high Core Web Vitals",
        "Technical on-page SEO structure driving measurable improvements in search engine rankings"
      ],
      architecture: "User Interaction ➔ WordPress Frontend ➔ HubSpot CRM Webhook API ➔ Marketing Lead Scoring & Automated Workflow",
      github: null,
      demo: "https://datanalyse.fr" // Example live reference
    },
    {
      id: "odoo-collaborative",
      title: "Odoo ERP Collaborative Platform & E-Invoicing",
      subtitle: "Multi-tenant business ERP module with tax-compliant e-invoicing engine",
      category: "ERP & Enterprise",
      badge: "Enterprise ERP",
      accent: "#3867FF",
      description: "Developed at Quest SARL (Qweeby), this project focused on deep customization of Odoo 15 ERP. Engineered a collaborative customer platform and built a specialized e-invoicing engine strictly aligned with legal tax regulations, connecting sales, orders, and automated ledger entries.",
      technologies: [
        "Odoo 15", "Python", "PostgreSQL", "XML-RPC",
        "E-Invoicing API", "Linux", "Business Workflows"
      ],
      features: [
        "Collaborative multi-tenant customer portal for seamless document exchange and order tracking",
        "Custom e-invoicing module programmed to adhere to official tax compliance and digital signature laws",
        "Automated cross-module synchronization between Sales, Inventory, and Accounting ledgers",
        "Custom XML-RPC endpoints for third-party system data integration",
        "Optimized PostgreSQL queries for high-volume enterprise financial transactions"
      ],
      architecture: "Customer Portal ➔ Odoo 15 Core (Python ORM) ➔ E-Invoicing Tax Compliance Engine ➔ PostgreSQL Database",
      github: null,
      demo: null
    },
    {
      id: "diarifood-platform",
      title: "Diarifood Restaurant Digital Experience",
      subtitle: "High-performance digital culinary presence and online ordering showcase",
      category: "Web & Digital",
      badge: "Freelance Success",
      accent: "#8B5CF6",
      description: "Crafted for restaurant Diarifood via Nexify, delivering an appealing, mobile-first web application showcasing menus, catering inquiries, and responsive branding to expand local customer engagement and streamline order intake.",
      technologies: [
        "WordPress", "Responsive UI", "Custom CSS3", "SEO", "Speed Optimization", "Analytics"
      ],
      features: [
        "Mobile-first responsive visual design highlighting appetizing culinary offerings",
        "Interactive digital menu with dynamic category browsing and dietary filters",
        "Direct reservation and catering inquiry forms with instant email notifications",
        "Local SEO optimization increasing foot traffic and catering bookings",
        "Optimized asset delivery ensuring instantaneous load speeds on cellular mobile devices"
      ],
      architecture: "Responsive Client ➔ WordPress Optimized Engine ➔ Order/Inquiry Notification Pipeline",
      github: null,
      demo: null
    }
  ],

  education: [
    {
      degree: "Engineering Degree in Computer Science – Software Engineering",
      institution: "Université SESAME",
      location: "Tunis, Tunisia",
      period: "2023 – 2026",
      details: "Comprehensive engineering curriculum focusing on advanced software architectures, distributed systems, DevOps practices, AI engineering, database theory, and enterprise project leadership."
    },
    {
      degree: "Bachelor's Degree in Software Engineering",
      institution: "ISI Mahdia (Higher Institute of Informatics)",
      location: "Mahdia, Tunisia",
      period: "2020 – 2023",
      details: "Foundational education in algorithms, data structures, object-oriented programming (Java/C++), relational databases (SQL), web development, and operating systems."
    },
    {
      degree: "Baccalaureate in Computer Science",
      institution: "Tunisia",
      location: "Tunisia",
      period: "2019",
      details: "Secondary education specialization in computer science, algorithms, mathematical logic, and physical sciences."
    }
  ],

  services: [
    {
      id: "fullstack-dev",
      title: "Full Stack Web Development",
      icon: "layout",
      accent: "#3867FF",
      description: "Engineering modern, responsive web applications utilizing React.js, Next.js, and Vue.js on the frontend, powered by scalable Spring Boot and Python FastAPI backends.",
      deliverables: ["Single Page Applications (SPAs)", "RESTful & GraphQL APIs", "Microservices Architecture", "Responsive UI/UX Integration"]
    },
    {
      id: "devops-cicd",
      title: "DevSecOps & CI/CD Implementation",
      icon: "terminal",
      accent: "#8B5CF6",
      description: "Building automated continuous integration and continuous deployment pipelines, containerizing multi-service architectures with Docker, and setting up Kubernetes orchestration.",
      deliverables: ["GitHub Actions Workflows", "Docker & Docker Compose", "SonarQube & Trivy Security Audits", "Prometheus & Grafana Observability"]
    },
    {
      id: "odoo-erp",
      title: "Odoo ERP Customization & E-Invoicing",
      icon: "database",
      accent: "#00F0FF",
      description: "Designing custom Odoo 15 modules, automating business workflows across sales and accounting, and developing legal tax-compliant e-invoicing pipelines.",
      deliverables: ["Custom Odoo Modules (Python)", "Tax-Compliant E-Invoicing", "Customer Portals", "Third-Party ERP Integrations"]
    },
    {
      id: "api-architecture",
      title: "API & Event-Driven Architecture",
      icon: "git-pull-request",
      accent: "#3867FF",
      description: "Developing high-throughput event streaming pipelines with Apache Kafka, low-latency Redis caching layers, and documented OpenAPI/Swagger specifications.",
      deliverables: ["Event-Driven Messaging (Kafka)", "In-Memory Caching (Redis)", "OpenAPI/Swagger Documentation", "JPA/Hibernate Data Optimization"]
    },
    {
      id: "hubspot-digital",
      title: "HubSpot CRM & Marketing Automation",
      icon: "send",
      accent: "#8B5CF6",
      description: "Connecting digital platforms and websites to HubSpot CRM and Mailchimp, orchestrating automated lead scoring, email funnels, and business intelligence.",
      deliverables: ["HubSpot API Integration", "Lead Workflow Automation", "Mailchimp Campaigns Sync", "WordPress & Elementor Pro Platforms"]
    },
    {
      id: "ai-integration",
      title: "AI & Predictive Analytics Integration",
      icon: "cpu",
      accent: "#00F0FF",
      description: "Embedding artificial intelligence models into business software: Hugging Face generative endpoints, OCR document analysis, and predictive healthcare models.",
      deliverables: ["Hugging Face Model Endpoints", "OCR Automated Data Ingestion", "Predictive Analytics Modules", "Python FastAPI AI Wrappers"]
    }
  ],

  terminalCommands: {
    help: "Available commands:\n  mahdi.skills()     - Output technical stack breakdown\n  mahdi.experience() - List career milestones and internships\n  mahdi.projects()   - Display flagship production architectures\n  mahdi.education()  - View academic engineering degrees\n  mahdi.contact()    - Print direct verified contact information\n  mahdi.devops()     - Launch Vue 3 DevOps simulator preview\n  clear              - Clear terminal output",
    "mahdi.skills()": "TECHNICAL EXPERTISE:\n• Frontend: React.js, Vue.js, Next.js, JavaScript (ES6+), HTML5/CSS3, Tailwind CSS\n• Backend: Java, Spring Boot 3, Python, FastAPI, Node.js, REST APIs, Microservices\n• DevOps: Docker, Kubernetes, Git, GitHub Actions, SonarQube, Trivy, Prometheus, Grafana, AWS\n• Databases: PostgreSQL, MySQL, MongoDB, Redis, Apache Kafka\n• ERP/CMS: Odoo 15, WordPress, Elementor Pro, HubSpot CRM, Mailchimp, E-Invoicing",
    "mahdi.experience()": "PROFESSIONAL TIMELINE:\n[2026] Vertex Vision Ltd - Fullstack & DevSecOps Intern (Kafka, Redis, FastAPI, 9 Docker Services)\n[2025] Academic MedInsight - AI hospital readmissions, AWS, Kubernetes, Prometheus/Grafana\n[2025] Capgemini / Altran Telnet - Frontend Intern (React.js, Hugging Face AI APIs)\n[2023-2026] Freelance Developer - HubSpot, Mailchimp, CoDiT Virtual Events, Nexify Diarifood\n[2023] Quest SARL (Qweeby) - Odoo ERP & E-Invoicing Intern",
    "mahdi.projects()": "FLAGSHIP PROJECTS:\n1. Hospital Management with AI (Spring Boot 3, FastAPI, Kafka, Redis, Keycloak, Docker)\n2. VAERDIA DevSecOps Pipeline (SonarQube SAST, Trivy CVE, GitHub Actions, AWS K8s)\n3. Datanalyse Enterprise Redesign (WordPress, HubSpot CRM, Marketing Automation, SEO)\n4. Odoo Collaborative Platform (Odoo 15, E-Invoicing tax compliance, Python, PostgreSQL)\n5. Diarifood Digital Presence (Responsive culinary application, menu management)",
    "mahdi.education()": "ACADEMIC BACKGROUND:\n• Engineering Degree in Computer Science (Software Engineering) - Université SESAME (2023-2026)\n• Bachelor's Degree in Software Engineering - ISI Mahdia (2020-2023)\n• Baccalaureate in Computer Science (2019)",
    "mahdi.contact()": "DIRECT CONTACT INFO:\n• Email: mahdihmd11@gmail.com\n• Phone: +216 58 146 031\n• Location: Ariana, Tunisia\n• LinkedIn: https://www.linkedin.com/in/mahdi-hemdane1/",
    "mahdi.devops()": "Jumping to Vue 3 DevOps Pipeline Simulator... Scroll down to explore the interactive architecture!"
  }
};
