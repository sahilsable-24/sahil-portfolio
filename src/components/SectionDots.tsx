"use client";

import { useEffect, useState } from "react";
import { sections } from "@/data/site";

export default function SectionDots() {
  const [active, setActive] = useState<string>(sections[0].id);

  const [moving, setMoving] = useState(false);

  useEffect(() => {
    let idle: number | undefined;
    // The current section is the last one whose top has passed mid-screen.
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      let current: string = sections[0].id;
      for (const { id } of sections) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (atEnd || (top !== undefined && top <= window.innerHeight / 2)) current = id;
      }
      setActive(current);
    };
    // The name shows while scrolling and fades once the page is still.
    const onScroll = () => {
      update();
      setMoving(true);
      window.clearTimeout(idle);
      idle = window.setTimeout(() => setMoving(false), 1200);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Wide screens only, where the margin has room for it.
  return (
    <nav aria-label="Sections" className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 xl:block">
      <ul className="flex flex-col items-end">
        {sections.map(({ id, label }) => {
          const current = id === active;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={current ? "true" : undefined}
                className="group flex min-h-7 items-center gap-3 py-1 text-xs"
              >
                <span
                  className={`text-foreground transition-[opacity,translate,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100 group-hover:blur-none group-focus-visible:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:blur-none ${
                    current && moving ? "" : "translate-x-2 opacity-0 blur-xs"
                  }`}
                >
                  {label}
                </span>
                <span
                  aria-hidden="true"
                  className={`w-1.5 rounded-full transition-[height,background-color] duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    current ? "h-6 bg-foreground" : "h-1.5 bg-tertiary group-hover:bg-secondary"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
