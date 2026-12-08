import { site } from "@/data/site";

export default function BrandLogo({ size = "md", showSubtitle = true, lightText = true }) {
  const dim = size === "lg" ? "h-12 w-12" : size === "sm" ? "h-9 w-9" : "h-10 w-10";
  const titleColor = lightText ? "text-chalk" : "text-obsidian";
  const subColor = lightText ? "text-silver" : "text-obsidian/65";

  return (
    <span className="inline-flex items-center gap-3">
      <span
        className={`relative inline-flex shrink-0 overflow-hidden rounded-full ring-2 ring-gold/60 bg-obsidian shadow-sm ${dim}`}
      >
        <img
          src={site.logo}
          alt={`${site.name} emblem`}
          width={48}
          height={48}
          className="h-full w-full object-cover"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-xl font-extrabold uppercase tracking-wider sm:text-2xl ${titleColor}`}
        >
          UNBEATABLE <span className="text-gold">GYM</span>
        </span>
        {showSubtitle && (
          <span className={`mt-0.5 text-[0.68rem] font-medium uppercase tracking-[0.16em] ${subColor}`}>
            {site.tagline} · Madurai
          </span>
        )}
      </span>
    </span>
  );
}
