export type Locale = "spanish" | "english";

export type ProjectCategory = "all" | "web" | "commerce" | "systems";

export interface ProjectItem {
  id: string;
  image: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  stack: string[];
  description: {
    spanish: string;
    english: string;
  };
  btnGit: string;
  btnLive: string;
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: {
    spanish: string;
    english: string;
  };
  summary: {
    spanish: string;
    english: string;
  };
  items: string[];
}

export interface ExperienceItem {
  id: string;
  period: {
    spanish: string;
    english: string;
  };
  company: string;
  role: {
    spanish: string;
    english: string;
  };
  stack: string;
  summary: {
    spanish: string;
    english: string;
  };
  bullets: {
    spanish: string[];
    english: string[];
  };
}

export interface EducationItem {
  id: string;
  period: string;
  degree: {
    spanish: string;
    english: string;
  };
  institution: string;
  location: string;
}

export interface AchievementItem {
  id: string;
  title: {
    spanish: string;
    english: string;
  };
  detail: {
    spanish: string;
    english: string;
  };
}

export const portfolioLinks = {
  github: "https://github.com/Manuelp1345",
  linkedin: "https://www.linkedin.com/in/manuel-puente-148091142/",
  email: "Manuelp1345@gmail.com",
  phone: "+58 424-774-7455",
  location: "Ejido, Edo. Mérida, Venezuela",
  website: "https://manueldev.web.app/",
  contactEndpoint: "https://api-nest-nu.vercel.app/contact",
};

export const projectsData: ProjectItem[] = [
  {
    id: "cronokart",
    image: "/img/cronokart.png",
    title: "CronoKart (RECOVA'S Karts)",
    category: "systems",
    stack: [
      "Electron",
      "React",
      "Node.js",
      "WebSockets",
      "SQLite",
      "SerialPort",
      "ESP32 / IR",
    ],
    description: {
      spanish:
        "Sistema integral de cronometraje de karts por infrarrojo (hardware + software): comunicación en tiempo real vía puerto serial y WebSockets, panel de operador, pantalla TV de pista, informes automáticos de salud del pórtico y empaquetado de escritorio con Electron.",
      english:
        "End-to-end infrared kart timing system (hardware + software): real-time SerialPort and WebSocket telemetry, operator console, live track TV display, automated gate health reports, and Electron desktop packaging.",
    },
    btnGit: "",
    btnLive: "",
    featured: true,
  },
  {
    id: "club34",
    image: "/img/club34.png",
    title: "CLUB34 — Tienda & Inventario",
    category: "commerce",
    stack: ["Next.js", "Node.js", "TypeScript", "API REST", "Inventario", "E-Commerce"],
    description: {
      spanish:
        "Tienda en línea y sistema de gestión de inventario desarrollados a medida para un emprendimiento local de ropa deportiva y fitness, con catálogo dinámico, compras en USD o bolívares y backend propio.",
      english:
        "Custom online storefront and inventory management system built for a local activewear brand, featuring dynamic catalog management, multi-currency checkout (USD/VES), and a dedicated backend API.",
    },
    btnGit: "",
    btnLive: "https://club34store.com/",
    featured: true,
  },
  {
    id: "play-trading",
    image: "/img/pt.png",
    title: "Play-Trading",
    category: "commerce",
    stack: ["React.js", "TypeScript", "Material UI", "Styled-Components", "Firebase"],
    description: {
      spanish:
        "Plataforma de trading deportivo desarrollada con React.js, TypeScript, Material UI, Styled-Components y Firebase.",
      english:
        "Sports trading platform built with React.js, TypeScript, Material UI, Styled-Components, and Firebase.",
    },
    btnGit: "",
    btnLive: "https://play-trading.com/",
    featured: true,
  },
  {
    id: "certidigital",
    image: "/img/cd.png",
    title: "Certidigital",
    category: "web",
    stack: ["PHP", "Bootstrap 5", "CSS", "HTML", "QR & Firma Digital"],
    description: {
      spanish:
        "Plataforma web para SolTech Group que permite a ciudadanos en Colombia emitir certificaciones de ingresos en línea con firma digital y verificación por código QR.",
      english:
        "Web platform built for SolTech Group enabling Colombians to generate income certifications online with digital signatures and QR verification.",
    },
    btnGit: "",
    btnLive: "https://www.certidigital.com.co/index.php",
    featured: true,
  },
  {
    id: "soltech-redesign",
    image: "/img/stn.png",
    title: "SolTech Group (Re-Design)",
    category: "web",
    stack: ["React.js", "TypeScript", "Material UI", "Styled-Components"],
    description: {
      spanish:
        "Rediseño completo del sitio corporativo para la empresa colombiana de soluciones tecnológicas SolTech Group.",
      english:
        "Full corporate website redesign for Colombian technology solutions company SolTech Group.",
    },
    btnGit: "",
    btnLive: "https://www.soltechgroup.net/",
    featured: true,
  },
  {
    id: "pivot-mkt",
    image: "/img/pivot.webp",
    title: "Pivot MKT (Shopify App)",
    category: "commerce",
    stack: ["Next.js", "Shopify", "Stripe", "Square", "Material UI"],
    description: {
      spanish:
        "Integración de la plataforma Pivot MKT con Shopify, Stripe y Square desarrollada con Next.js y Material UI.",
      english:
        "Integration of the Pivot MKT platform with Shopify, Stripe, and Square built with Next.js and Material UI.",
    },
    btnGit: "",
    btnLive: "",
  },
  {
    id: "santos-manjares",
    image: "/img/sm.jpg",
    title: "Santos Manjares",
    category: "web",
    stack: ["HTML", "CSS", "JavaScript", "GitHub"],
    description: {
      spanish:
        "Sitio web para restaurante de carnes en Argentina, desarrollado junto a Santiago Mederos con flujo colaborativo en GitHub.",
      english:
        "Website for a steakhouse in Argentina, built alongside teammate Santiago Mederos via collaborative GitHub workflow.",
    },
    btnGit: "https://github.com/Manuelp1345/Santos-Manjares",
    btnLive: "https://santos-manjares.vercel.app/",
  },
  {
    id: "sistema-v2",
    image: "/img/sistema2.png",
    title: "U.E José Enrique Arias v2",
    category: "systems",
    stack: ["Electron.js", "React.js", "TypeScript", "MariaDB", "TypeORM"],
    description: {
      spanish:
        "Sistema de escritorio de gestión administrativa y control de estudios (proyecto de título en Ingeniería Informática) construido con Electron.js, React, TypeScript, MariaDB y TypeORM.",
      english:
        "Desktop academic management and grading system (Computer Engineering capstone project) built with Electron.js, React, TypeScript, MariaDB, and TypeORM.",
    },
    btnGit: "https://github.com/Manuelp1345/Sistema-de-notas-v2",
    btnLive: "",
  },
  {
    id: "sistema-v1",
    image: "/img/sistema.jpg",
    title: "U.E José Enrique Arias",
    category: "systems",
    stack: ["PHP", "MariaDB", "JavaScript", "Bootstrap 5"],
    description: {
      spanish:
        "Primera generación del sistema web automatizado de calificaciones con PHP, MariaDB y Bootstrap 5.",
      english:
        "First-generation automated grading web system built with PHP, MariaDB, JavaScript, and Bootstrap 5.",
    },
    btnGit: "https://github.com/Manuelp1345/SIstema-Jose-Enrique-Arias",
    btnLive: "",
  },
  {
    id: "soltech-v1",
    image: "/img/stg.jpg",
    title: "SolTech Group (v1)",
    category: "web",
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap 4"],
    description: {
      spanish:
        "Primera versión corporativa para SolTech Group construida con HTML, CSS, JavaScript y Bootstrap 4.",
      english:
        "Initial corporate site for SolTech Group developed with HTML, CSS, JavaScript, and Bootstrap 4.",
    },
    btnGit: "",
    btnLive: "",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    title: {
      spanish: "Backend, APIs & Datos",
      english: "Backend, APIs & Data",
    },
    summary: {
      spanish:
        "Diseño de APIs RESTful y GraphQL sólidas, migraciones desde .NET y bases de datos relacionales y documentales.",
      english:
        "Resilient RESTful and GraphQL APIs, .NET-to-Node.js migrations, and relational/document database modeling.",
    },
    items: [
      "Node.js",
      "TypeScript",
      "Express.js",
      "GraphQL",
      "Apollo",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    id: "frontend",
    title: {
      spanish: "Frontend & Mobile",
      english: "Frontend & Mobile",
    },
    summary: {
      spanish:
        "Desarrollo y optimización de interfaces web y móviles de alto rendimiento con React, Next.js y React Native.",
      english:
        "Building and optimizing high-craft web and mobile interfaces with React, Next.js, and React Native.",
    },
    items: ["React.js", "Next.js", "React Native", "JavaScript", "Material UI"],
  },
  {
    id: "commerce",
    title: {
      spanish: "Pagos & E-Commerce",
      english: "Payments & Commerce",
    },
    summary: {
      spanish:
        "Integraciones seguras en producción con pasarelas de pago y ecosistemas comerciales.",
      english:
        "Secure production integrations across payment gateways and commerce platforms.",
    },
    items: ["Shopify", "Stripe", "Square"],
  },
  {
    id: "ai-workflow",
    title: {
      spanish: "IA, DevOps & Flujo",
      english: "AI, DevOps & Workflow",
    },
    summary: {
      spanish:
        "Despliegue y administración en VPS propia con Dokploy, mantenimiento de sistemas en producción (CronoKart, CLUB34) y desarrollo asistido con Claude y ChatGPT aplicando SDD y Superpowers.",
      english:
        "Self-hosted VPS deployments with Dokploy, ongoing production operations (CronoKart, CLUB34), and AI-assisted engineering with Claude and ChatGPT using SDD and Superpowers.",
    },
    items: [
      "Dokploy",
      "VPS / Linux",
      "Claude",
      "ChatGPT",
      "SDD (Spec-Driven Dev)",
      "Superpowers",
      "Electron.js",
      "Git",
      "GitHub",
    ],
  },
];

export const experienceData: ExperienceItem[] = [
  {
    id: "insightt",
    period: {
      spanish: "Ago 2024 — Actualidad",
      english: "Aug 2024 — Present",
    },
    company: "Insightt.io",
    role: {
      spanish: "Full Stack & Mobile Developer",
      english: "Full Stack & Mobile Developer",
    },
    stack: "React.js · React Native · Node.js · GraphQL · Apollo · MySQL",
    summary: {
      spanish:
        "Desarrollo y optimización de vistas web y móviles con React y React Native, más desarrollo backend con Node.js, GraphQL, Apollo y MySQL.",
      english:
        "Building and optimizing web and mobile views with React.js and React Native alongside Node.js, GraphQL, Apollo, and MySQL backend services.",
    },
    bullets: {
      spanish: [
        "Desarrollo de nuevas vistas con React.js y React Native.",
        "Optimización de vistas existentes utilizando prácticas actualizadas.",
        "Soporte y desarrollo de backend con Node.js y GraphQL.",
        "Manejo de bases de datos con MySQL y Apollo.",
      ],
      english: [
        "Built new web and mobile views using React.js and React Native.",
        "Optimized existing views with modern performance and architecture practices.",
        "Developed and maintained backend services with Node.js and GraphQL.",
        "Managed data layers with MySQL and Apollo.",
      ],
    },
  },
  {
    id: "foco-en-obra",
    period: {
      spanish: "Sep 2023 — Jul 2024",
      english: "Sep 2023 — Jul 2024",
    },
    company: "Foco en Obra",
    role: {
      spanish: "Full Stack JavaScript Developer",
      english: "Full Stack JavaScript Developer",
    },
    stack: "Node.js · TypeScript · Express.js · React.js · Migración .NET",
    summary: {
      spanish:
        "Desarrollo de API en Node.js con TypeScript y Express.js para migrar un servicio existente en .NET, además de nuevas vistas y funcionalidades en React.js.",
      english:
        "Built a Node.js, TypeScript, and Express.js API to migrate a legacy .NET API and deliver new product capabilities alongside React.js views.",
    },
    bullets: {
      spanish: [
        "Desarrollo de una API en Node.js con TypeScript y Express.js para migrar una API existente en .NET y crear nuevas funcionalidades.",
        "Creación de nuevas vistas y funcionalidades para un sistema existente en React.js.",
      ],
      english: [
        "Engineered a Node.js + TypeScript + Express.js API migrating legacy .NET endpoints and adding new features.",
        "Delivered new views and capabilities for an existing React.js platform.",
      ],
    },
  },
  {
    id: "cobuild-lab",
    period: {
      spanish: "Sep 2021 — Ago 2023",
      english: "Sep 2021 — Aug 2023",
    },
    company: "Cobuild Lab",
    role: {
      spanish: "Full Stack Developer & Tech Lead (Dealy Web)",
      english: "Full Stack Developer & Tech Lead (Dealy Web)",
    },
    stack: "Next.js · React.js · Node.js · Shopify · Stripe · Square",
    summary: {
      spanish:
        "Implementación de transacciones seguras en Dinerazo (México), integración de Pivot MKT con Shopify, Stripe y Square, y liderazgo técnico de Dealy Web.",
      english:
        "Implemented secure online payment flows for Dinerazo (Mexico), integrated Pivot MKT with Shopify, Stripe, and Square, and led the Dealy Web team.",
    },
    bullets: {
      spanish: [
        'Trabajó en la plataforma de pagos "Dinerazo" implementando funciones seguras para transacciones en línea.',
        'Participó en la integración de "Pivot MKT" con Shopify, Stripe y Square.',
        'Lideró un equipo en el desarrollo de "Dealy Web", plataforma inmobiliaria para gestión de propiedades y contratos, desde la arquitectura hasta implementación y pruebas.',
      ],
      english: [
        'Implemented secure online transaction features for the "Dinerazo" payments platform in Mexico.',
        'Integrated "Pivot MKT" with Shopify, Stripe, and Square.',
        'Led a team building "Dealy Web", a real-estate property and contract management platform, from architecture through testing.',
      ],
    },
  },
];

export const educationData: EducationItem[] = [
  {
    id: "ing-informatica",
    period: "2023 — 2024",
    degree: {
      spanish: "Ingeniería Informática",
      english: "B.S. in Computer Engineering",
    },
    institution: 'UPTM "Kléber Ramírez"',
    location: "Ejido, Edo. Mérida, Venezuela",
  },
  {
    id: "tsu-informatica",
    period: "2019 — 2022",
    degree: {
      spanish: "TSU en Informática",
      english: "Associate Degree in Computer Science (TSU)",
    },
    institution: 'UPTM "Kléber Ramírez"',
    location: "Ejido, Edo. Mérida, Venezuela",
  },
];

export const achievementsData: AchievementItem[] = [
  {
    id: "ach-pivot",
    title: {
      spanish: "Integración de plataformas",
      english: "Commerce Platform Integrations",
    },
    detail: {
      spanish:
        'Parte del equipo encargado de integrar "Pivot MKT" con Shopify, Stripe y Square.',
      english:
        'Core team member integrating "Pivot MKT" with Shopify, Stripe, and Square.',
    },
  },
  {
    id: "ach-sistema",
    title: {
      spanish: "Sistema de gestión educativa",
      english: "Academic Management System",
    },
    detail: {
      spanish:
        "Desarrollé un sistema informático para mejorar la gestión administrativa y control de estudios en una institución educativa, obteniendo mi título de Ingeniero Informático.",
      english:
        "Built an administrative and academic control software system for an educational institution as my Computer Engineering capstone.",
    },
  },
  {
    id: "ach-dinerazo",
    title: {
      spanish: "Plataforma de pagos a escala",
      english: "High-Scale Payments Platform",
    },
    detail: {
      spanish:
        'Contribuí en "Dinerazo", plataforma de pagos de servicios en México, implementando funcionalidades seguras y eficientes.',
      english:
        'Contributed secure, high-reliability payment features to "Dinerazo", a large-scale bill payments platform in Mexico.',
    },
  },
];

export const copyByLocale = {
  spanish: {
    nav: [
      { label: "Inicio", href: "#void-hero" },
      { label: "Perfil", href: "#capabilities" },
      { label: "Proyectos", href: "#works" },
      { label: "Experiencia", href: "#experience" },
      { label: "Contacto", href: "#contact" },
    ],
    cvButton: "CV",
    heroRole: "Ingeniero en Informática · Full Stack JavaScript",
    heroSummary:
      "6 años desarrollando aplicaciones web y móviles en producción con React, Next.js, React Native, Node.js, TypeScript, GraphQL, Shopify y Stripe.",
    heroPrimaryCta: "Explorar Proyectos",
    heroSecondaryCta: "Ver / Descargar CV",
    scrollCue: "Desliza para entrar",
    aboutHeading: "Arquitectura robusta detrás, fluidez total delante.",
    aboutBody1:
      "Soy Ingeniero en Informática con 6 años de experiencia desarrollando aplicaciones web y móviles en los sectores público y privado. Mi mayor fortaleza está en el backend con Node.js, TypeScript, Express y GraphQL, combinada con interfaces rápidas en React, Next.js y React Native.",
    aboutBody2:
      "He liderado equipos desde la arquitectura hasta pruebas (Dealy Web), migrado APIs de .NET a Node.js (Foco en Obra), opero mi propia VPS con Dokploy para despliegues y mantengo en producción tanto CronoKart como la tienda e inventario de CLUB34. Además, uso Claude y ChatGPT de forma profesional con SDD (Spec-Driven Development) y Superpowers para elevar la calidad y velocidad de cada entrega.",
    beyondHeading: "Más allá del código",
    beyondBody:
      "Soy curioso y autodidacta por naturaleza —incluso aprendí a tocar guitarra por mi cuenta—, disfruto apoyar a mi equipo de trabajo, explorar nuevas herramientas del ecosistema tech y despejar la mente saliendo de aventura en moto.",
    skillsHeading: "Ecosistema Técnico",
    worksHeading: "Proyectos en Producción",
    worksSubheading:
      "Diez entregas reales entre sistemas de hardware/software en tiempo real, e-commerce con inventario, integraciones Shopify/Stripe y plataformas web.",
    filters: {
      all: "Todos",
      web: "Web Apps",
      commerce: "Comercio & SaaS",
      systems: "Sistemas",
    },
    liveLabel: "Ver en vivo",
    codeLabel: "Código",
    privateLabel: "Proyecto privado",
    experienceHeading: "Trayectoria",
    experienceNote:
      "Ingeniero en Informática (UPTM Kléber Ramírez) · 6 años construyendo productos en Insightt.io, Foco en Obra y Cobuild Lab.",
    downloadCvFull: "Abrir / Imprimir CV",
    contactHeading: "Hablemos de tu próximo proyecto o equipo.",
    contactSubheading:
      "Escríbeme directamente desde aquí o por correo y te responderé lo antes posible.",
    fieldName: "Nombre",
    fieldEmail: "Correo electrónico",
    fieldMessage: "Mensaje",
    placeholderName: "Tu nombre o empresa",
    placeholderEmail: "correo@ejemplo.com",
    placeholderMessage: "Cuéntame sobre el puesto o proyecto...",
    errName: "Por favor ingresa tu nombre.",
    errEmailInvalid: "Ingresa un correo electrónico válido.",
    errEmailRequired: "Por favor ingresa tu correo electrónico.",
    errMessage: "Por favor escribe un mensaje.",
    sendButton: "Enviar mensaje",
    sendingButton: "Enviando...",
    successMsg: "Mensaje enviado con éxito. Te responderé pronto.",
    errorMsg:
      "No se pudo enviar el mensaje en este momento. Intenta de nuevo o escríbeme directamente a Manuelp1345@gmail.com.",
    footerRights: "Manuel Puente — Ingeniero en Informática",
  },
  english: {
    nav: [
      { label: "Home", href: "#void-hero" },
      { label: "Profile", href: "#capabilities" },
      { label: "Projects", href: "#works" },
      { label: "Experience", href: "#experience" },
      { label: "Contact", href: "#contact" },
    ],
    cvButton: "CV",
    heroRole: "Computer Engineer · Full Stack JavaScript",
    heroSummary:
      "6 years shipping production web and mobile apps with React, Next.js, React Native, Node.js, TypeScript, GraphQL, Shopify, and Stripe.",
    heroPrimaryCta: "Explore Projects",
    heroSecondaryCta: "View / Download CV",
    scrollCue: "Scroll to enter",
    aboutHeading: "Solid architecture underneath, effortless craft up front.",
    aboutBody1:
      "I'm a Computer Engineer with 6 years of experience building web and mobile applications across public and private sectors. My strongest edge lies in backend systems with Node.js, TypeScript, Express, and GraphQL, paired with responsive frontends in React, Next.js, and React Native.",
    aboutBody2:
      "I've led engineering teams from architecture to QA (Dealy Web), migrated legacy .NET APIs to Node.js (Foco en Obra), self-host deployments on my own VPS with Dokploy, and maintain CronoKart and CLUB34 in production. I also use Claude and ChatGPT professionally with SDD (Spec-Driven Development) and Superpowers to raise code quality and delivery speed.",
    beyondHeading: "Beyond the code",
    beyondBody:
      "Naturally curious and self-taught — I even taught myself to play guitar. I love backing up my teammates, exploring new ideas across software engineering, and heading out on motorcycle adventures.",
    skillsHeading: "Technical Stack",
    worksHeading: "Shipped Work",
    worksSubheading:
      "Ten real deliverables spanning real-time hardware/software systems, e-commerce with inventory, Shopify/Stripe integrations, and web platforms.",
    filters: {
      all: "All",
      web: "Web Apps",
      commerce: "Commerce & SaaS",
      systems: "Systems",
    },
    liveLabel: "Live site",
    codeLabel: "Source",
    privateLabel: "Private build",
    experienceHeading: "Experience",
    experienceNote:
      "B.S. in Computer Engineering (UPTM Kléber Ramírez) · 6 years shipping software at Insightt.io, Foco en Obra, and Cobuild Lab.",
    downloadCvFull: "Open / Print CV",
    contactHeading: "Let's talk about your next role or product.",
    contactSubheading:
      "Send a message here or email me directly and I'll get back to you as soon as possible.",
    fieldName: "Name",
    fieldEmail: "Email",
    fieldMessage: "Message",
    placeholderName: "Your name or company",
    placeholderEmail: "you@example.com",
    placeholderMessage: "Tell me about the role or project...",
    errName: "Please enter your name.",
    errEmailInvalid: "Please enter a valid email address.",
    errEmailRequired: "Please enter your email address.",
    errMessage: "Please write a message.",
    sendButton: "Send message",
    sendingButton: "Sending...",
    successMsg: "Message sent successfully. I'll reply soon.",
    errorMsg:
      "Could not send the message right now. Please try again or email Manuelp1345@gmail.com directly.",
    footerRights: "Manuel Puente — Computer Engineer",
  },
} as const;
