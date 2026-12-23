import Image from "next/image";
import Link from "next/link";
import ProjectLinks from "@/components/ProjectLinks";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="section-space scroll-mt-12 border-t border-hairline top-light">
      <div className="shell text-center">
        <h2 data-reveal className="text-4xl md:text-6xl">Things I’ve built.</h2>

        {projects.map((project) => (
          <article key={project.slug} className="mt-24 md:mt-32">
            <h3 data-reveal className="text-[2rem] md:text-5xl">{project.name}</h3>
            <p className="mx-auto mt-4 max-w-xl text-lg text-secondary md:text-xl">
              {project.summary}
            </p>
            <p className="mt-3 text-sm text-tertiary">{project.stack.join(", ")}</p>

            <div className="mt-5 flex flex-wrap justify-center gap-x-7 gap-y-2">
              <Link href={`/projects/${project.slug}`} className="text-link hover:underline">
                Read more <span aria-hidden="true">›</span>
                <span className="sr-only"> about {project.name}</span>
              </Link>
              <ProjectLinks project={project} />
            </div>

            <Link
              href={`/projects/${project.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              data-shot
              className="group mt-10 block overflow-hidden rounded-[18px] bg-surface"
            >
              <div data-parallax>
                <Image
                  src={project.screenshots[0].src}
                  alt=""
                  width={1600}
                  height={1000}
                  sizes="(min-width: 1072px) 1024px, calc(100vw - 48px)"
                  className="h-auto w-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.015]"
                />
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}