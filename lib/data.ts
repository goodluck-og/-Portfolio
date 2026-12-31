export const site = {
  name: "Amesinlola Ajijolajesu Goodluck",
  role: "Web developer",
  url: "https://goodluck-portfolio-omega.vercel.app",
  tagline:
    "I build working web apps: 3D showrooms, school portals, healthcare tools and games.",
  email: "amesinlolagoodluck@gmail.com",
  github: "https://github.com/goodluck-og",
  // Full international number, digits only (234...). The WhatsApp link stays hidden while this is empty.
  whatsapp: "",
};

export type Project = {
  slug: string; // also the screenshot name in public/projects
  title: string;
  blurb: string;
  tags: string[];
  live?: string;
  repo?: string;
  bg: string; // stage colour while this project is in front
  ink: string; // text colour on that stage
};

export const projects: Project[] = [
  {
    slug: "fitcheck",
    title: "FitCheck",
    blurb:
      "Enter your measurements and a shop's size chart, and a 3D body shows where the garment is tight, loose or right before you buy.",
    tags: ["Next.js", "Three.js", "MongoDB"],
    live: "https://fithub-gilt.vercel.app",
    repo: "https://github.com/goodluck-og/fasion",
    bg: "#f4cdb0",
    ink: "#1c1630",
  },
  {
    slug: "healthconnect",
    title: "HealthConnect",
    blurb:
      "Healthcare for Oyo State that keeps working offline: online doctors, a care directory, an AI health assistant and an emergency medical QR code.",
    tags: ["React", "Firebase", "Three.js", "PWA"],
    live: "https://healthcare-in-oyo.vercel.app",
    repo: "https://github.com/goodluck-og/Healthcare-in-oyo",
    bg: "#1b1a5e",
    ink: "#ffffff",
  },
  {
    slug: "kenbet",
    title: "Kenbet Precious Academy",
    blurb:
      "A school website and portal with separate accounts for owners, staff, parents and students, plus online fee payment and an AI assistant.",
    tags: ["Next.js", "MongoDB", "Paystack"],
    live: "https://schoolproject-rho-bice.vercel.app",
    bg: "#bfdff0",
    ink: "#0c1a3a",
  },
  {
    slug: "atlas",
    title: "ATLAS",
    blurb:
      "A pixel-art god game. You shape a world and invent its species, then its people gather, settle and decide what they believe. Built for a Firebase AI hackathon.",
    tags: ["React", "Phaser", "PixiJS", "Firebase AI"],
    live: "https://gameforfun-ashy.vercel.app",
    bg: "#0a4a5c",
    ink: "#ffffff",
  },
  {
    slug: "content",
    title: "Content Autopilot",
    blurb:
      "Takes videos from a Google Drive folder, writes the captions with AI, and schedules them to YouTube once the creator approves.",
    tags: ["Next.js", "YouTube API", "MongoDB"],
    bg: "#d9f26b",
    ink: "#14210b",
  },
  {
    slug: "expense",
    title: "Expense Tracker",
    blurb:
      "Private spending records with monthly and yearly totals, category charts, filters and CSV export.",
    tags: ["Next.js", "MongoDB", "Recharts"],
    live: "https://presional-tracker.vercel.app",
    repo: "https://github.com/goodluck-og/presional-tracker",
    bg: "#6d28d9",
    ink: "#ffffff",
  },
  {
    slug: "bloom",
    title: "Bloom",
    blurb:
      "An AI assistant that can read and draft email, manage a calendar, search the web, talk out loud and remember what it is told.",
    tags: ["Next.js", "AI SDK", "Google APIs"],
    bg: "#f9b8d4",
    ink: "#3b0a2a",
  },
];

export const stack = [
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Three.js",
  "MongoDB",
  "Firebase",
  "Phaser",
];
