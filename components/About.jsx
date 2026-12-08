"use client";
import { useState } from "react";
import Img from "./Img";
import { goalTracks, images, pillars, site } from "@/data/site";

export default function About() {
  const [activeGoal, setActiveGoal] = useState(goalTracks[0].id);
  const current = goalTracks.find((g) => g.id === activeGoal) || goalTracks[0];

  const handleKeyDown = (e, idx) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveGoal(goalTracks[(idx + 1) % goalTracks.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveGoal(goalTracks[(idx - 1 + goalTracks.length) % goalTracks.length].id);
    }
  };

  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="relative lg:col-span-5">
          <Img
            src={images.about}
            alt={`Focused strength training inside ${site.name} in Madurai`}
            className="aspect-[4/5] rounded-3xl shadow-2xl"
          />

          <div className="absolute -bottom-5 right-4 left-4 flex items-center gap-4 rounded-2xl border border-white/15 bg-obsidian p-4 text-chalk shadow-xl sm:left-auto sm:right-5 sm:max-w-xs">
            <img
              src={site.logo}
              alt={`${site.name} crest`}
              width={56}
              height={56}
              className="h-14 w-14 shrink-0 rounded-full ring-2 ring-gold/60"
            />
            <div>
              <p className="font-display text-lg font-bold uppercase tracking-wide text-gold">
                {site.rating}★ Rated Facility
              </p>
              <p className="text-xs text-silver">
                Unisex AC · Trusted by {site.reviewCount} reviewers across Madurai
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-obsidian/65">
            Training Philosophy
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.25rem,1.6rem+2.8vw,3.75rem)] font-extrabold uppercase leading-[0.95] text-obsidian">
            Built for consistent progress—now in Anna Nagar
          </h2>
          <p className="mt-4 max-w-2xl text-base text-obsidian/75 sm:text-lg">
            At {site.name}, great workouts aren’t left to guesswork. Shifted from Sellur to our
            air-conditioned unisex space at Ferouz Tower, every member gets clear structure and
            practical guidance.
          </p>

          <ol className="mt-8 grid gap-5 sm:grid-cols-3">
            {pillars.map(([title, text], i) => (
              <li
                key={title}
                className="scroll-reveal rounded-2xl border border-obsidian/10 bg-white p-5 shadow-sm"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-obsidian font-display text-lg font-bold text-gold">
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold text-obsidian">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-obsidian/75">{text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 rounded-3xl border border-obsidian/12 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-obsidian/60">
                Preview your training track
              </p>
              <div
                role="tablist"
                aria-label="Training goals"
                className="flex flex-wrap gap-1.5 rounded-full bg-chalk p-1"
              >
                {goalTracks.map((track, idx) => {
                  const selected = track.id === activeGoal;
                  return (
                    <button
                      key={track.id}
                      id={`tab-${track.id}`}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      aria-controls={`panel-${track.id}`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActiveGoal(track.id)}
                      onKeyDown={(e) => handleKeyDown(e, idx)}
                      className={`min-h-9 rounded-full px-4 py-1.5 text-xs font-bold transition ${
                        selected
                          ? "bg-obsidian text-gold shadow-sm"
                          : "text-obsidian/75 hover:text-obsidian"
                      }`}
                    >
                      {track.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              id={`panel-${current.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${current.id}`}
              className="mt-5 border-t border-obsidian/10 pt-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-bold text-obsidian">{current.headline}</h3>
                <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-bold text-obsidian">
                  {current.split}
                </span>
              </div>
              <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                {current.focus.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-obsidian/80">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
