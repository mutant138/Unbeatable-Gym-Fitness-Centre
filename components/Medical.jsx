import Img from "./Img";
import { images, steps } from "@/data/site";

export default function Medical() {
  return (
    <section id="medical" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-2 md:items-center">
      <Img src={images.medical} alt="Medical practitioner consulting a member" className="aspect-[4/5] rounded-3xl" />
      <div>
        <h2 className="font-display text-5xl font-bold uppercase leading-none md:text-6xl">Founded by a doctor and bodybuilding champion</h2>
        <p className="mt-5 max-w-lg text-lg text-petrol/80">
          Dr. Suraj built Atlas around one idea: fitness plans should be medically sound. Here is how it works.
        </p>
        <ol className="mt-8 space-y-6">
          {steps.map(([title, text], i) => (
            <li key={title} className="flex gap-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-petrol font-display text-xl text-amber">{i + 1}</span>
              <div>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-1 max-w-md text-petrol/75">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
