import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  tone?: "default" | "accent";
  className?: string;
};

export function Badge({ children, tone = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-normal",
        tone === "default" && "border-line bg-surface-soft text-muted",
        tone === "accent" && "border-accent/50 bg-accent/10 text-accent",
        className,
      )}
    >
      {children}
    </span>
  );
}
