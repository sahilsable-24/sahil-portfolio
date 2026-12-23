import { contact } from "@/data/about";
import { site } from "@/data/site";

export default function Contact() {
  return (
    <>
      <section id="contact" className="section-space scroll-mt-12">
        <div className="shell text-center">
          <h2 data-reveal className="mx-auto max-w-3xl text-4xl md:text-6xl">{contact.heading}</h2>
          <p className="mt-6 text-lg break-all text-secondary">{site.email}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-8">
            <a href={`mailto:${site.email}`} className="rounded-full bg-button px-6 py-3 text-white">
              {contact.emailCta}
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="text-link hover:underline">LinkedIn</a>
            <a href={site.github} target="_blank" rel="noreferrer" className="text-link hover:underline">GitHub</a>
          </div>
        </div>
      </section>
      <footer className="border-t border-hairline py-6">
        <div className="shell text-sm text-tertiary">
          {site.name}, {site.location}
        </div>
      </footer>
    </>
  );
}