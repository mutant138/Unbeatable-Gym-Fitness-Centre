import { plans, site } from "@/data/site";

export default function Plans() {
  return (
    <section id="plans" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="font-display text-5xl font-bold uppercase leading-none md:text-6xl">Pick a plan that fits your pace</h2>
        <p className="mt-4 max-w-xl text-petrol/75">Discounts are often available for students and seniors. Walk-ins are welcome; book ahead for personal training or therapy sessions.</p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((p) => (
            <div key={p.name} className={`flex flex-col rounded-3xl p-7 ${p.featured ? "bg-petrol text-bone" : "bg-bone"}`}>
              <h3 className="font-display text-3xl font-bold uppercase">{p.name}</h3>
              <p className={`mt-3 flex-1 ${p.featured ? "text-bone/80" : "text-petrol/75"}`}>{p.note}</p>
              <a href={`tel:${site.phone}`} className={`mt-8 rounded-full px-5 py-3 text-center font-semibold transition ${p.featured ? "bg-amber text-petrol hover:bg-bone" : "bg-petrol text-bone hover:bg-petrol-2"}`}>
                Get current price
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
