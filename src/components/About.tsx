import { about } from "@/data/about";

export default function About() {
  return (
    <section id="about" className="section-space scroll-mt-12 border-t border-hairline top-light">
      <div className="shell text-center">
        <h2 data-reveal className="text-4xl md:text-6xl">{about.heading}</h2>
        <p className="mx-auto mt-8 max-w-2xl text-lg md:text-xl leading-relaxed text-secondary">{about.text}</p>
        <dl className="mx-auto mt-16 max-w-2xl divide-y divide-border border-y border-border text-left">
          {about.timeline.map((item) => (
            <div key={item.kind} className="grid gap-2 py-6 md:grid-cols-[10rem_1fr]">
              <dt className="text-tertiary">{item.kind}</dt>
              <dd>
                <p className="text-lg font-semibold">{item.title}</p>
                <p className="text-secondary">{item.place}</p>
                <p className="text-sm text-tertiary">{item.dates}</p>
                {item.detail && <p className="mt-2 text-secondary">{item.detail}</p>}
              </dd>
            </div>
          ))}
        </dl>
        <a href={about.resume.href} target="_blank" rel="noreferrer" className="mt-8 inline-block text-link hover:underline">
          {about.resume.label}
        </a>
      </div>
    </section>
  );
}