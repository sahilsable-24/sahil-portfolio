import HeroSculpture from "@/components/HeroSculpture";
import { hero, site } from "@/data/site";

export default function Hero() {
  return (
    <section className="shell pt-16 pb-12 md:pt-24 md:pb-16">
      <div className="grid items-center gap-10 md:grid-cols-2">
      <div className="min-w-0 text-center md:text-left">
      <h1 className="text-balance text-[clamp(3rem,6vw,4.75rem)] leading-[1.05] tracking-[-0.035em]">
        {hero.headline.join(" ")}
      </h1>
      <p className="mt-6 text-[clamp(1.1875rem,2.5vw,1.625rem)] text-secondary">
        {hero.intro}
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:justify-start">
        <a
          href={hero.primaryCta.href}
          className="rounded-full bg-button px-6 py-3 text-white transition hover:brightness-110"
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
        className="mx-auto mt-10 h-3 w-6 text-secondary motion-safe:animate-bounce"
      >
        <path d="M2 2l10 8 10-8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </section>
  );
}