"use client";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/data/site";

export default function TrialDialog({ open, initialPlan, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [plan, setPlan] = useState(initialPlan || "Free Trial Pass");
  const [goal, setGoal] = useState("Strength & Muscle");
  const [slot, setSlot] = useState("Morning");
  const [submitted, setSubmitted] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (initialPlan) setPlan(initialPlan);
  }, [initialPlan]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setSubmitted(false);
      setCopiedSummary(false);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e) => {
        pressedOutside = outside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && outside(e)) onClose();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      return () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }
  }, [onClose]);

  const summaryText = `Hi ${site.name}, I'm ${name.trim() || "interested"} (${
    phone.trim() || "walk-in"
  }). Interested in: ${plan} | Goal: ${goal} | Preferred session: ${slot}.`;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    site.mapQuery
  )}`;

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      className="modal-dialog"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = "";
        onClose();
      }}
    >
      <div className="rounded-3xl border border-white/15 bg-graphite p-6 text-chalk shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <img
              src={site.logo}
              alt=""
              width={44}
              height={44}
              className="h-11 w-11 rounded-full ring-2 ring-gold/60"
            />
            <div>
              <h1 id={titleId} className="font-display text-3xl font-extrabold uppercase leading-none">
                {submitted ? "Pass Ready" : "Book Your Visit"}
              </h1>
              <p className="mt-1 text-xs text-silver">
                {site.name} · {site.locality}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-chalk transition hover:border-gold hover:text-gold"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="trial-name" className="block text-xs font-bold uppercase tracking-wider text-silver">
                Your Name
              </label>
              <input
                id="trial-name"
                type="text"
                autoFocus
                required
                autoComplete="name"
                placeholder="e.g. Karthik Raja"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-obsidian px-4 py-2.5 text-sm text-chalk placeholder:text-silver/50 focus:border-gold focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="trial-phone" className="block text-xs font-bold uppercase tracking-wider text-silver">
                  Mobile Number
                </label>
                <input
                  id="trial-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+91 98XXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-obsidian px-4 py-2.5 text-sm text-chalk placeholder:text-silver/50 focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="trial-plan" className="block text-xs font-bold uppercase tracking-wider text-silver">
                  Interest
                </label>
                <select
                  id="trial-plan"
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-chalk focus:border-gold focus:outline-none"
                >
                  <option value="Free Trial Pass">Free Trial Pass</option>
                  <option value="Walk-In Gym Tour">Walk-In Gym Tour</option>
                  <option value="Monthly Membership">Monthly Membership</option>
                  <option value="Quarterly Membership">Quarterly Membership</option>
                  <option value="Half-Yearly Membership">Half-Yearly Membership</option>
                  <option value="Annual Membership">Annual Membership</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="trial-goal" className="block text-xs font-bold uppercase tracking-wider text-silver">
                  Primary Goal
                </label>
                <select
                  id="trial-goal"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-chalk focus:border-gold focus:outline-none"
                >
                  <option value="Strength & Muscle">Strength &amp; Muscle</option>
                  <option value="Fat Loss & Tone">Fat Loss &amp; Tone</option>
                  <option value="Stamina & Athletic">Stamina &amp; Athletic</option>
                  <option value="General Fitness">General Fitness</option>
                </select>
              </div>

              <div>
                <label htmlFor="trial-slot" className="block text-xs font-bold uppercase tracking-wider text-silver">
                  Preferred Batch
                </label>
                <select
                  id="trial-slot"
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-obsidian px-3.5 py-2.5 text-sm text-chalk focus:border-gold focus:outline-none"
                >
                  <option value="Morning">Morning Batch</option>
                  <option value="Evening">Evening Batch</option>
                  <option value="Flexible">Flexible</option>
                </select>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="min-h-11 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-chalk hover:border-white/40"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-11 rounded-full bg-gold px-6 py-2.5 text-sm font-bold text-obsidian transition hover:bg-gold-bright"
              >
                Confirm Visit Request
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-6 space-y-5">
            <div className="rounded-2xl border border-gold/30 bg-obsidian p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-gold">
                Walk-In Summary Created
              </p>
              <p className="mt-2 text-sm leading-relaxed text-chalk/90">{summaryText}</p>
              <p className="mt-3 border-t border-white/10 pt-3 text-xs text-silver">
                Show this at reception: <strong className="text-chalk">{site.address}</strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleCopySummary}
                className="min-h-11 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-chalk hover:border-gold hover:text-gold"
              >
                {copiedSummary ? "Copied Summary ✓" : "Copy Details"}
              </button>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`https://wa.me/${site.phone.replace("+", "")}?text=${encodeURIComponent(
                    summaryText
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full bg-gold px-6 py-2.5 text-sm font-bold text-obsidian hover:bg-gold-bright"
                >
                  Send via WhatsApp
                </a>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-chalk hover:border-gold hover:text-gold"
                >
                  Directions ↗
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-11 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-chalk hover:border-white/40"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
