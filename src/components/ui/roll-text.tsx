import { cn } from "@/lib/utils";

/**
 * Per-character roll-up hover effect (ported from v1 .char-wrap).
 * Each char has a clone below; on parent hover both slide up with a stagger,
 * producing a cascading wave. Wrap in a group/hoverable parent.
 */
export function RollText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex shrink-0 whitespace-nowrap", className)} aria-label={text}>
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="char-wrap"
          data-char={char}
          style={{ ["--delay" as string]: `${i * 0.02}s` }}
          aria-hidden="true"
        >
          <span className="char-inner">{char}</span>
        </span>
      ))}
    </span>
  );
}
