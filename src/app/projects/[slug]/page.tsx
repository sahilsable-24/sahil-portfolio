import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectLinks from "@/components/ProjectLinks";
import { projects, type Screenshot } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const instant = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const { name: title, summary: description, screenshots } = project;
  const url = `/projects/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      images: [{ url: screenshots[0].src, width: 1600, height: 1000, alt: screenshots[0].alt }],
    },
  };
}

function Shot({ shot, eager = false }: { shot: Screenshot; eager?: boolean }) {
  return (
    <Image
      src={shot.src}
      alt={shot.alt}
      width={1600}
      height={1000}
      sizes="(min-width: 1072px) 1024px, calc(100vw - 48px)"
      loading={eager ? "eager" : "lazy"}
      className="h-auto w-full rounded-[18px]"
    />
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-border py-10">
      <h2 className="text-2xl md:text-3xl">{title}</h2>
      <div className="mt-4 text-lg text-secondary">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const [cover, ...rest] = project.screenshots;

  return (
    <main className="section-space top-light">
      <div className="shell">
        <header className="text-center">
          <Link href="/#projects" className="text-link hover:underline">
            <span aria-hidden="true">‹</span> All projects
          </Link>
          <h1 className="mt-6 text-5xl md:text-7xl">{project.name}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-xl text-secondary">{project.overview}</p>
          <div className="mt-6 flex justify-center gap-7">
            <ProjectLinks project={project} />
          </div>
        </header>

        <div className="mt-12">
          <Shot shot={cover} eager/>
        </div>

        <div className="mx-auto mt-16 max-w-2xl">
          <Block title="The problem">
            <p>{project.problem}</p>
          </Block>
          <Block title="The solution">
            <p>{project.solution}</p>
          </Block>
          <Block title="How it’s built">
            <ul className="space-y-3">
              {project.implementation.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Block>
          <Block title="Architecture">
            <ol className="list-inside list-decimal space-y-3">
              {project.architecture.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </Block>
          <Block title="Stack">
            <p>{project.stack.join(", ")}</p>
          </Block>
          {project.results && (
            <Block title="Results">
              <p>{project.results}</p>
            </Block>
          )}
        </div>

        {rest.length > 0 && (
          <div className="mt-12 space-y-8">
            {rest.map((shot) => (
              <Shot key={shot.src} shot={shot} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
