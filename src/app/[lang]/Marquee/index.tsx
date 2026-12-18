import { skillGroups } from "@/lib/skills";

const words = Array.from(
  new Set(skillGroups.flatMap((group) => group.skills.map((s) => s.text))),
);

/** Endless strip of technologies; pauses on hover. */
export default function Marquee() {
  const row = (hidden: boolean) => (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-8 pr-8"
    >
      {words.map((word) => (
        <span key={word} className="flex items-center gap-8">
          {word}
          <span className="text-accent">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee overflow-hidden border-y border-line bg-surface py-6 text-3xl font-bold tracking-tight whitespace-nowrap text-fg/90 sm:text-4xl">
      <div className="marquee-track animate-marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
