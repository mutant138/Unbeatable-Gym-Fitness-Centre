import Img from "./Img";
import { images, site } from "@/data/site";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-end text-bone"
    >
      <Img
        src={images.hero}
        alt="Weights and training equipment at Atlas Premium Gym"
        className="absolute inset-0 h-full w-full"
        priority
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-petrol via-petrol/70 to-petrol/20" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-32 md:pb-24">
        <p className="hero-rise mb-4 max-w-md text-mist">
          Madurai’s gym with a doctor on the floor
        </p>
        <h1 className="hero-rise-2 font-display text-[clamp(3.5rem,11vw,9.5rem)] font-bold uppercase leading-[0.88]">
          Train safe.
          <br />
          Train strong.
        </h1>
        <p className="hero-rise-3 mt-6 max-w-xl text-lg text-bone/85">
          Every member starts with a medical evaluation by a registered
          practitioner, so your plan is built around your body, not a template.
        </p>
        <div className="hero-rise-3 mt-8 flex flex-wrap gap-3">
          <a
            href={`tel:${site.phone}`}
            className="rounded-full bg-amber px-7 py-3.5 font-semibold text-petrol transition hover:bg-bone"
          >
            Book a medical check
          </a>
          <a
            href="#plans"
            className="rounded-full border border-bone/40 px-7 py-3.5 font-semibold transition hover:border-amber hover:text-amber"
          >
            See memberships
          </a>
        </div>
        <p className="hero-rise-3 mt-8 text-sm text-mist">
          Open daily {site.hours}
        </p>
      </div>
    </section>
  );
}
