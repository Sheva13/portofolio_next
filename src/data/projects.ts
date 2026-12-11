export type TechLogo = { slug: string; title: string };

export const TECH_TITLES: Record<string, string> = {
  typescript: "TypeScript",
  javascript: "JavaScript",
  python: "Python",
  php: "PHP",
  cplusplus: "C++",
  nextdotjs: "Next.js",
  react: "React",
  laravel: "Laravel",
  fastapi: "FastAPI",
  qt: "Qt",
  tailwindcss: "Tailwind CSS",
  vite: "Vite",
  prisma: "Prisma",
  postgresql: "PostgreSQL",
  sqlite: "SQLite",
  docker: "Docker",
  vercel: "Vercel",
  git: "Git",
  github: "GitHub",
  cmake: "CMake",
  nodedotjs: "Node.js",
  android: "Android SDK / ADB",
  scikitlearn: "scikit-learn",
  pydantic: "Pydantic",
};

export const LOGO_LOOP_SLUGS = [
  "typescript",
  "javascript",
  "python",
  "php",
  "cplusplus",
  "nextdotjs",
  "react",
  "laravel",
  "fastapi",
  "qt",
  "tailwindcss",
  "vite",
  "prisma",
  "postgresql",
  "sqlite",
  "docker",
  "vercel",
  "git",
  "github",
  "cmake",
  "nodedotjs",
  "android",
  "scikitlearn",
  "pydantic",
];

export type Project = {
  slug: string;
  title: string;
  initials: string;
  summary: string;
  status: string;
  categories: string[];
  featured?: boolean;
  /** Logo slugs (files in public/tech) shown on the card. */
  logos: string[];
  /** Stack items without a logo file — rendered as text chips. */
  techChips: string[];
  repo: string;
  demo?: string;
  accentFrom: string;
  accentTo: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "android-auditor",
    title: "Android-Auditor",
    initials: "AA",
    summary:
      "A native desktop app for Android security investigation over USB/ADB. It inventories third-party packages, pulls split APKs with SHA-256 verification, and statically analyses them with aapt2/apksigner into immutable evidence — proven on a real device, no root required.",
    status: "In development — Phase 1 complete, Phase 2–3 in progress",
    categories: ["Desktop", "Security"],
    featured: true,
    logos: ["cplusplus", "qt", "cmake", "android"],
    techChips: ["ADB", "aapt2", "apksigner", "SHA-256 evidence"],
    repo: "https://github.com/Sheva13/Android-Auditor",
    accentFrom: "#1d4ed8",
    accentTo: "#172554",
  },
  {
    slug: "chess-review",
    title: "Chess Review",
    initials: "CR",
    summary:
      "A free, local, and private chess analysis tool powered by Stockfish 19. Import PGN/FEN games and review every move with classifications, accuracy and evaluation graphs, best-move suggestions, and position exploration — no account, no subscription.",
    status: "Usable milestone reached — calibration & polish",
    categories: ["Web App"],
    logos: ["nextdotjs", "react", "typescript", "tailwindcss", "sqlite", "nodedotjs"],
    techChips: ["Stockfish 19", "chess.js", "react-chessboard", "SSE"],
    repo: "https://github.com/Sheva13/chess_review",
    accentFrom: "#14532d",
    accentTo: "#052e16",
  },
  {
    slug: "klinik-gigi",
    title: "Klinik Gigi",
    initials: "KG",
    summary:
      "A full-stack dental clinic information system built with Laravel and Vite, carrying a substantial 221-commit development history.",
    status: "200+ commits of development history",
    categories: ["Web App"],
    logos: ["php", "laravel", "vite", "javascript"],
    techChips: [],
    repo: "https://github.com/Sheva13/klinik_gigi",
    accentFrom: "#155e75",
    accentTo: "#083344",
  },
  {
    slug: "phishlens",
    title: "PhishLens",
    initials: "PL",
    summary:
      "An ethical-hacking course project that detects phishing in URLs, emails (.eml), and text messages. Each analysis is passive — it never opens the target — and returns a verdict, a 0–100 score, indicators, and recommended actions.",
    status: "Course project — in progress",
    categories: ["Web App", "Security"],
    logos: ["nextdotjs", "typescript", "tailwindcss", "python", "fastapi", "postgresql", "docker", "scikitlearn", "pydantic"],
    techChips: ["Random Forest", "TF-IDF + LogReg", "Alembic"],
    repo: "https://github.com/Sheva13/UAS-URL-Checker",
    accentFrom: "#7c2d12",
    accentTo: "#431407",
  },
  {
    slug: "kompensasi-bebas-masalah",
    title: "Kompensasi Bebas Masalah",
    initials: "KB",
    summary:
      "A semester-4 PBL team project: a Next.js + Prisma web application for the Kompensasi Bebas Masalah program, deployed live on Vercel.",
    status: "Live on Vercel",
    categories: ["Web App"],
    logos: ["nextdotjs", "react", "typescript", "tailwindcss", "prisma", "vercel"],
    techChips: ["Team PBL project"],
    repo: "https://github.com/Akbarrama447/nextJS_kompensasi_bebas_masalah",
    demo: "https://next-js-kompensasi-bebas-masalah.vercel.app",
    accentFrom: "#3730a3",
    accentTo: "#1e1b4b",
  },
];
