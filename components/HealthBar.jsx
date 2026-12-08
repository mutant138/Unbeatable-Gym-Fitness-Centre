import Img from "./Img";
import { images } from "@/data/site";

export default function HealthBar() {
  return (
    <section id="healthbar" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-2 md:items-center">
      <div className="md:order-2">
        <Img src={images.healthbar} alt="Healthy meal from the Atlas Health Bar" className="aspect-square rounded-3xl" />
      </div>
      <div>
        <h2 className="font-display text-5xl font-bold uppercase leading-none md:text-6xl">Eat what your plan asks for</h2>
        <p className="mt-5 max-w-lg text-lg text-petrol/80">
          The Health Bar serves customized diet meals at affordable prices, made to match your training goals. Pick up a meal on your way out of the gym.
        </p>
        <a href="tel:+919500567924" className="mt-8 inline-block rounded-full bg-petrol px-7 py-3.5 font-semibold text-bone transition hover:bg-petrol-2">Ask about diet meals</a>
      </div>
    </section>
  );
}
