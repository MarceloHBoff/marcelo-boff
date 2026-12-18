import type { CSSProperties } from "react";

import type { LangProps } from "@/@types";
import CountUp from "@/components/CountUp";
import { GlobeIcon, ShieldIcon, TrendIcon } from "@/components/Icons";
import { getDictionary } from "@/lib/dictionary";

const icons = {
  globe: GlobeIcon,
  shield: ShieldIcon,
  trend: TrendIcon,
};

export default async function Highlights({ lang }: LangProps) {
  const { highlights } = await getDictionary(lang);

  return (
    <section id="about" className="mx-auto max-w-[1120px] px-6 py-16">
      <div
        data-reveal
        className="mb-8 flex flex-wrap items-end justify-between gap-4"
      >
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {highlights.title}
        </h2>
        <div className="text-muted">
          <strong className="mr-1.5 text-2xl font-extrabold text-accent">
            <CountUp to={7} suffix="+" />
          </strong>
          {highlights.years}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {highlights.items.map((item, index) => {
          const Icon = icons[item.icon as keyof typeof icons];

          return (
            <article
              key={item.title}
              data-reveal
              style={{ "--d": `${index * 120}ms` } as CSSProperties}
              className="spotlight group flex flex-col gap-4 rounded-2xl border border-line bg-surface p-7 transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-accent/50"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-transform duration-500 group-hover:scale-110 group-hover:rotate-[8deg]">
                {Icon && <Icon size={24} />}
              </div>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="leading-relaxed text-body">{item.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
