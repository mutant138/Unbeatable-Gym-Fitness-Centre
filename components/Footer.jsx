import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-petrol py-10 text-bone/70">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-5 text-sm md:flex-row">
        <p>© {new Date().getFullYear()} {site.name}, Madurai</p>
        <a href={site.website} className="hover:text-amber">atlasorg.in</a>
      </div>
    </footer>
  );
}
