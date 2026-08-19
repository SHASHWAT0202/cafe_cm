"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Calendar from "@/components/reservation/Calendar";
import GuestSelector from "@/components/reservation/GuestSelector";
import TimeSlots from "@/components/reservation/TimeSlots";
import DetailsForm, { type Details, type DetailErrors } from "@/components/reservation/DetailsForm";
import Confirmation from "@/components/reservation/Confirmation";
import Button from "@/components/core/Button";
import AnimatedText from "@/components/core/AnimatedText";
import { mockReference } from "@/data/reservation";
import { formatLongDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: "date", label: "Date" },
  { id: "guests", label: "Guests" },
  { id: "time", label: "Time" },
  { id: "details", label: "Details" },
  { id: "review", label: "Confirm" },
] as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const emptyDetails: Details = {
  name: "",
  email: "",
  phone: "",
  occasion: "No occasion",
  notes: "",
};

/**
 * Five steps, one at a time, with everything already chosen kept in view.
 * Front-end only: availability is generated from a deterministic mock and no
 * reservation is submitted anywhere.
 */
export default function Reservation() {
  const root = useRef<HTMLElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState(0);
  const [shown, setShown] = useState(0);
  const [done, setDone] = useState(false);

  const [date, setDate] = useState<Date | null>(null);
  const [guests, setGuests] = useState<number | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [details, setDetails] = useState<Details>(emptyDetails);
  const [errors, setErrors] = useState<DetailErrors>({});

  /* --- step transitions ------------------------------------------------ */
  useGSAP(
    () => {
      if (step === shown) return;
      const el = paneRef.current;
      if (!el) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        setShown(step);
        return;
      }

      const dir = step > shown ? 1 : -1;
      gsap.to(el, {
        autoAlpha: 0,
        y: -16 * dir,
        duration: 0.28,
        ease: "power2.in",
        onComplete: () => setShown(step),
      });
    },
    { dependencies: [step] },
  );

  useGSAP(
    () => {
      const el = paneRef.current;
      if (!el) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        gsap.set(el, { autoAlpha: 1, y: 0 });
        return;
      }
      gsap
        .timeline()
        .fromTo(el, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" })
        .fromTo(
          el.querySelectorAll("[data-stagger]"),
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power3.out" },
          0.05,
        );
    },
    { dependencies: [shown] },
  );

  /* --- flow ------------------------------------------------------------ */
  const advance = (next: number) => setStep(Math.min(next, STEPS.length - 1));

  const pickDate = (d: Date) => {
    setDate(d);
    setTime(null);
    window.setTimeout(() => advance(1), 260);
  };

  const pickGuests = (n: number) => {
    setGuests(n);
    setTime(null);
    window.setTimeout(() => advance(2), 260);
  };

  const pickTime = (t: string) => {
    setTime(t);
    window.setTimeout(() => advance(3), 260);
  };

  const validate = () => {
    const next: DetailErrors = {};
    if (details.name.trim().length < 2) next.name = "Please tell us a name";
    if (!EMAIL.test(details.email.trim())) next.email = "Check the email address";
    // A phone number matters when the party is too big to re-seat quietly.
    if ((guests ?? 0) > 8 && details.phone.trim().length < 6) {
      next.phone = "Needed for larger parties";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = () => {
    if (!date || !time || !guests) return;
    setDone(true);
    window.requestAnimationFrame(() =>
      root.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };

  const reset = () => {
    setDone(false);
    setStep(0);
    setShown(0);
    setDate(null);
    setGuests(null);
    setTime(null);
    setDetails(emptyDetails);
    setErrors({});
  };

  const canContinue =
    (shown === 0 && date) ||
    (shown === 1 && guests) ||
    (shown === 2 && time) ||
    shown === 3 ||
    shown === 4;

  const summary = [
    { k: "Date", v: date ? formatLongDate(date) : "—" },
    { k: "Guests", v: guests ? `${guests}${guests > 8 ? "+" : ""}` : "—" },
    { k: "Time", v: time ?? "—" },
  ];

  if (done && date && time && guests) {
    return (
      <section ref={root} id="reserve" className="scroll-mt-0">
        <Confirmation
          date={date}
          time={time}
          guests={guests}
          name={details.name}
          reference={mockReference(date, time)}
          onReset={reset}
        />
      </section>
    );
  }

  return (
    <section ref={root} id="reserve" className="relative bg-cream text-ink">
      <div className="container-edge py-[clamp(5rem,14vh,9rem)]">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: the standing summary */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="mb-6 flex items-center gap-4">
                <span className="eyebrow text-ink/40">13</span>
                <span aria-hidden className="h-px w-10 bg-ink/20" />
                <span className="eyebrow text-ink/40">Reservations</span>
              </div>

              <AnimatedText
                as="h2"
                className="font-display text-[clamp(2.25rem,5vw,4rem)] font-light leading-[0.94] tracking-[-0.03em] text-ink"
              >
                Reserve your table.
              </AnimatedText>

              <p className="mt-5 max-w-xs text-sm leading-[1.8] text-ink/60">
                Up to eight online. Larger tables, the back room, and anything
                unusual — ring us and we will sort it.
              </p>

              {/* choices so far */}
              <dl className="mt-10 space-y-4 border-t border-ink/12 pt-8">
                {summary.map((row, i) => (
                  <div key={row.k} className="flex items-baseline justify-between gap-4">
                    <dt
                      className={cn(
                        "eyebrow transition-colors duration-400",
                        shown === i ? "text-ember" : "text-ink/35",
                      )}
                    >
                      {row.k}
                    </dt>
                    <dd
                      className={cn(
                        "font-display text-base transition-colors duration-400",
                        row.v === "—" ? "text-ink/25" : "text-ink",
                      )}
                    >
                      {row.v}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* step rail */}
              <ol className="mt-10 hidden gap-1 lg:flex">
                {STEPS.map((s, i) => (
                  <li key={s.id} className="flex-1">
                    <button
                      onClick={() => i < step && setStep(i)}
                      disabled={i > step}
                      aria-current={i === shown ? "step" : undefined}
                      className="group w-full text-left"
                    >
                      <span
                        className={cn(
                          "mb-2 block h-px w-full transition-colors duration-500",
                          i <= shown ? "bg-ember" : "bg-ink/15",
                        )}
                      />
                      <span
                        className={cn(
                          "font-mono text-[0.5625rem] uppercase tracking-[0.14em] transition-colors duration-400",
                          i === shown ? "text-ink" : i < shown ? "text-ink/45" : "text-ink/25",
                        )}
                      >
                        {s.label}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right: the active step */}
          <div className="lg:col-span-7 lg:col-start-6">
            <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-ink/12 pb-5">
              <h3 className="font-display text-2xl font-light text-ink">
                {shown === 0 && "Choose a date"}
                {shown === 1 && "How many of you?"}
                {shown === 2 && "Pick a time"}
                {shown === 3 && "Your details"}
                {shown === 4 && "One last look"}
              </h3>
              <span className="font-mono text-[0.625rem] tracking-[0.18em] text-ink/35">
                {String(shown + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
              </span>
            </div>

            <div ref={paneRef}>
              {shown === 0 && (
                <div data-stagger className="max-w-[30rem]">
                  <Calendar value={date} onChange={pickDate} />
                </div>
              )}

              {shown === 1 && (
                <div data-stagger>
                  <GuestSelector value={guests} onChange={pickGuests} />
                </div>
              )}

              {shown === 2 && date && guests && (
                <div data-stagger>
                  <TimeSlots date={date} guests={guests} value={time} onChange={pickTime} />
                </div>
              )}

              {shown === 3 && (
                <div data-stagger>
                  <DetailsForm
                    value={details}
                    errors={errors}
                    onChange={(patch) => {
                      setDetails((d) => ({ ...d, ...patch }));
                      setErrors({});
                    }}
                  />
                </div>
              )}

              {shown === 4 && date && time && guests && (
                <div data-stagger className="space-y-8">
                  <dl className="grid grid-cols-2 gap-x-8 gap-y-7 border-b border-ink/12 pb-8 sm:grid-cols-3">
                    {[
                      { k: "Date", v: formatLongDate(date) },
                      { k: "Time", v: time },
                      { k: "Guests", v: `${guests}${guests > 8 ? "+" : ""}` },
                      { k: "Name", v: details.name },
                      { k: "Email", v: details.email },
                      { k: "Phone", v: details.phone || "—" },
                    ].map((row) => (
                      <div key={row.k}>
                        <dt className="eyebrow mb-2 text-ink/35">{row.k}</dt>
                        <dd className="break-words font-display text-lg font-light text-ink">
                          {row.v}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {details.notes && (
                    <div>
                      <p className="eyebrow mb-2 text-ink/35">Note to the kitchen</p>
                      <p className="max-w-lg text-sm leading-relaxed text-ink/70">
                        {details.notes}
                      </p>
                    </div>
                  )}

                  <p className="max-w-lg font-mono text-[0.625rem] leading-relaxed tracking-[0.12em] text-ink/35">
                    TABLES ARE HELD FOR 15 MINUTES. THIS IS A CONCEPT SITE — CONFIRMING
                    HERE DOES NOT CREATE A REAL BOOKING.
                  </p>
                </div>
              )}
            </div>

            {/* navigation */}
            <div className="mt-10 flex items-center justify-between gap-6 border-t border-ink/12 pt-8">
              <button
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={shown === 0}
                className="eyebrow text-ink/45 transition-colors duration-300 hover:text-ink disabled:opacity-0"
              >
                ← Back
              </button>

              {shown === 3 && (
                <Button
                  onClick={() => validate() && advance(4)}
                  size="lg"
                  variant="ink"
                  arrow
                >
                  Review
                </Button>
              )}

              {shown === 4 && (
                <Button
                  onClick={submit}
                  size="lg"
                  variant="ink"
                  magnetic
                >
                  Confirm reservation
                </Button>
              )}

              {shown < 3 && (
                <span className="eyebrow text-ink/30">
                  {canContinue ? "Continuing…" : "Make a choice to continue"}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
