import { notFound } from "next/navigation";

import { isLocale } from "@/../i18n.config";

import Contact from "./Contact";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Highlights from "./Highlights";
import Marquee from "./Marquee";
import Skill from "./Skill";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <main>
      <Hero lang={lang} />
      <Highlights lang={lang} />
      <Skill lang={lang} />
      <Experience lang={lang} />
      <Education lang={lang} />
      <Marquee />
      <Contact lang={lang} />
    </main>
  );
}
