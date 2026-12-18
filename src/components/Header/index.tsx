import Link from "next/link";

import { i18n } from "@/../i18n.config";
import type { LangProps } from "@/@types";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import { getDictionary } from "@/lib/dictionary";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/links";

const iconLink =
  "flex size-9 items-center justify-center rounded-lg border border-line text-body transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent";

export default async function Header({ lang }: LangProps) {
  const { header } = await getDictionary(lang);

  const links = [
    { href: "#about", text: header.about },
    { href: "#skills", text: header.skills },
    { href: "#experiences", text: header.experiences },
    { href: "#education", text: header.education },
    { href: "#contact", text: header.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1120px] items-center gap-6 px-6 py-3.5">
        <a href="#top" className="font-mono text-[15px] font-bold text-fg">
          ~/marcelo<span className="animate-blink text-accent">_</span>
        </a>

        <div className="hidden flex-1 flex-wrap gap-5 font-mono text-[13px] md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted transition-colors hover:text-accent"
            >
              ./{link.text.toLowerCase()}
            </a>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={iconLink}
          >
            <LinkedInIcon size={17} />
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={iconLink}
          >
            <GitHubIcon size={17} />
          </a>

          <div className="flex overflow-hidden rounded-lg border border-line font-mono text-xs">
            {i18n.locales.map((locale) => (
              <Link
                key={locale}
                href={`/${locale}`}
                aria-current={locale === lang ? "page" : undefined}
                className={
                  locale === lang
                    ? "bg-accent px-2.5 py-2 font-bold text-ink"
                    : "px-2.5 py-2 text-muted transition-colors hover:text-fg"
                }
              >
                {locale === "br" ? "PT" : "EN"}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <div
        aria-hidden="true"
        className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 bg-gradient-to-r from-accent to-[#25a9ef]"
      />
    </header>
  );
}
