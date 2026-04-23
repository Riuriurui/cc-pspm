// ─── Site-wide content — edit everything here ────────────────────────────────

export const siteConfig = {
  name: "Philipp Schilling",
  title: "Philipp Schilling — Product Manager",
  description:
    "Berlin-based Product Manager combining user-centric discovery and AI-leveraged workflows to build products that solve real problems and drive positive change.",
  url: "https://philippschilling.com",

  nav: {
    links: [
      { label: "Work", href: "#work" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
  },

  hero: {
    label: "Product Manager · Berlin",
    quote:
      "Hi, I'm a Berlin-based Product Manager combining user-centric discovery and AI-leveraged workflows to build products that solve real problems and drive positive change.",
  },

  contact: {
    heading: "Let's connect",
    subtext:
      "Whether you have a product challenge, a collaboration idea, or just want to talk shop — my inbox is open.",
    linkedin: "https://linkedin.com/in/your-linkedin",
    email: "hello@philippschilling.com",
  },

  footer: {
    links: [
      { label: "LinkedIn", href: "https://linkedin.com/in/your-linkedin" },
      { label: "Email", href: "mailto:hello@philippschilling.com" },
    ],
    copyright: `© ${new Date().getFullYear()} Philipp Schilling`,
  },
};

// ─── Color tokens — maps to CSS variables in globals.css ─────────────────────
export const colors = {
  light: {
    bg: "#f4f1ed",
    bgSecondary: "#ede9e3",
    fg: "#1c1916",
    fgMuted: "#6b6560",
    accentPurple: "#7132CA",
    accentOrange: "#FA8112",
    border: "#d6d0c8",
    cardBg: "#ffffff",
  },
  dark: {
    bg: "#1a1714",
    bgSecondary: "#221f1c",
    fg: "#f0ece6",
    fgMuted: "#9d9792",
    accentPurple: "#9b5fe0",
    accentOrange: "#FA8112",
    border: "#2e2b27",
    cardBg: "#221f1c",
  },
};
