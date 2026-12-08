"use client";
import { useState } from "react";
import { site } from "@/data/site";

export default function Visit({ onOpenTrial }) {
  const [copied, setCopied] = useState(false);
  const encodedQuery = encodeURIComponent(site.mapQuery);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(site.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="visit" className="mx-auto max-w-7xl px-5 py-20 md:py-28">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-obsidian/65">
            Visit Us in Madurai
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.25rem,1.6rem+2.8vw,3.75rem)] font-extrabold uppercase leading-[0.95] text-obsidian">
            Step onto the floor today
          </h2>

          <dl className="mt-8 space-y-6">
            <div className="rounded-2xl border border-obsidian/10 bg-white p-5 shadow-sm">
              <dt className="text-xs font-bold uppercase tracking-wider text-obsidian/60">
                Address
              </dt>
              <dd className="mt-1.5 text-base font-medium leading-relaxed text-obsidian">
                {site.address}
              </dd>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-obsidian/10 bg-white p-5 shadow-sm">
                <dt className="text-xs font-bold uppercase tracking-wider text-obsidian/60">
                  Landmark
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-obsidian">{site.landmark}</dd>
              </div>
              <div className="rounded-2xl border border-obsidian/10 bg-white p-5 shadow-sm">
                <dt className="text-xs font-bold uppercase tracking-wider text-obsidian/60">
                  Rating
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-obsidian">
                  {site.rating} / 5 ({site.reviewCount} reviews)
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-obsidian px-6 py-3 text-sm font-bold text-chalk transition hover:bg-steel"
            >
              <span>Get Directions</span>
              <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenTrial?.("Walk-In Gym Tour")}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-bold text-obsidian transition hover:bg-gold-bright"
            >
              Schedule Walk-In Visit
            </button>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-obsidian/25 bg-white px-5 py-3 text-sm font-semibold text-obsidian transition hover:border-obsidian"
            >
              {copied ? "Copied Address ✓" : "Copy Address"}
            </button>
          </div>

          <p className="sr-only" aria-live="polite">
            {copied ? "Gym address copied to clipboard." : ""}
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-3xl border border-obsidian/15 bg-white p-2 shadow-xl">
            <iframe
              title={`${site.name} location map in Ahimsapuram, Sellur, Madurai`}
              src={`https://www.google.com/maps?q=${encodedQuery}&output=embed`}
              loading="lazy"
              className="min-h-[380px] w-full rounded-2xl border-0 md:min-h-[440px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
