"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { nav, site } from "@/data/site";
import BrandLogo from "./BrandLogo";

export default function Navbar({ onOpenTrial }) {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef(null);
  const scrollerRef = useRef(null);
  const sheetRef = useRef(null);

  const closeDrawer = useCallback(() => {
    const scroller = scrollerRef.current;
    const drawer = drawerRef.current;
    if (!scroller || !drawer || !drawer.open) return;
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
  }, []);

  const openDrawer = useCallback(async () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;

    drawer.showModal();

    if (typeof CSS !== "undefined" && !CSS.supports("scroll-initial-target", "nearest")) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }

    scroller.scrollTo({ left: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    const visibleThreshold = Math.max(0.001, 1 / (window.innerWidth || 1000));
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          setOpen(false);
        }
        if (entry.intersectionRatio >= 0.99) {
          setOpen(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] }
    );
    observer.observe(sheet);

    const handleScrollFallback = () => {
      if (!sheet.offsetWidth) return;
      const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / sheet.offsetWidth));
      drawer.style.setProperty("--drawer-backdrop", String(ratio));
    };

    const needsBackdropFallback =
      typeof CSS !== "undefined" && !CSS.supports("animation-timeline: scroll()");
    if (needsBackdropFallback) {
      scroller.addEventListener("scroll", handleScrollFallback, { passive: true });
    }

    const handleCancel = (event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      }
    };
    drawer.addEventListener("cancel", handleCancel);

    return () => {
      observer.disconnect();
      drawer.removeEventListener("cancel", handleCancel);
      if (needsBackdropFallback) {
        scroller.removeEventListener("scroll", handleScrollFallback);
      }
    };
  }, [closeDrawer]);

  const handleLinkClick = () => {
    closeDrawer();
  };

  return (
    <>
      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-4 z-[100] rounded-lg bg-gold px-4 py-2.5 text-sm font-bold text-obsidian shadow-xl"
      >
        Skip to main content
      </a>

      <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-obsidian/85 text-chalk backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5">
          <a href="#top" className="shrink-0 rounded-lg py-1" aria-label={`${site.name} home`}>
            <BrandLogo size="md" />
          </a>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {nav.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="text-sm font-medium text-chalk/80 transition hover:text-gold"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${site.phone}`}
              className="hidden min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-chalk transition hover:border-gold hover:text-gold xl:inline-flex"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 text-gold"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z" />
              </svg>
              <span>{site.phoneLabel}</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenTrial?.("Free Trial Pass")}
              className="hidden min-h-11 items-center justify-center rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-obsidian transition hover:bg-gold-bright sm:inline-flex"
            >
              Book Free Trial
            </button>

            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 p-2.5 text-chalk transition hover:border-gold/50 hover:text-gold lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-drawer"
              aria-label="Open navigation menu"
              onClick={openDrawer}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={drawerRef}
        id="mobile-drawer"
        className="Drawer"
        aria-label="Mobile navigation"
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target)) {
            closeDrawer();
          }
        }}
      >
        <div ref={scrollerRef} className="Drawer-scroller">
          <nav
            ref={sheetRef}
            className="Drawer-sheet border-r border-white/10 bg-obsidian px-6 py-6 text-chalk shadow-2xl"
            aria-label="Mobile"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-5">
              <BrandLogo size="sm" showSubtitle={false} />
              <button
                type="button"
                autoFocus
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-chalk transition hover:border-gold hover:text-gold"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <ul className="mt-6 flex flex-col gap-1">
              {nav.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={handleLinkClick}
                    className="flex min-h-12 items-center justify-between rounded-xl px-3 py-3 text-lg font-medium text-chalk/90 transition hover:bg-white/5 hover:text-gold"
                  >
                    <span>{label}</span>
                    <span aria-hidden="true" className="text-silver">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-3 border-t border-white/10 pt-5">
              <a
                href={`tel:${site.phone}`}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold text-chalk transition hover:border-gold hover:text-gold"
              >
                <span>Call {site.phoneLabel}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  onOpenTrial?.("Free Trial Pass");
                }}
                className="w-full min-h-12 rounded-full bg-gold px-5 py-3 text-center text-sm font-bold text-obsidian transition hover:bg-gold-bright"
              >
                Book Free Trial
              </button>
              <p className="text-xs leading-relaxed text-silver">{site.address}</p>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
