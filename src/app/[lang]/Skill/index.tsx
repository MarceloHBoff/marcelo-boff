import type { CSSProperties } from "react";

import Image from "next/image";

import type { LangProps } from "@/@types";
import { getDictionary } from "@/lib/dictionary";
import { skillGroups } from "@/lib/skills";

export default async function Skill({ lang }: LangProps) {
  const { skills, skillsSection } = await getDictionary(lang);

  return (
    <section id="skills" className="mx-auto max-w-[1120px] px-6 py-16">
      <div data-reveal className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {skillsSection.title}
        </h2>
        <p className="mt-2 text-muted">{skillsSection.subtitle}</p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {skillGroups.map((group, index) => (
          <div
            key={index}
            data-reveal
            style={{ "--d": `${index * 70}ms` } as CSSProperties}
            className="flex flex-col gap-3 border-b border-line px-6 py-5 transition-colors last:border-b-0 hover:bg-raised/40 sm:flex-row sm:items-center sm:gap-6"
          >
            <h3 className="w-36 shrink-0 font-bold">
              {typeof group.title === "string"
                ? group.title
                : skills[group.title.key]}
            </h3>

            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={skill.text}
                  className="group flex cursor-default items-center gap-2 rounded-lg border border-transparent bg-raised px-3 py-1.5 text-sm text-fg/90 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-fg"
                >
                  {skill.icon ? (
                    <Image
                      src={skill.icon}
                      alt=""
                      width={18}
                      height={18}
                      className="size-[18px] transition-transform duration-500 group-hover:rotate-[360deg]"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="flex h-[18px] min-w-[18px] items-center justify-center rounded px-0.5 text-[9px] font-bold text-accent ring-1 ring-accent/60"
                    >
                      {skill.badge}
                    </span>
                  )}
                  {skill.text}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
