"use client";

import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Skips elements on pages Next.js keeps mounted but hidden.
const visible = (selector: string) =>
  gsap.utils.toArray<HTMLElement>(selector).filter((el) => el.getClientRects().length > 0);

export default function ScrollMotion() {
  const pathname = usePathname();

  useGSAP(
    () => {
      // Colour only, so these run for everyone.
      visible("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { color: "#86868b" },
          {
            color: "#f5f5f7",
            ease: "none",
            scrollTrigger: { trigger: el, start: "clamp(top 90%)", end: "clamp(top 55%)", scrub: true },
          },
        );
      });

      const groups = visible("[data-group]");
      groups.forEach((group) => {
        const mark = (self: ScrollTrigger) => {
          group.dataset.state = self.isActive ? "current" : "rest";
        };
        ScrollTrigger.create({
          trigger: group,
          start: "top 75%",
          end: "bottom 35%",
          onToggle: mark,
          onRefresh: mark,
        });
      });

      // Movement, only when reduced motion is off.
      const mm = gsap.matchMedia();

      mm.add("all", () => {
        const lenis = new Lenis();
        const raf = (time: number) => lenis.raf(time * 1000);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);

        // Smooth scroll for links to a section on this page.
        const onClick = (e: MouseEvent) => {
          if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          const link = (e.target as Element).closest("a[href*='#']");
          if (!(link instanceof HTMLAnchorElement)) return;
          const url = new URL(link.href);
          if (url.origin !== location.origin || url.pathname !== location.pathname) return;
          const target = document.getElementById(url.hash.slice(1));
          if (!target) return;

          e.preventDefault();
          if (url.hash !== location.hash) history.pushState(null, "", url.hash);
          // Move keyboard focus with the scroll.
          target.tabIndex = -1;
          target.style.outline = "none";
          target.focus({ preventScroll: true });
          const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
          lenis.scrollTo(target.getBoundingClientRect().top + window.scrollY - margin);
        };
        document.addEventListener("click", onClick, true);

        visible("[data-shot]").forEach((frame) => {
          gsap.fromTo(
            frame,
            { scale: 0.94 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: frame, start: "clamp(top bottom)", end: "clamp(center center)", scrub: true },
            },
          );
          // 2% stays inside the screenshot's 5% margin, so the app UI is never cut.
          gsap.fromTo(
            frame.querySelector("[data-parallax]"),
            { yPercent: 2 },
            {
              yPercent: -2,
              ease: "none",
              scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        return () => {
          document.removeEventListener("click", onClick, true);
          gsap.ticker.remove(raf);
          lenis.destroy();
        };
      });

      return () => {
        mm.revert();
        groups.forEach((group) => delete group.dataset.state);
      };
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}