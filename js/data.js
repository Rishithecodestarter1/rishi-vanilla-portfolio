// Portfolio content is stored here so updates do not require editing HTML.
window.PortfolioData = {
  profile: {
    name: "Rishi Nandan Choudhary",
    title: "Backend-leaning Full-Stack Developer",
    location: "Bengaluru, Karnataka, India",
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
      icon: "GH",
      href: "https://github.com/Rishithecodestarter1",
      external: true,
    },
    {
      label: "LinkedIn",
      icon: "in",
      href: "https://www.linkedin.com/in/rishinandanchoudhary/",
      external: true,
    },
    {
      label: "Email",
      icon: "@",
      href: "mailto:rishinandan128@gmail.com",
      external: false,
    },
    {
      label: "Phone",
      icon: "Ph",
      href: "tel:+919993329032",
      external: false,
    },
  ],

  skills: [
    {
      group: "Frontend",
      status: "Comfortable",
      items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React", "Redux Toolkit", "TypeScript (Practicing)", "Vite", "Responsive Design"],
    },
    {
      group: "Backend",
      status: "Practicing",
      items: ["Node.js", "Express.js", "REST APIs", "JWT Auth & Revocation", "Zod Validation", "Error Handling"],
    },
    {
      group: "Database",
      status: "Practicing",
      items: ["PostgreSQL", "SQL Constraints & Transactions", "MongoDB", "Mongoose"],
    },
    {
      group: "Testing and DevOps",
      status: "Practicing",
      items: ["Playwright E2E", "Vitest & Supertest", "Postman / Swagger", "ESLint", "Docker & CI", "Git & GitHub"],
    },
    {
      group: "Currently Mastering",
      status: "Learning",
      items: ["Strict TypeScript", "SQL Row Locking & Idempotency", "Cloud Deployment (Render/Vercel/Neon)", "DSA Fundamentals"],
    },
  ],

  services: [
    {
      icon: "UI",
      title: "Frontend Development",
      description:
        "Responsive websites and clean user interfaces using HTML, CSS, JavaScript, and React fundamentals.",
    },
    {
      icon: "API",
      title: "Backend API Development",
      description:
        "REST API development with Node.js, Express.js, MongoDB, JWT authentication, and clean route structure.",
    },
    {
      icon: "FS",
      title: "Full-Stack Project Building",
      description:
        "End-to-end project building with frontend, backend, database, authentication, and documentation.",
    },
    {
      icon: "QA",
      title: "Manual Testing and QA Support",
      description:
        "Test cases, bug reporting, defect tracking, API testing, and quality-focused feedback.",
    },
    {
      icon: "WEB",
      title: "Portfolio and Landing Page Development",
      description:
        "Simple, responsive, recruiter-friendly websites for students, beginners, and small projects.",
    },
    {
      icon: "AI",
      title: "AI-Assisted Productivity Workflows",
      description:
        "Using Gen AI tools carefully for planning, documentation, debugging, and learning support.",
    },
  ],

  certifications: [
    {
      title: "Executive PG in AI-Powered Full Stack Development",
      issuer: "IIT Bangalore / IIIT-B related learning",
      category: "Full Stack and AI",
      file: "assets/certificates/cert-iit-bangalore.jpg",
    },
    {
      title: "B.Tech in Computer Science",
      issuer: "Chhattisgarh Swami Vivekanand Technical University",
      category: "Degree",
      file: "assets/certificates/degree-certificate.pdf",
    },
    {
      title: "Software Testing and Database Training",
      issuer: "QSpiders, Bengaluru",
      category: "Testing",
      file: "assets/certificates/cert-qspiders.jpg",
    },
    {
      title: "Full-Stack Web Development Internship",
      issuer: "Unified Mentor",
      category: "Internship",
      file: "assets/certificates/cert-unified-mentor.jpg",
    },
    {
      title: "Agile and Scrum Fundamentals",
      issuer: "Coursera",
      category: "Agile",
      file: "assets/certificates/cert-agile-scrum.jpg",
    },
  ],

  projects: [
    {
      title: "Techmiss3 Text Analyzer App",
      category: "Full Stack",
      status: "Completed",
      description:
        "A full-stack AI text synthesis platform where authenticated users submit 10 passages (150–250 words each) and receive one combined LLM analysis strictly capped at <=100 words in backend code and PostgreSQL constraints.",
      techStack: ["React 19", "Vite", "Node.js", "Express", "PostgreSQL", "JWT Revocation", "Groq / Gemini SDK", "Playwright", "Docker", "GitHub Actions"],
      github: "https://github.com/Rishithecodestarter1/text-analyzer-app",
      liveDemo: "",
      liveLabel: "Cloud Deploy Pending",
      learningPoints: [
        "Transactional SQL storage before AI calls",
        "3-layer programmatic <=100-word output cap",
        "Server-side JWT jti revocation & 403 isolation",
        "OpenAPI /api-docs Swagger documentation",
        "Unit, Supertest & Playwright E2E verification",
      ],
    },
    {
      title: "BillCraft — GST Invoicing & Payments (Active Flagship)",
      category: "Full Stack",
      status: "In Progress (Week 2 of 6)",
      description:
        "An active 6-week TypeScript B2B invoicing and payment reconciliation platform featuring integer-paise GST math (CGST+SGST vs IGST), gap-free fiscal-year numbering, and idempotent payment tracking.",
      techStack: ["React 19", "TypeScript", "Redux Toolkit", "Node.js", "Express", "Zod", "PostgreSQL", "Vitest", "GitHub Actions"],
      github: "",
      githubLabel: "Private Flagship Build",
      liveDemo: "",
      liveLabel: "Active Build (Weeks 1–6)",
      learningPoints: [
        "Integer-paise arithmetic avoiding float drift",
        "Strict TypeScript & Zod schema validation",
        "PostgreSQL migrations & constraint design",
        "Redux Toolkit async slices & RTL tests",
      ],
    },
    {
      title: "MERN YouTube Clone",
      category: "Full Stack",
      status: "Completed",
      description:
        "A MERN stack capstone project with video feed, video playback, search, filters, likes/dislikes, comments, channel management, and JWT authentication.",
      techStack: ["React", "Vite", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Axios", "React Router"],
      github: "https://github.com/Rishithecodestarter1/InternShala-Youtube-Project",
      liveDemo: "",
      liveLabel: "Live Demo Coming Soon",
      learningPoints: [
        "Full-stack folder structure",
        "JWT authentication",
        "Video and comment APIs",
        "React state and routing",
        "Backend/frontend connection",
      ],
    },
    {
      title: "ShoppyGlobe E-Commerce Backend API",
      category: "Backend",
      status: "Completed",
      description:
        "A Node.js and Express REST API for an e-commerce app with MongoDB, Mongoose models, product routes, user authentication, and JWT-protected cart operations.",
      techStack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "bcryptjs", "dotenv", "cors", "Thunder Client"],
      github: "https://github.com/Rishithecodestarter1/Shoppyglobe",
      liveDemo: "",
      liveLabel: "Live Demo Coming Soon",
      learningPoints: [
        "REST API design",
        "Authentication and authorization",
        "Cart CRUD operations",
        "Error handling",
        "API testing",
      ],
    },
    {
      title: "Junior Developer Training Coach",
      category: "Full Stack",
      status: "Completed",
      description:
        "A beginner-friendly full-stack learning app that helps career switchers and students build daily proof through learning tickets, bug logs, flashcards, project tracking, GitHub habits, and a 90-day roadmap.",
      techStack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT"],
      github: "https://github.com/Rishithecodestarter1/junior-developer-training-coach",
      liveDemo: "",
      liveLabel: "Live Demo Coming Soon",
      learningPoints: [
        "Protected dashboard",
        "CRUD features",
        "Learning roadmap data",
        "MERN app structure",
        "Real-world student-focused product thinking",
      ],
    },
    {
      title: "EV Charging Slot Booking System",
      category: "Frontend",
      status: "Completed",
      description:
        "A frontend web app for EV charging bunk management where admins manage bunks and slots, and users can search nearby bunks, view availability, book slots, and cancel bookings.",
      techStack: [
        "HTML5",
        "CSS3",
        "JavaScript ES Modules",
        "Firebase Authentication",
        "Firestore",
        "Firebase Storage",
        "Firebase Hosting",
        "Google Maps JavaScript API",
      ],
      github: "https://github.com/Rishithecodestarter1/ev-charging-booking",
      liveDemo: "",
      liveLabel: "Live Demo Coming Soon",
      learningPoints: [
        "Firebase authentication",
        "Role-based user/admin flow",
        "Firestore data modeling",
        "Google Maps integration",
        "Static frontend deployment",
      ],
    },
    {
      title: "Intervue QA Task",
      category: "QA",
      status: "Completed",
      description:
        "A QA-focused project showing setup discipline, test task structure, and practical software testing workflow.",
      techStack: ["Python", "QA Testing", "Manual Testing Workflow", "Documentation"],
      github: "https://github.com/Rishithecodestarter1/Intervue_QA_Task",
      liveDemo: "",
      liveLabel: "Live Demo Coming Soon",
      learningPoints: ["QA setup", "Testing discipline", "Documentation", "Bug-focused thinking"],
    },
    {
      title: "Personal Developer Portfolio",
      category: "Frontend",
      status: "Completed",
      description:
        "A responsive portfolio website built to present my skills, projects, certificates, contact details, and career direction in a clean recruiter-friendly format.",
      techStack: ["HTML5", "CSS3", "Vanilla JavaScript", "GitHub Pages"],
      github: "https://github.com/Rishithecodestarter1/rishi-vanilla-portfolio",
      liveDemo: "https://rishithecodestarter1.github.io/rishi-vanilla-portfolio/",
      liveLabel: "Live Portfolio",
      learningPoints: [
        "Responsive design",
        "DOM manipulation",
        "Data-driven project rendering",
        "SEO basics",
        "Static deployment workflow",
      ],
    },
  ],
};
