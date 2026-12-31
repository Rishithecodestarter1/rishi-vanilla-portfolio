window.PortfolioData = {
  profile: {
    name: "Rishi Nandan Choudhary",
    title: "Full-Stack Software Engineer",
    location: "Bengaluru, India",
    email: "rishinandan128@gmail.com",
    phone: "+91 9993329032",
    phoneHref: "tel:+919993329032",
    github: "https://github.com/Rishithecodestarter1",
    githubLabel: "Rishithecodestarter1",
    linkedin: "https://www.linkedin.com/in/rishinandanchoudhary/",
    resume: "assets/certificates/resume.pdf",
  },

  socialLinks: [
    {
      label: "GitHub",
      iconName: "github",
      href: "https://github.com/Rishithecodestarter1",
      external: true,
    },
    {
      label: "LinkedIn",
      iconName: "linkedin",
      href: "https://www.linkedin.com/in/rishinandanchoudhary/",
      external: true,
    },
    {
      label: "Email",
      iconName: "mail",
      href: "mailto:rishinandan128@gmail.com",
      external: false,
    },
  ],

  skills: [
    {
      group: "Frontend & UI",
      items: ["TypeScript", "JavaScript (ES6+)", "React", "Redux Toolkit", "Vite", "HTML5 & CSS3", "Responsive Design"],
    },
    {
      group: "Backend & Data",
      items: ["Node.js", "Express.js", "PostgreSQL", "SQL Transactions & Constraints", "MongoDB & Mongoose", "REST APIs", "Zod", "JWT Revocation"],
    },
    {
      group: "Testing & Tooling",
      items: ["Vitest", "Supertest", "Playwright E2E", "React Testing Library", "OpenAPI / Swagger", "ESLint", "Docker", "GitHub Actions CI"],
    },
  ],

  certifications: [
    {
      title: "B.Tech in Computer Science",
      issuer: "Chhattisgarh Swami Vivekanand Technical University · 2020",
      category: "Degree",
      file: "assets/certificates/degree-certificate.pdf",
    },
    {
      title: "Executive PG in AI-Powered Full Stack Development",
      issuer: "IIIT-Bangalore",
      category: "Full Stack",
      file: "assets/certificates/cert-iit-bangalore.jpg",
    },
    {
      title: "Full-Stack Web Development Internship",
      issuer: "Unified Mentor",
      category: "Internship",
      file: "assets/certificates/cert-unified-mentor.jpg",
    },
    {
      title: "Software Testing & Database Training",
      issuer: "QSpiders, Bengaluru",
      category: "QA & SQL",
      file: "assets/certificates/cert-qspiders.jpg",
    },
    {
      title: "Agile & Scrum Fundamentals",
      issuer: "Coursera",
      category: "Process",
      file: "assets/certificates/cert-agile-scrum.jpg",
    },
  ],

  projects: [
    {
      title: "BillCraft — GST Invoicing & Payment Reconciliation",
      featured: true,
      category: "Full Stack",
      status: "In Active Build",
      description:
        "B2B GST invoicing platform with integer-paise arithmetic, multi-tenant RBAC, atomic FY sequential numbering, idempotent payment tracking, CSV register export, and public portals.",
      engineeringNote:
        "Locks invoice counters via PostgreSQL FOR UPDATE, deduplicates retries via Idempotency-Key, sanitizes CSV exports, and passes 24 backend specs, 14 RTL tests, and Playwright E2E CI.",
      techStack: ["TypeScript", "React 19", "Redux Toolkit", "Express", "PostgreSQL", "Zod", "Playwright"],
      github: "",
      githubLabel: "Private Flagship Build",
      liveDemo: "",
      liveLabel: "In Active Development",
    },
    {
      title: "Techmiss3 Text Analyzer App",
      featured: true,
      category: "Full Stack",
      status: "Completed",
      description:
        "Full-stack workspace validating 10 passages (150–250 words each) across React and Express, generating a <=100-word synthesis plus stateful multi-turn Gemini follow-up Q&A.",
      engineeringNote:
        "Persists passages before calling Groq/Gemini, chains follow-ups with Interactions API previous_interaction_id and PostgreSQL re-seeding, and passes 17 backend, 3 frontend, and Playwright E2E checks.",
      techStack: ["React 19", "Node.js", "Express", "PostgreSQL", "JWT jti", "Gemini Interactions API", "Playwright", "CI"],
      github: "https://github.com/Rishithecodestarter1/text-analyzer-app",
      liveDemo: "",
      liveLabel: "Verified Local + CI",
    },
    {
      title: "MERN YouTube Clone",
      featured: false,
      category: "Full Stack",
      status: "Completed",
      description:
        "Video streaming capstone with seeded multi-category catalog, search filters, likes/dislikes, comment CRUD, channel management, and JWT authentication.",
      engineeringNote:
        "Separates owner-protected video/channel mutations from public catalog queries and includes a CLI JWT secret generator & verification script.",
      techStack: ["React", "Vite", "React Router", "Axios", "Node.js", "Express", "MongoDB", "JWT"],
      github: "https://github.com/Rishithecodestarter1/InternShala-Youtube-Project",
      liveDemo: "",
      liveLabel: "Source on GitHub",
    },
    {
      title: "ShoppyGlobe E-Commerce REST API",
      featured: false,
      category: "Backend",
      status: "Completed",
      description:
        "Node.js and Express backend API with Mongoose models for products, users, authentication, and JWT-protected shopping cart mutations.",
      engineeringNote:
        "Centralizes Express error handling and cart ownership checks verified against MongoDB.",
      techStack: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT", "bcryptjs"],
      github: "https://github.com/Rishithecodestarter1/Shoppyglobe",
      liveDemo: "",
      liveLabel: "Source on GitHub",
    },
    {
      title: "Junior Developer Training Coach",
      featured: false,
      category: "Full Stack",
      status: "Completed",
      description:
        "MERN learning tracker built around daily engineering tickets, bug logs, flashcards, and structured project checkpoints.",
      engineeringNote:
        "Combines Zod/middleware schema validation with full CRUD endpoints across MongoDB collections.",
      techStack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JWT"],
      github: "https://github.com/Rishithecodestarter1/junior-developer-training-coach",
      liveDemo: "",
      liveLabel: "Source on GitHub",
    },
    {
      title: "EV Charging Slot Booking",
      featured: false,
      category: "Frontend",
      status: "Completed",
      description:
        "Role-separated EV bunk management interface where operators configure slots and drivers locate nearby stations and manage bookings.",
      engineeringNote:
        "Enforces a 1-hour cancellation cutoff and integrates Google Maps markers with Firebase Auth and Firestore rules.",
      techStack: ["HTML5", "CSS3", "JavaScript ES Modules", "Firebase", "Google Maps API"],
      github: "https://github.com/Rishithecodestarter1/ev-charging-booking",
      liveDemo: "",
      liveLabel: "Source on GitHub",
    },
    {
      title: "Intervue QA Automation Task",
      featured: false,
      category: "QA",
      status: "Completed",
      description:
        "Automated Python login and search verification script paired with documented locators and execution results.",
      engineeringNote:
        "Isolates page locators cleanly and documents step-by-step pass verification.",
      techStack: ["Python", "Web Automation", "QA Reporting"],
      github: "https://github.com/Rishithecodestarter1/Intervue_QA_Task",
      liveDemo: "",
      liveLabel: "Source on GitHub",
    },
    {
      title: "Personal Developer Portfolio",
      featured: false,
      category: "Frontend",
      status: "Completed",
      description:
        "Zero-framework static portfolio built with semantic HTML, modular CSS custom properties, and vanilla JavaScript modules hosted on GitHub Pages.",
      engineeringNote:
        "Data-driven DOM rendering, persistent light/dark theme preference, keyboard-accessible mobile drawer, and zero external runtime libraries.",
      techStack: ["HTML5", "CSS3", "Vanilla JS", "GitHub Pages"],
      github: "https://github.com/Rishithecodestarter1/rishi-vanilla-portfolio",
      liveDemo: "https://rishithecodestarter1.github.io/rishi-vanilla-portfolio/",
      liveLabel: "Live Site",
    },
  ],
};
