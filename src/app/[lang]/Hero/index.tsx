import type { CSSProperties } from "react";

import Image from "next/image";

import type { LangProps } from "@/@types";
import {
  LanguagesIcon,
  LinkedInIcon,
  MapPinIcon,
  StarIcon,
} from "@/components/Icons";
import ToptalBadge from "@/components/ToptalBadge";
import { getDictionary } from "@/lib/dictionary";
import { AVATAR_URL, LINKEDIN_URL, TOPTAL_URL } from "@/lib/links";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default async function Hero({ lang }: LangProps) {
  const { hero } = await getDictionary(lang);

  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <div
        aria-hidden="true"
        className="animate-drift absolute -top-40 -left-32 size-[520px] rounded-full bg-accent/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="animate-drift absolute -right-40 bottom-0 size-[460px] rounded-full bg-[#25a9ef]/15 blur-[120px] [animation-delay:-9s]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink"
      />

      <div className="relative mx-auto grid max-w-[1120px] items-center gap-14 px-6 py-20 md:py-28 lg:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-10">
          <div
            className="enter avatar-ring relative isolate size-36 shrink-0 rounded-[28px] sm:size-[168px]"
            style={delay(0)}
          >
            <Image
              src={AVATAR_URL}
              alt="Marcelo Boff"
              width={168}
              height={168}
              priority
              className="size-full rounded-[28px] border-4 border-ink object-cover"
            />
          </div>

          <div className="flex min-w-0 flex-col gap-5">
            <div className="enter flex flex-wrap gap-2.5" style={delay(80)}>
              <span className="flex items-center gap-2 rounded-full bg-[#3ddc84]/10 px-3 py-1.5 text-[13px] text-[#6ee7a6]">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#3ddc84] opacity-60" />
                  <span className="relative size-2 rounded-full bg-[#3ddc84]" />
                </span>
                {hero.available}
              </span>
              <a
                href={TOPTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-full bg-[#25a9ef]/15 px-3 py-1.5 text-[13px] font-semibold text-[#7cc8f5] transition-colors hover:bg-[#25a9ef]/25"
              >
                <StarIcon size={13} />
                {hero.toptal}
              </a>
            </div>

            <h1
              className="enter text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl lg:text-[56px]"
              style={delay(160)}
            >
              Marcelo Boff,{" "}
              <span className="text-shimmer">{hero.role}</span>
            </h1>

            <p
              className="enter max-w-[620px] text-lg leading-relaxed text-body [&_strong]:text-fg"
              style={delay(240)}
              dangerouslySetInnerHTML={{ __html: hero.intro }}
            />

            <div
              className="enter flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted"
              style={delay(300)}
            >
              <span className="flex items-center gap-1.5">
                <MapPinIcon size={15} />
                {hero.location}
              </span>
              <span className="flex items-center gap-1.5">
                <LanguagesIcon size={15} />
                {hero.languages}
              </span>
            </div>

            <div className="enter flex flex-wrap gap-3 pt-1" style={delay(360)}>
              <a
                href="#contact"
                className="rounded-xl bg-accent px-6 py-3.5 font-bold text-ink shadow-[0_10px_30px_-10px] shadow-accent transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-10px] hover:shadow-accent"
              >
                {hero.cta}
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-line-strong px-6 py-3.5 font-semibold text-fg transition-all hover:-translate-y-0.5 hover:border-accent"
              >
                <LinkedInIcon size={17} />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="enter justify-self-center" style={delay(450)}>
          <ToptalBadge className="animate-float" />
        </div>
      </div>
    </section>
  );
}
