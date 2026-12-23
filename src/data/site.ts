export const site = {
  // Set NEXT_PUBLIC_SITE_URL if you add a custom domain. Vercel fills in the other one.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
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

export const sections = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export const hero = {
  headline: ["I turn machine", "learning into", "working apps."],
  intro: "Sahil Sable, AI/ML engineer in Mumbai.",
  primaryCta: { label: "Explore my work", href: "#projects" },
  emailCta: "Email me",
  sculpture: {
    label: "A 3D sphere of flowing lines that reacts to touch.",
    caption: "Tap for a shockwave, hold to burst, flick to spin.",
  },
} as const;