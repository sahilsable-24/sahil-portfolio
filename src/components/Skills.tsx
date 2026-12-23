"use client";

import { useState } from "react";
import SkillOrbit, { toolIcons } from "@/components/SkillOrbit";
import { skills, toolNames, type Tool } from "@/data/skills";

const isTool = (name: string): name is Tool => (toolNames as readonly string[]).includes(name);
const pill = "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm";

export default function Skills() {
  const [active, setActive] = useState<Tool | null>(null);

  return (
    <section id="skills" className="section-space scroll-mt-12 border-t border-hairline top-light">
      <div className="shell">
        <div className="grid items-center gap-8 md:grid-cols-[2fr_3fr]">
          <div>
            <h2 data-reveal className="text-4xl md:text-6xl">{skills.heading}</h2>
            <p className="mt-4 text-lg text-secondary md:text-xl">{skills.intro}</p>
          </div>
          <SkillOrbit active={active} />
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {skills.groups.map((group) => (
            <div key={group.title} data-group>
              <h3 className="border-b border-border pb-3 text-lg">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  if (!isTool(item)) {
                    return <li key={item} className={`${pill} border-border`}>{item}</li>;
                  }
                  const Icon = toolIcons[item];
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        aria-pressed={active === item}
                        onPointerEnter={(e) => e.pointerType === "mouse" && setActive(item)}
                        onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
                        onFocus={() => setActive(item)}
                        onBlur={() => setActive(null)}
                        onClick={() => setActive(item)}
                        className={`${pill} cursor-pointer ${active === item ? "border-link" : "border-border"}`}
                      >
                        <Icon size={16} aria-hidden />
                        {item}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}