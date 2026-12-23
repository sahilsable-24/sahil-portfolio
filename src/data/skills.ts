export const toolNames = [
  "Python", "React", "FastAPI", "PostgreSQL",
  "Docker", "scikit-learn", "GitHub", "Next.js",
] as const;

export type Tool = (typeof toolNames)[number];

export const skills = {
  heading: "What I work with.",
  intro: "Tools I use to build intelligent systems.",
  orbitLabel: "A sphere of flowing lines with tools orbiting it. It reacts to touch.",
  groups: [
    { title: "Languages and data", items: ["Python", "pandas", "Data Science"] },
    {
      title: "AI and machine learning",
      items: ["Machine Learning", "Large Language Models", "Retrieval-Augmented Generation", "scikit-learn", "FAISS", "BM25"],
    },
    { title: "Web and backend", items: ["FastAPI", "PostgreSQL", "React", "Next.js"] },
    { title: "Tools", items: ["Docker", "GitHub"] },
  ],
};