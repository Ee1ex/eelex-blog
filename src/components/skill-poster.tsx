import Image from "next/image";

import type { SkillItem } from "../site/skills";

export function SkillPoster({
  skill,
  large = false,
}: {
  skill: SkillItem;
  large?: boolean;
}) {
  if (skill.cover) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-surface-alt ${large ? "aspect-[16/9] max-h-96" : "aspect-[16/9]"}`}
      >
        <Image
          alt={`${skill.name} 封面`}
          className="eelex-skill-cover object-cover transition-transform duration-300"
          fill
          sizes={
            large
              ? "(max-width: 768px) 100vw, 768px"
              : "(max-width: 640px) 100vw, 420px"
          }
          src={skill.cover}
        />
      </div>
    );
  }

  const poster = skill.poster ?? {
    top: "AGENT SKILL · ELX",
    sub: skill.tagline,
    chips: [skill.badge],
  };

  return (
    <div
      className={`eelex-poster-canvas ${large ? "min-h-56 p-6 sm:p-7" : "aspect-[16/9]"}`}
    >
      <div className="eelex-num flex items-center justify-between text-[11px] text-muted">
        <span>{poster.top}</span>
        <span>ELX</span>
      </div>
      <div className="my-2">
        <div
          className={`eelex-num font-bold tracking-[-0.03em] text-ink ${large ? "text-2xl sm:text-3xl" : "text-xl"}`}
        >
          {skill.name}
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-graphite sm:text-[13px]">
          {poster.sub}
        </p>
      </div>
      <div className="eelex-num flex flex-wrap gap-1.5 text-[11px] text-graphite">
        {poster.chips.map((chip) => (
          <span
            className="rounded-md border border-border bg-paper px-2 py-0.5"
            key={chip}
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}
