"use client";
import { useEffect, useRef, useState } from "react";
import Img from "./Img";
import { amenities, images, site, zones } from "@/data/site";

export default function Zones() {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const lightboxRef = useRef(null);

  const openLightbox = (index) => {
    setSelectedIdx(index);
    lightboxRef.current?.showModal();
  };

  const closeLightbox = () => {
    lightboxRef.current?.close();
    setSelectedIdx(null);
  };

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;

    // Safari fallback for closedby="any"
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e) => {
        pressedOutside = outside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && outside(e)) closeLightbox();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      return () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }
  }, []);

  const currentPhoto = selectedIdx !== null ? images.gallery[selectedIdx] : null;

  return (
    <section id="zones" className="bg-obsidian py-20 text-chalk md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Training Floor
            </p>
            <h2 className="mt-3 max-w-3xl font-display text-[clamp(2.25rem,1.6rem+2.8vw,3.75rem)] font-extrabold uppercase leading-[0.95]">
              Three dedicated zones built for total fitness
            </h2>
          </div>
          <p className="max-w-md text-sm text-silver sm:text-base">
            From compound barbell lifts to endurance intervals and kettlebell conditioning—every
            corner of {site.short} is arranged for smooth flow without crowding.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {zones.map((zone) => (
            <article
              key={zone.title}
              className="scroll-reveal group relative overflow-hidden rounded-3xl border border-white/10 bg-graphite"
            >
              <Img
                src={images[zone.img]}
                alt={`${zone.title} at ${site.name}`}
                className="aspect-[3/4]"
                imgClassName="transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="inline-block rounded-full border border-gold/40 bg-obsidian/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold backdrop-blur-sm">
                  {zone.tag}
                </span>
                <h3 className="mt-3 font-display text-3xl font-bold uppercase leading-none">
                  {zone.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-chalk/80">{zone.text}</p>
              </div>
            </article>
          ))}
        </div>

        <ul className="mt-12 flex flex-wrap gap-2.5" aria-label="Facility highlights">
          {amenities.map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-chalk/90"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="h-4 w-4 shrink-0 text-gold"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.2 7.25a1 1 0 0 1-1.42 0l-3.6-3.625a1 1 0 1 1 1.42-1.41l2.89 2.91 6.49-6.533a1 1 0 0 1 1.414-.006Z"
                  clipRule="evenodd"
                />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-chalk">
              Inside the gym
            </h3>
            <p className="text-xs text-silver">Select any photo to enlarge</p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {images.gallery.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => openLightbox(i)}
                aria-label={`View larger photo: ${photo.caption}`}
                className="group relative overflow-hidden rounded-2xl border border-white/10 text-left focus-visible:outline-gold"
              >
                <Img
                  src={photo.src}
                  alt={photo.caption}
                  className="aspect-square w-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/90 to-transparent p-3 text-xs font-medium text-chalk/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                >
                  {photo.caption}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <dialog
        ref={lightboxRef}
        closedby="any"
        aria-labelledby="lightbox-caption"
        className="modal-dialog"
        onClose={() => setSelectedIdx(null)}
      >
        {currentPhoto && (
          <div className="overflow-hidden rounded-3xl border border-white/15 bg-graphite text-chalk shadow-2xl">
            <div className="relative aspect-[4/3] w-full bg-obsidian">
              <img
                src={currentPhoto.src}
                alt={currentPhoto.caption}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                autoFocus
                onClick={closeLightbox}
                aria-label="Close photo preview"
                className="absolute right-3 top-3 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-obsidian/85 text-chalk backdrop-blur-sm transition hover:bg-gold hover:text-obsidian"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 p-5">
              <h1 id="lightbox-caption" className="text-base font-medium text-chalk">
                {currentPhoto.caption}
              </h1>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx(
                      (selectedIdx - 1 + images.gallery.length) % images.gallery.length
                    )
                  }
                  className="min-h-10 rounded-full border border-white/20 px-4 py-1.5 text-sm font-semibold hover:border-gold hover:text-gold"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIdx((selectedIdx + 1) % images.gallery.length)}
                  className="min-h-10 rounded-full border border-white/20 px-4 py-1.5 text-sm font-semibold hover:border-gold hover:text-gold"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
