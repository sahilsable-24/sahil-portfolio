import HeroSculpture from "@/components/HeroSculpture";
import { hero, site } from "@/data/site";

export default function Hero() {
  return (
    <div className="top-light">
    <section id="home" data-hero className="shell scroll-mt-12 flex min-h-[calc(100svh-3rem)] flex-col justify-center py-10">
      <div className="grid w-full items-center gap-10 md:grid-cols-2">
      <div className="min-w-0 text-center md:text-left">
      <h1 className="text-[clamp(2.5rem,5.6vw,4.5rem)] leading-[1.06] tracking-[-0.045em]">
        {hero.headline.map((line, i) => (
          <span key={line} className="hero-line">
            <span style={{ animationDelay: `${i * 0.15}s` }}>
              <span>{line}</span>
            </span>{" "}
          </span>
        ))}
      </h1>
      <p className="hero-fade mt-6 [animation-delay:0.7s] text-[clamp(1.1875rem,2.5vw,1.625rem)] text-secondary">
        {hero.intro}
      </p>
      <div className="hero-fade mt-10 flex [animation-delay:0.9s] flex-wrap items-center justify-center gap-x-8 gap-y-4 md:justify-start">
        <a
          href={hero.primaryCta.href}
          className="btn-primary"
        >
          {hero.primaryCta.label}
        </a>
        <a href={`mailto:${site.email}`} className="py-3 text-link hover:underline">
          {hero.emailCta} <span aria-hidden="true">›</span>
        </a>
      </div>

      </div>
      <HeroSculpture />
      </div>

      {/* Scroll indicator */}
      <svg
        viewBox="0 0 24 12"
        aria-hidden="true"
        className="mx-auto mt-10 h-3 w-6 text-secondary motion-safe:animate-bounce in-data-paused:animate-none"
      >
        <path d="M2 2l10 8 10-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </section>
    </div>
  );
}