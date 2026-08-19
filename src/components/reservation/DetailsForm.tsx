"use client";

import { Field, TextArea } from "@/components/core/Input";
import { occasions } from "@/data/reservation";
import { cn } from "@/lib/utils";

export type Details = {
  name: string;
  email: string;
  phone: string;
  occasion: string;
  notes: string;
};

export type DetailErrors = Partial<Record<"name" | "email" | "phone", string>>;

type Props = {
  value: Details;
  errors: DetailErrors;
  onChange: (patch: Partial<Details>) => void;
};

export default function DetailsForm({ value, errors, onChange }: Props) {
  return (
    <div className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <Field
          label="Name"
          value={value.name}
          error={errors.name}
          autoComplete="name"
          placeholder="Who is the table under?"
          onChange={(e) => onChange({ name: e.target.value })}
        />
        <Field
          label="Email"
          type="email"
          inputMode="email"
          value={value.email}
          error={errors.email}
          autoComplete="email"
          placeholder="you@example.com"
          hint={errors.email ? undefined : "We send one confirmation, nothing else"}
          onChange={(e) => onChange({ email: e.target.value })}
        />
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <Field
          label="Phone"
          type="tel"
          inputMode="tel"
          value={value.phone}
          error={errors.phone}
          autoComplete="tel"
          placeholder="In case the kitchen runs late"
          onChange={(e) => onChange({ phone: e.target.value })}
        />

        <div>
          <span className="eyebrow mb-3 block text-ink/45">Occasion</span>
          <div className="flex flex-wrap gap-2">
            {occasions.map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => onChange({ occasion: o })}
                aria-pressed={value.occasion === o}
                className={cn(
                  "eyebrow rounded-full border px-4 py-2 transition-colors duration-300",
                  value.occasion === o
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/15 text-ink/55 hover:border-ink/45 hover:text-ink",
                )}
              >
                {o}
              </button>
            ))}
          </div>
        </div>
      </div>

      <TextArea
        label="Anything we should know"
        optional
        value={value.notes}
        placeholder="Allergies, a pushchair, a quiet corner, a birthday you would rather we didn't announce."
        onChange={(e) => onChange({ notes: e.target.value })}
      />
    </div>
  );
}
