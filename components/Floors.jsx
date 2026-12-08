import Img from "./Img";
import { floors, images, amenities } from "@/data/site";

export default function Floors() {
  return (
    <section id="floors" className="bg-petrol py-24 text-bone">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="max-w-3xl font-display text-5xl font-bold uppercase leading-none md:text-6xl">Three floors, three ways to train</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {floors.map((f, i) => (
            <article key={f.title} className={`group relative overflow-hidden rounded-3xl ${i === 0 ? "md:row-span-1" : ""}`}>
              <Img src={images[f.img]} alt={f.title} className="aspect-[3/4]" />
              <div className="absolute inset-0 bg-gradient-to-t from-petrol/95 via-petrol/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-3xl font-bold uppercase">{f.title}</h3>
                <p className="mt-2 text-bone/80">{f.text}</p>
              </div>
            </article>
          ))}
        </div>
        <ul className="mt-12 flex flex-wrap gap-3">
          {amenities.map((a) => (
            <li key={a} className="rounded-full border border-bone/25 px-5 py-2 text-sm">{a}</li>
          ))}
        </ul>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {images.gallery.map((src, i) => (
            <Img key={src} src={src} alt={`Atlas gym training ${i + 1}`} className="aspect-square rounded-2xl" />
          ))}
        </div>
      </div>
    </section>
  );
}
