import { reviewHighlights, site } from "@/data/site";

const ratingBars = [
  { stars: "5★", pct: 93 },
  { stars: "4★", pct: 5 },
  { stars: "3★", pct: 2 },
];

export default function Reviews() {
  return (
    <section id="reviews" className="mx-auto max-w-7xl px-5 py-20 md:py-28">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="rounded-3xl bg-obsidian p-8 text-chalk shadow-xl lg:col-span-4">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
            Community Rating
          </p>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-display text-7xl font-extrabold leading-none text-chalk">
              {site.rating}
            </span>
            <span className="text-lg font-semibold text-silver">/ 5.0</span>
          </div>

          <div
            className="mt-3 flex items-center gap-1 text-gold"
            aria-label={`${site.rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5 fill-current">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 0 0-.364 1.118l1.287 3.96c.3.922-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 0 0-1.176 0l-3.368 2.448c-.784.57-1.838-.196-1.539-1.118l1.287-3.96a1 1 0 0 0-.364-1.118L2.05 9.387c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.299-3.96Z" />
              </svg>
            ))}
          </div>

          <p className="mt-2 text-sm text-silver">
            Based on <strong className="text-chalk">{site.reviewCount} customer reviews</strong> in
            Madurai
          </p>

          <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
            {ratingBars.map((bar) => (
              <div key={bar.stars} className="flex items-center gap-3 text-xs">
                <span className="w-7 font-semibold text-chalk">{bar.stars}</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gold"
                    style={{ width: `${bar.pct}%` }}
                  />
                </div>
                <span className="w-9 text-right text-silver">{bar.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-obsidian/65">
            Why Members Stay
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.25rem,1.6rem+2.8vw,3.75rem)] font-extrabold uppercase leading-[0.95] text-obsidian">
            Madurai’s trusted neighborhood strength hub
          </h2>
          <p className="mt-3 max-w-2xl text-base text-obsidian/75">
            Consistent hygiene, well-kept machines, and welcoming coaches have earned{" "}
            {site.name} a 4.9/5 reputation—now continuing in our expanded Unisex AC home on Anna
            Nagar Main Road.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {reviewHighlights.map((item) => (
              <blockquote
                key={item.tag}
                className="scroll-reveal flex flex-col justify-between rounded-3xl border border-obsidian/10 bg-white p-6 shadow-sm"
              >
                <div>
                  <span className="inline-block rounded-full bg-chalk px-3 py-1 text-xs font-bold text-obsidian">
                    {item.tag}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-obsidian/85">“{item.quote}”</p>
                </div>
                <footer className="mt-6 border-t border-obsidian/10 pt-4 text-xs">
                  <p className="font-bold text-obsidian">{item.author}</p>
                  <p className="text-obsidian/65">{item.area}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
