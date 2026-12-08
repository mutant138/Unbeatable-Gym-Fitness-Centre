import { plans, site } from "@/data/site";

export default function Plans({ onSelectPlan }) {
  return (
    <section id="plans" className="bg-graphite py-20 text-chalk md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Memberships
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.25rem,1.6rem+2.8vw,3.75rem)] font-extrabold uppercase leading-[0.95]">
              Pick a plan built around your pace
            </h2>
          </div>
          <p className="max-w-md text-sm text-silver sm:text-base">
            Walk-ins are always welcome at {site.landmark}. Request current seasonal rates or book
            a free floor trial in under 30 seconds.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`scroll-reveal flex flex-col rounded-3xl p-7 transition ${
                plan.featured
                  ? "border-2 border-gold bg-obsidian shadow-2xl shadow-gold/10"
                  : "border border-white/10 bg-steel/60"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                    plan.featured
                      ? "bg-gold text-obsidian"
                      : "border border-white/15 bg-white/5 text-silver"
                  }`}
                >
                  {plan.badge}
                </span>
              </div>

              <h3 className="mt-5 font-display text-4xl font-extrabold uppercase leading-none">
                {plan.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-chalk/80">{plan.note}</p>

              <ul className="mt-6 flex-1 space-y-2.5 border-t border-white/10 pt-5 text-sm text-chalk/85">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.2 7.25a1 1 0 0 1-1.42 0l-3.6-3.625a1 1 0 1 1 1.42-1.41l2.89 2.91 6.49-6.533a1 1 0 0 1 1.414-.006Z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onSelectPlan?.(`${plan.name} Membership`)}
                className={`mt-8 min-h-12 w-full rounded-full px-5 py-3 text-center text-sm font-bold transition ${
                  plan.featured
                    ? "bg-gold text-obsidian hover:bg-gold-bright"
                    : "border border-white/20 bg-white/10 text-chalk hover:border-gold hover:bg-gold hover:text-obsidian"
                }`}
              >
                Get {plan.name} Details
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
