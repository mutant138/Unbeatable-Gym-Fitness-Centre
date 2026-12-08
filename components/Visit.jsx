import { site } from "@/data/site";

export default function Visit() {
  const q = encodeURIComponent("Atlas Premium Gym & Fitness, Balarengapuram, Madurai");
  return (
    <section id="visit" className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:grid-cols-2">
      <div>
        <h2 className="font-display text-5xl font-bold uppercase leading-none md:text-6xl">Come in today</h2>
        <dl className="mt-8 space-y-6">
          <div><dt className="font-semibold">Hours</dt><dd className="text-petrol/80">Every day, {site.hours}</dd></div>
          <div><dt className="font-semibold">Address</dt><dd className="max-w-md text-petrol/80">{site.address}</dd></div>
          <div><dt className="font-semibold">Phone</dt><dd><a className="text-petrol/80 underline underline-offset-4 hover:text-petrol" href={`tel:${site.phone}`}>{site.phoneLabel}</a></dd></div>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`tel:${site.phone}`} className="rounded-full bg-petrol px-6 py-3 font-semibold text-bone hover:bg-petrol-2">Call</a>
          <a href={`https://wa.me/${site.phone.replace("+", "")}`} className="rounded-full border border-petrol px-6 py-3 font-semibold hover:bg-petrol hover:text-bone">WhatsApp</a>
          <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noreferrer" className="rounded-full border border-petrol px-6 py-3 font-semibold hover:bg-petrol hover:text-bone">Get directions</a>
        </div>
      </div>
      <iframe title="Atlas Premium Gym location map" src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" className="min-h-[360px] w-full rounded-3xl border-0" />
    </section>
  );
}
