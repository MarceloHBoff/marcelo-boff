import type { CSSProperties } from "react";

import type { LangProps } from "@/@types";
import { getDictionary } from "@/lib/dictionary";

import ExperienceItem from "../Experience/ExperienceItem";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default async function Education({ lang }: LangProps) {
  const { education } = await getDictionary(lang);

  return (
    <section id="education" className="mx-auto max-w-[1120px] px-6 py-16">
      <h2
        data-reveal
        className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {education.title}
      </h2>

      <h3 data-reveal className="mb-4 text-lg font-semibold text-muted">
        {education.educationTitle}
      </h3>
      <div className="flex flex-col gap-3">
        {education.items.map((item, index) => (
          <div key={item.institution} data-reveal style={delay(index * 80)}>
            <ExperienceItem
              title={item.course}
              subtitle={item.institution}
              time={item.time}
              items={item.text}
            />
          </div>
        ))}
      </div>

      <h3 data-reveal className="mt-12 mb-4 text-lg font-semibold text-muted">
        {education.certificationsTitle}
      </h3>
      <div className="grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {education.certifications.map((certification, index) => (
          <div
            key={certification.name}
            data-reveal
            style={delay(index * 70)}
            className="spotlight rounded-2xl border border-line bg-surface p-5 transition-[border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-accent/50"
          >
            <div className="font-semibold">{certification.name}</div>
            {certification.time && (
              <div className="mt-1 text-sm text-muted">
                {certification.time}
              </div>
            )}

            {certification.text.length > 0 && (
              <details className="accordion group mt-3 text-sm">
                <summary className="cursor-pointer font-medium text-accent">
                  {education.details}{" "}
                  <span className="inline-block transition-transform group-open:rotate-90">
                    ›
                  </span>
                </summary>
                <ul className="mt-2 flex flex-col gap-1">
                  {certification.text.map((module) => (
                    <li key={module} className="text-body">
                      {module}
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
