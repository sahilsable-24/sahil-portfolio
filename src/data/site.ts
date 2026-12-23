export const site = {
  name: "Sahil Sable",
  role: "AI/ML Engineer",
  location: "Mumbai, India",
  email: "sahilsable4321@gmail.com",
  github: "https://github.com/sahilsable-24",
  linkedin: "https://www.linkedin.com/in/sahil-sable",
} as const;

export const nav = [
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

export const hero = {
  headline: ["I build intelligent", "systems."],
  intro: "Sahil Sable, AI/ML engineer in Mumbai.",
  primaryCta: { label: "Explore my work", href: "#projects" },
  emailCta: "Email me",
  sculpture: {
    label: "A 3D sphere of flowing lines that reacts to touch.",
    caption: "Tap for a shockwave, hold to burst, flick to spin.",
  },
} as const;