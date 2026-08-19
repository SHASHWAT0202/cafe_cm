import { cn } from "@/lib/utils";
import AnimatedText from "./AnimatedText";

type Props = {
  index?: string;
  label?: string;
  title: string;
  className?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

/**
 * The recurring editorial header: a mono index, a hairline, a label,
 * then display type. Consistency here is what makes the page feel authored.
 */
export default function SectionHeading({
  index,
  label,
  title,
  className,
  align = "left",
  tone = "light",
}: Props) {
  const muted = tone === "light" ? "text-cream/45" : "text-ink/45";

  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {(index || label) && (
        <div
          className={cn(
            "mb-6 flex items-center gap-4 sm:mb-8",
            align === "center" && "justify-center",
          )}
        >
          {index && <span className={cn("eyebrow", muted)}>{index}</span>}
          <span
            aria-hidden
            className={cn(
              "h-px w-10 sm:w-16",
              tone === "light" ? "bg-cream/20" : "bg-ink/20",
            )}
          />
          {label && <span className={cn("eyebrow", muted)}>{label}</span>}
        </div>
      )}
      <AnimatedText as="h2" split="lines" className="text-display-md">
        {title}
      </AnimatedText>
    </div>
  );
}
