export const GITHUB_USERNAME = "venukaringula";

export const PROFILE = {
  name: "Venu Karingula",
  initials: "VK",
  role: "Software Developer",
  tagline: "Software Developer • React.js, JavaScript & Python",
  location: "Siddipet, Telangana",
  phone: "+91 9030114659",
  email: "venukaringula9666@gmail.com",
  linkedin: "https://www.linkedin.com/in/venu-karingula-a96112371",
  github: "https://github.com/venukaringula",
  avatarFallback: "https://avatars.githubusercontent.com/u/313889138?v=4",
  resumePath: "/Venu_Karingula_Resume.pdf",
  availability: "Available for Entry-Level Software Developer Roles • Siddipet, Telangana",
  summary:
    "Entry-level Software Developer with 300+ hours of hands-on coding experience and 30+ Data Structures and Algorithms problems solved. Skilled in Python, JavaScript, SQL, HTML5, and CSS3, with practical experience building responsive web applications using React.js. Experienced in integrating REST APIs, managing application state, and implementing LocalStorage. Familiar with Django and Generative AI fundamentals."
};

export const FALLBACK_GITHUB_PROFILE = {
  login: "venukaringula",
  name: "Venu",
  avatar_url: "https://avatars.githubusercontent.com/u/313889138?v=4",
  public_repos: 3,
  followers: 0,
  following: 0,
  created_at: "2026-08-06T14:18:05Z",
  updated_at: "2026-11-09T13:55:56Z"
};

export const FALLBACK_GITHUB_REPOS = [
  {
    name: "Focusboard",
    html_url: "https://github.com/venukaringula/Focusboard",
    homepage: "https://focusboard-mu-gilt.vercel.app",
    description: "A responsive task management dashboard built with React",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    created_at: "2026-11-22T06:46:28Z",
    updated_at: "2026-11-22T06:55:51Z",
    pushed_at: "2026-11-22T07:58:51Z"
  },
  {
    name: "MovieSearchApp",
    html_url: "https://github.com/venukaringula/MovieSearchApp",
    homepage: "https://movie-search-app-sandy-omega.vercel.app",
    description: null,
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    created_at: "2026-09-29T11:50:04Z",
    updated_at: "2026-11-20T10:24:37Z",
    pushed_at: "2026-10-01T12:46:45Z"
  },
  {
    name: "student-attendance-tracker",
    html_url: "https://github.com/venukaringula/student-attendance-tracker",
    homepage: "https://student-attendance-tracker-lac.vercel.app",
    description:
      "A React-based student attendance tracker with add, update, edit, delete and local storage functionality.",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    created_at: "2026-09-23T05:16:27Z",
    updated_at: "2026-11-20T10:24:38Z",
    pushed_at: "2026-09-23T05:56:53Z"
  }
];

export const PROJECT_OVERRIDES = {
  Focusboard: {
    title: "Focusboard",
    eyebrow: "REACT.JS • TASK DASHBOARD • VERCEL",
    previewType: "focusboard",
    stack: ["React.js", "JavaScript", "HTML5", "CSS3", "Vercel"],
    modalStack: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsive UI", "Vercel"],
    summary:
      "A responsive task management dashboard built with React.js to organize tasks, track daily progress, and streamline focus workflows.",
    bullets: [
      "Built a responsive task management dashboard using React.js and modern JavaScript (ES6+).",
      "Structured clean, modular UI components for organizing tasks and tracking status.",
      "Deployed live on Vercel with source code hosted on GitHub."
    ],
    liveUrl: "https://focusboard-mu-gilt.vercel.app"
  },
  MovieSearchApp: {
    title: "Movie Search App",
    eyebrow: "REACT.JS • REST API • LOCALSTORAGE",
    previewType: "movie",
    stack: ["React.js", "JavaScript", "REST API", "LocalStorage"],
    modalStack: ["React.js", "JavaScript (ES6+)", "OMDb REST API", "Fetch API", "LocalStorage", "Vercel"],
    summary:
      "A responsive movie discovery web application built with React.js and the OMDb REST API, enabling users to search titles, inspect movie details, and bookmark favorites across sessions.",
    bullets: [
      "Developed a responsive movie search application using React.js and OMDb REST API to fetch and display movie details.",
      "Implemented search, favorites, and data persistence using Fetch API, async/await, and LocalStorage.",
      "Built reusable React components and deployed the application using Vercel."
    ],
    liveUrl: "https://movie-search-app-sandy-omega.vercel.app/"
  },
  "student-attendance-tracker": {
    title: "Student Attendance Tracker",
    eyebrow: "REACT HOOKS • CRUD • LOCALSTORAGE",
    previewType: "attendance",
    stack: ["React.js", "JavaScript", "HTML5", "CSS3", "LocalStorage"],
    modalStack: ["React.js", "React Hooks", "JavaScript (ES6+)", "HTML5", "CSS3", "LocalStorage", "Vercel"],
    summary:
      "A responsive student management and attendance tracking application featuring complete Add, Edit, and Delete CRUD workflows persisted cleanly in browser LocalStorage.",
    bullets: [
      "Developed a responsive student management application with add, edit, and delete functionalities.",
      "Used React Hooks to manage application state and LocalStorage to persist student records.",
      "Designed a mobile-friendly interface using HTML5 and CSS3 and deployed it using Vercel."
    ],
    liveUrl: "https://student-attendance-tracker-lac.vercel.app/"
  }
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" }
];

export const HERO_STATS = [
  { label: "Hands-on Coding Practice", value: "300+ hrs", percent: 92, accent: "" },
  { label: "CCBP 4.0 Intensive Assessment", value: "97% Score", percent: 97, accent: "accent-emerald" },
  { label: "DSA Problem Solving", value: "30+ Solved", percent: 84, accent: "accent-violet" }
];

export const METRICS = [
  { target: 300, suffix: "+", label: "Coding Hours" },
  { target: 30, suffix: "+", label: "DSA Problems Solved" },
  { target: 97, suffix: "%", label: "CCBP Gold Score" },
  { target: 10, suffix: ".0", label: "SSC CGPA" }
];

export const CODING_EXPERIENCE = [
  "Completed 300+ hours of hands-on coding practice through structured learning and practical programming exercises.",
  "Solved 30+ Data Structures and Algorithms problems using programming concepts and logical problem-solving techniques."
];

export const SOFT_SKILLS = [
  "Communication",
  "Problem Solving",
  "Teamwork",
  "Adaptability",
  "Attention to Detail"
];

export const SKILL_FILTERS = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & Databases" },
  { id: "core", label: "Languages & Core CS" },
  { id: "ai-tools", label: "AI & Dev Tools" }
];

export const SKILL_GROUPS = [
  {
    id: "languages",
    category: "core",
    icon: "{ }",
    title: "Programming Languages",
    items: [
      { name: "Python", accent: true },
      { name: "JavaScript (ES6+)", accent: true },
      { name: "SQL", accent: true }
    ]
  },
  {
    id: "frontend",
    category: "frontend",
    icon: "</>",
    title: "Frontend Development",
    items: [
      { name: "React.js", accent: true },
      { name: "HTML5", accent: true },
      { name: "CSS3", accent: true },
      { name: "Responsive Web Design", accent: false }
    ]
  },
  {
    id: "backend",
    category: "backend",
    icon: "API",
    title: "Backend & APIs",
    items: [
      { name: "Django", accent: true },
      { name: "REST APIs", accent: true },
      { name: "Fetch API & async/await", accent: false }
    ]
  },
  {
    id: "databases",
    category: "backend",
    icon: "DB",
    title: "Databases & Persistence",
    items: [
      { name: "SQL", accent: true },
      { name: "CRUD Operations", accent: false },
      { name: "Database Joins", accent: false },
      { name: "LocalStorage", accent: false }
    ]
  },
  {
    id: "core-cs",
    category: "core",
    icon: "CS",
    title: "Core Concepts",
    items: [
      { name: "Object-Oriented Programming", accent: true },
      { name: "Data Structures & Algorithms", accent: true }
    ]
  },
  {
    id: "ai-tools",
    category: "ai-tools",
    icon: "AI",
    title: "AI & Developer Tools",
    items: [
      { name: "Generative AI Fundamentals", accent: true },
      { name: "Artificial Intelligence Concepts", accent: false },
      { name: "Git & GitHub", accent: false },
      { name: "VS Code", accent: false },
      { name: "Vite", accent: false },
      { name: "NPM", accent: false },
      { name: "Vercel", accent: false }
    ]
  }
];

export const EDUCATION = [
  {
    degree: "Bachelor’s Degree",
    institution: "Babu Jagjeevan Ram Government Degree College",
    score: "CGPA: 6.88"
  },
  {
    degree: "Intermediate Education",
    institution: "MJPTBCWREIS, Doultabad",
    score: "88.4%"
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "TS RES School (Boys), Toopran, Medak District",
    score: "CGPA: 10.0"
  }
];

export const CERTIFICATION = {
  badge: "Gold Certification • 97% Score",
  issued: "Issued: November 2026",
  title: "CCBP 4.0 Intensive – Gold Certification",
  issuer: "Nasscom • NSQF Level 5",
  description:
    "Recognized with Gold Certification (97% score) after completing structured full-stack and programming training covering frontend development, problem solving, databases, and practical application deployment.",
  certificateUrl: "https://drive.google.com/file/d/1YS_HIjJK7f9h_cJhbqrB07ZfEzV3Bq8c/view?usp=sharing"
};
