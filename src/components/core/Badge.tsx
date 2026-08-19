import { cn } from "@/lib/utils";
import { dietaryLabels, type Dietary } from "@/data/menu";

export function DietaryBadge({ code, tone = "light" }: { code: Dietary; tone?: "light" | "dark" }) {
  return (
    <abbr
      title={dietaryLabels[code]}
      className={cn(
        "font-mono text-[0.5625rem] tracking-[0.16em] no-underline",
        tone === "light" ? "text-cream/40" : "text-ink/40",
      )}
    >
      {code}
    </abbr>
  );
}

export function Pill({
  children,
  className,
  active = false,
}: {
  children: React.ReactNode;
  className?: string;
  active?: boolean;
}) {
  return (
    <span
      className={cn(
        "eyebrow inline-flex items-center rounded-full border px-4 py-2 transition-colors duration-400",
        active
          ? "border-ember bg-ember text-paper"
          : "border-cream/18 text-cream/55 hover:border-cream/45 hover:text-cream",
        className,
      )}
    >
      {children}
    </span>
  );
}
