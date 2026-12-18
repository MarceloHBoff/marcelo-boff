import type { CSSProperties } from "react";

import type { LangProps } from "@/@types";
import { GitHubIcon, LinkedInIcon, StarIcon } from "@/components/Icons";
import { getDictionary } from "@/lib/dictionary";
import { GITHUB_URL, LINKEDIN_URL, TOPTAL_URL } from "@/lib/links";

import ContactForm from "./Form";

const socials = [
  { href: LINKEDIN_URL, label: "LinkedIn", Icon: LinkedInIcon },
  { href: GITHUB_URL, label: "GitHub", Icon: GitHubIcon },
  { href: TOPTAL_URL, label: "Toptal", Icon: StarIcon },
];

export default async function Contact({ lang }: LangProps) {
  const { contact } = await getDictionary(lang);

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-accent text-ink"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 100 100"
        className="animate-spin-slow absolute -top-24 -right-24 size-[420px] opacity-15 [animation-duration:40s]"
      >
        <polygon
          points="50,2 98,26 98,74 50,98 2,74 2,26"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <polygon
          points="50,16 86,34 86,66 50,84 14,66 14,34"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="relative mx-auto grid max-w-[1120px] items-center gap-12 px-6 py-20 md:py-24 lg:grid-cols-2">
        <div data-reveal className="flex flex-col gap-5">
          <h2 className="text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl">
            {contact.title}
          </h2>
          <p className="max-w-md text-lg text-ink/75">{contact.subtitle}</p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 font-semibold text-fg transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-2deg]"
              >
                <Icon size={16} />
                {label}
              </a>
            ))}
          </div>
        </div>

        <div data-reveal style={{ "--d": "120ms" } as CSSProperties}>
          <ContactForm lang={contact} />
        </div>
      </div>
    </section>
  );
}
