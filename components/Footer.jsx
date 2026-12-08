import { nav, site } from "@/data/site";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-obsidian py-12 text-silver">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-3">
            <BrandLogo size="md" />
            <p className="max-w-md text-sm text-silver">{site.address}</p>
            <p className="text-sm font-semibold text-chalk">
              Contact:{" "}
              <a href={`tel:${site.phone}`} className="text-gold hover:underline">
                {site.phoneLabel}
              </a>
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="text-chalk/80 transition hover:text-gold">
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-silver/85 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.name}. {site.locality} · {site.motto}.
          </p>
          <p className="inline-flex items-center gap-1.5 text-gold">
            <span aria-hidden="true">★</span>
            <span>
              {site.rating} / 5 rating based on {site.reviewCount} customer reviews
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
