/**
 * Portfolio content — single source of truth so the UI can be rebuilt
 * without touching the data.
 */

export const projects = [
  {
    name: "Pokemon Memory Game",
    image: "/project/opt/pokemon.jpg",
    gallery: [
      "/showcase-details/memory-game/game-home.jpg",
      "/showcase-details/memory-game/game-board.jpg",
      "/showcase-details/memory-game/game-result.jpg",
      "/showcase-details/memory-game/game-result2.jpg",
    ],
    link: "https://zulkmemorycard.netlify.app/",
    repo: "https://github.com/Zulkifli70/memory-card-game",
    status: "Live",
    features: [
      "Score tracking and best-score persistence",
      "Multiple difficulty levels",
      "Flip and match card animations",
    ],
    description:
      "A memory card matching game featuring Pokemon characters. Flip cards to find matching pairs with score tracking and difficulty levels.",
    tags: ["React", "JavaScript", "CSS"],
  },
  {
    name: "Assembly Word",
    image: "/project/opt/assembly.jpg",
    gallery: [
      "/showcase-details/wordle/home.jpg",
      "/showcase-details/wordle/win.jpg",
      "/showcase-details/wordle/lose.jpg",
    ],
    link: "https://zulkassembly.vercel.app/",
    repo: "https://github.com/Zulkifli70/react-ts",
    status: "Live",
    features: [
      "Letter-by-letter word guessing",
      "Visual feedback for correct/incorrect letters",
      "Hints and scoring system",
    ],
    description:
      "Word guessing game inspired by assembly language concepts. Guess the word letter by letter with visual feedback.",
    tags: ["React", "JavaScript", "TailwindCSS"],
  },
  {
    name: "Kanban Board",
    image: "/project/opt/kanban.jpg",
    gallery: [
      "/showcase-details/kanban/home.jpg",
      "/showcase-details/kanban/showcase.jpg",
    ],
    link: "https://zulk-kanban.netlify.app/",
    repo: "https://github.com/Zulkifli70/kanban-board",
    status: "Live",
    features: [
      "Drag-and-drop between columns",
      "Create, edit, and delete tasks",
      "Local storage persistence",
    ],
    description:
      "Drag-and-drop kanban board for task management. Create, edit, and organize tasks across columns.",
    tags: ["React", "JavaScript", "DnD"],
  },
  {
    name: "Print Forge",
    image: "/project/opt/printforge.jpg",
    gallery: [
      "/showcase-details/printforge/home.jpg",
      "/showcase-details/printforge/about.jpg",
      "/showcase-details/printforge/showcase.jpg",
    ],
    link: "https://next-project-eta-vert.vercel.app/",
    repo: "https://github.com/Zulkifli70/next-project",
    status: "On Progress",
    features: [
      "Browse and search 3D print models",
      "Customize model options",
      "Responsive marketplace layout",
    ],
    description:
      "3D printing marketplace and design tool. Browse, customize, and download 3D print-ready models.",
    tags: ["Next.js", "TypeScript", "TailwindCSS"],
  },
  {
    name: "Tenzies",
    image: "/project/opt/tenzies.jpg",
    gallery: [
      "/showcase-details/tenzies/home.jpg",
      "/showcase-details/tenzies/win.jpg",
    ],
    link: "https://zulktenzies.netlify.app/",
    repo: "https://github.com/Zulkifli70/Tenzies",
    status: "Live",
    features: [
      "Roll dice until all match",
      "Freeze dice between rolls",
      "Roll counter and win detection",
    ],
    description:
      "Roll dice until all match. Click to freeze dice at their current value between rolls.",
    tags: ["React", "JavaScript", "CSS"],
  },
  {
    name: "Zulk Quest",
    image: "/project/opt/zulk.jpg",
    gallery: [
      "/public/zulk.png",
    ],
    link: "https://zulk-quest.vercel.app/",
    repo: "https://github.com/Zulkifli70/zulk-quest",
    status: "Live",
    features: [
      "Daily quests with XP rewards (Easy 10, Medium 25, Hard 50)",
      "Habits with weekly targets +8 XP per check-in",
      "Big goals broken into steps (+5 XP per step)",
      "Daily streak motivator (no penalty for breaks)",
      "Random 'gaul' notifications per action",
      "Dark/light theme toggle (perikemen)",
      "Progress bars with tier colors",
      "LocalStorage + Supabase sync",
    ],
    description:
      "RPG pixel-art productivity app: complete daily quests, build habits, and finish big goals to level up. Track streaks, earn XP, and see progress bars. Dark theme default, light 'perkamen' mode available. Data syncs via localStorage and Supabase.",
    tags: ["React", "TailwindCSS", "Pixel RPG", "Productivity"],
  },
  {
    name: "Expense Tracker",
    image: "/project/opt/expense.jpg",
    gallery: [
      "/showcase-details/expense-tracker/landing-page.jpg",
      "/showcase-details/expense-tracker/home.jpg",
      "/showcase-details/expense-tracker/add-expense.jpg",
      "/showcase-details/expense-tracker/reports-page.jpg",
    ],
    link: "https://zulk-expense.vercel.app/",
    repo: "https://github.com/Zulkifli70/expense-tracker",
    status: "Live",
    features: [
      "Financial dashboard: balance, spending trends, budget progress",
      "Add balance, add expense, and budget limit updates",
      "Transaction list, filter, search, detail, edit, delete, CSV export",
      "Reports with monthly/quarterly/yearly insights and month-end projection",
      "In-app notifications for budget milestones and activity",
      "Demo seed data for realistic sample records",
    ],
    description:
      "Personal finance dashboard to record transactions, monitor monthly budget limits, and view spending insights in one place.",
    tags: ["Nuxt", "Nuxt UI", "MongoDB", "TypeScript"],
  },
];

export const experiences = [
  {
    company: "Jalin Mayantara Indonesia",
    position: "UI UX Designer (Intership)",
    industry: "IT Services",
    period: "2022 - 2023",
    location: "Malang, Indonesia",
    responsibilities: [
      "Conducted user research and stakeholder interviews to gather insights for UI/UX design decisions.",
      "Created wireframes, prototypes, and high-fidelity designs using Figma to visualize and validate user flows.",
      "Collaborated with cross-functional teams to define features and translate them into intuitive user experiences.",
      "Developed and maintained design systems to ensure consistency and serve as guidelines for developers.",
    ],
  },
];

export const identity = {
  name: "Zulkifli Firdausi",
  role: "Fullstack Developer",
  location: "Indonesia",
};

export const about = {
  heading: "About Me",
  text: "I care about the small details that make a product smoother, from system architecture and layout rhythm to thoughtful interactions.",
  short:
    "Fullstack developer turning ideas into end-to-end, responsive web applications. I care about clean architecture, small details, and interactions that feel natural.",
};

export const contact = {
  email: "firdausi.zulkifli@gmail.com",
  github: "https://github.com/Zulkifli70",
  linkedin: "https://www.linkedin.com/in/zulkifli-firdausi",
};
