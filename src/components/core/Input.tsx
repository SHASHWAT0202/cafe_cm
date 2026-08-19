"use client";

import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Base = {
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
};

const shell =
  "w-full border-b bg-transparent pb-3 pt-2 text-ink placeholder:text-ink/25 transition-colors duration-300 focus:outline-none";

export function Field({
  label,
  error,
  hint,
  optional,
  className,
  ...rest
}: Base & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow mb-1 flex items-baseline gap-2 text-ink/45">
        {label}
        {optional && <span className="text-ink/25">Optional</span>}
      </label>
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        className={cn(
          shell,
          error ? "border-ember" : "border-ink/20 focus:border-ink",
        )}
        {...rest}
      />
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 font-mono text-[0.625rem] tracking-[0.12em] text-ember">
          {error.toUpperCase()}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-2 font-mono text-[0.625rem] tracking-[0.12em] text-ink/30">
          {hint.toUpperCase()}
        </p>
      ) : null}
    </div>
  );
}

export function TextArea({
  label,
  error,
  hint,
  optional,
  className,
  ...rest
}: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow mb-1 flex items-baseline gap-2 text-ink/45">
        {label}
        {optional && <span className="text-ink/25">Optional</span>}
      </label>
      <textarea
        id={id}
        rows={3}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={cn(shell, "resize-none", error ? "border-ember" : "border-ink/20 focus:border-ink")}
        {...rest}
      />
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 font-mono text-[0.625rem] tracking-[0.12em] text-ember">
          {error.toUpperCase()}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-2 font-mono text-[0.625rem] tracking-[0.12em] text-ink/30">
          {hint.toUpperCase()}
        </p>
      ) : null}
    </div>
  );
}
