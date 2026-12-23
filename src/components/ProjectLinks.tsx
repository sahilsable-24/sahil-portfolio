import type { Project } from "@/data/projects";

export default function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { label: "Live demo", href: project.live },
    { label: "View code", href: project.code },
  ];

  return (
    <>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link hover:underline"
        >
          {link.label} <span aria-hidden="true">›</span>
          <span className="sr-only"> for {project.name} (opens in a new tab)</span>
        </a>
      ))}
    </>
  );
}
