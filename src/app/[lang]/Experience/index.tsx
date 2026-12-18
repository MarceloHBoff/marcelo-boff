import type { CSSProperties } from "react";

import type { LangProps } from "@/@types";
import { getDictionary } from "@/lib/dictionary";

import ExperienceItem from "./ExperienceItem";

export default async function Experience({ lang }: LangProps) {
  const { header, experiences, experienceSection } = await getDictionary(lang);

  return (
    <section id="experiences" className="mx-auto max-w-[1120px] px-6 py-16">
      <h2
        data-reveal
        className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {header.experiences}
      </h2>

      <div className="flex flex-col gap-3">
        {experiences.map((experience, index) => (
          <div
            key={`${experience.company}-${experience.time}`}
            data-reveal
            style={{ "--d": `${index * 80}ms` } as CSSProperties}
          >
            <ExperienceItem
              title={experience.position}
              subtitle={experience.company}
              meta={experience.location}
              time={experience.time}
              items={experience.text}
              badge={index === 0 ? experienceSection.current : undefined}
              defaultOpen={index === 0}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
