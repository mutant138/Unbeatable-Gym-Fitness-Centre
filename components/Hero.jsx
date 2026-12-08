import Img from "./Img";
import { images, site, stats } from "@/data/site";

export default function Hero({ onOpenTrial }) {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    site.mapQuery
  )}`;

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-obsidian text-chalk"
    >
      <Img
        src={images.hero}
        alt={`Strength dumbbells and training floor at ${site.name}`}
        className="absolute inset-0 h-full w-full"
        imgClassName="scale-[1.02] object-center"
        priority
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-obsidian/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/45 to-transparent"
      />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-10 pt-32 md:pb-16">
        <div className="hero-rise inline-flex flex-wrap items-center gap-2.5 rounded-full border border-gold/35 bg-obsidian/75 px-4 py-1.5 text-sm backdrop-blur-md badge-surface">
          <span className="inline-flex items-center gap-1 font-bold text-gold">
            <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 fill-current">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 0 0-.364 1.118l1.287 3.96c.3.922-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 0 0-1.176 0l-3.368 2.448c-.784.57-1.838-.196-1.539-1.118l1.287-3.96a1 1 0 0 0-.364-1.118L2.05 9.387c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.299-3.96Z" />
            </svg>
            {site.rating} / 5 ({site.reviewCount} Reviews)
          </span>
          <span className="text-white/30" aria-hidden="true">
            •
          </span>
          <span className="font-semibold text-chalk">Unisex AC</span>
          <span className="hidden text-white/30 sm:inline" aria-hidden="true">
            •
          </span>
          <span className="hidden text-gold/95 sm:inline">{site.relocatedNote}</span>
        </div>

        <h1 className="hero-rise-2 mt-6 max-w-5xl font-display text-[clamp(3.15rem,2.1rem+5.2vw,6.8rem)] font-extrabold uppercase leading-[0.89] tracking-tight">
          Work Hard.
          <br />
          Stay <span className="text-gold">Unbeatable</span>.
        </h1>

        <p className="hero-rise-3 mt-5 max-w-2xl text-base text-chalk/85 sm:text-lg">
          {site.name} is now at our new Unisex AC facility on{" "}
          <strong className="text-chalk">Anna Nagar Main Road, Madurai</strong>{" "}
          ({site.landmark})—built for strength, cardio conditioning, and guided coaching.
        </p>

        <div className="hero-rise-3 mt-8 flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            onClick={() => onOpenTrial?.("Free Trial Pass")}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-base font-bold text-obsidian shadow-lg shadow-gold/15 transition hover:bg-gold-bright"
          >
            <span>Book a Free Trial</span>
            <span aria-hidden="true">→</span>
          </button>

          <a
            href={`tel:${site.phone}`}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-base font-semibold text-chalk backdrop-blur-sm transition hover:border-gold hover:text-gold"
          >
            Call {site.phoneLabel}
          </a>

          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-silver transition hover:text-chalk"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 text-gold"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 21s-7-5.686-7-11a7 7 0 1 1 14 0c0 5.314-7 11-7 11Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <span>{site.landmark}</span>
          </a>
        </div>

        <dl className="hero-rise-3 mt-12 grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-obsidian/70 p-4 backdrop-blur-md sm:grid-cols-4 sm:gap-6 sm:p-6">
          {stats.map((item) => (
            <div key={item.label} className="border-l-2 border-gold/60 pl-3.5">
              <dt className="text-xs font-medium uppercase tracking-wider text-silver">
                {item.label}
              </dt>
              <dd className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-chalk sm:text-3xl">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
