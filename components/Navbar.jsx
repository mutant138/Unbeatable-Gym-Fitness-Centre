"use client";
import { useState } from "react";
import { site, nav } from "@/data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-petrol/85 backdrop-blur text-bone">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <a href="#top" className="font-display text-2xl font-bold tracking-wide">
          ATLAS <span className="text-amber">PREMIUM</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-medium text-bone/80 transition hover:text-amber">{label}</a>
          ))}
          <a href={`tel:${site.phone}`} className="rounded-full bg-amber px-5 py-2 text-sm font-semibold text-petrol transition hover:bg-bone">Call now</a>
        </nav>
        <button className="md:hidden p-2" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <span className="block h-0.5 w-6 bg-bone mb-1.5" /><span className="block h-0.5 w-6 bg-bone mb-1.5" /><span className="block h-0.5 w-6 bg-bone" />
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-bone/10 px-5 pb-5 md:hidden" aria-label="Mobile">
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-3 text-lg">{label}</a>
          ))}
          <a href={`tel:${site.phone}`} className="mt-2 rounded-full bg-amber py-3 text-center font-semibold text-petrol">Call {site.phoneLabel}</a>
        </nav>
      )}
    </header>
  );
}
