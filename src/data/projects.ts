export type TechLogo = { slug: string; title: string };

export const TECH_TITLES: Record<string, string> = {
  typescript: "TypeScript",
  javascript: "JavaScript",
  python: "Python",
  php: "PHP",
  cplusplus: "C++",
  nextdotjs: "Next.js",
  react: "React",
  flutter: "Flutter",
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
  "flutter",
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
  mobileRepo?: string;
  accentFrom: string;
  accentTo: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "android-auditor",
    title: "Android-Auditor",
    initials: "AA",
    summary:
      "A desktop tool for looking inside Android apps over USB. It lists what's installed, pulls an app's files, and sums up its permissions and components in plain language. No root needed, and nothing on the phone gets changed.",
    status: "In development",
    categories: ["Desktop", "Security"],
    featured: true,
    logos: ["cplusplus", "qt", "cmake", "android"],
    techChips: ["ADB", "aapt2", "apksigner", "Static analysis"],
    repo: "https://github.com/Sheva13/Android-Auditor",
    accentFrom: "#1d4ed8",
    accentTo: "#172554",
  },
  {
    slug: "chess-review",
    title: "Chess Review",
    initials: "CR",
    summary:
      "A Stockfish-powered app for picking apart your chess games. Import a game and it goes through every move, flags the mistakes, suggests better moves, and scores your accuracy. Made for players who want to learn from their games.",
    status: "Ready to use",
    categories: ["Web App"],
    logos: ["nextdotjs", "react", "typescript", "tailwindcss", "sqlite", "nodedotjs"],
    techChips: ["Stockfish 19", "chess.js", "react-chessboard", "Progress updates"],
    repo: "https://github.com/Sheva13/chess_review",
    accentFrom: "#14532d",
    accentTo: "#052e16",
  },
  {
    slug: "klinik-gigi",
    title: "Klinik Gigi",
    initials: "KG",
    summary:
      "A Flutter app built for a dental clinic by an eight-person team. This repo is its Laravel backend, serving patient and service data to the app.",
    status: "",
    categories: ["Web App"],
    logos: ["flutter", "php", "laravel", "vite", "javascript"],
    techChips: [],
    repo: "https://github.com/Sheva13/klinik_gigi",
    mobileRepo: "https://github.com/wikadprly/klinikgigi",
    accentFrom: "#155e75",
    accentTo: "#083344",
  },
  {
    slug: "phishlens",
    title: "PhishLens",
    initials: "PL",
    summary:
      "A tool that helps you spot phishing in links, emails, and text messages. Drop in something suspicious and it hands back a risk score with the reasons, so you can spot what's off before you click or reply.",
    status: "In development",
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
      "A web app for running the campus Kompensasi Bebas Masalah program, built by a team. It keeps the whole process for students and staff in one tidy place.",
    status: "Live online",
    categories: ["Web App"],
    logos: ["nextdotjs", "react", "typescript", "tailwindcss", "prisma", "vercel"],
    techChips: [],
    repo: "https://github.com/Akbarrama447/nextJS_kompensasi_bebas_masalah",
    demo: "https://next-js-kompensasi-bebas-masalah.vercel.app",
    accentFrom: "#3730a3",
    accentTo: "#1e1b4b",
  },
];
