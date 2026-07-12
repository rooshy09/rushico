import Link from "next/link";
import { cn } from "@/lib/utils";

type LinkButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "pill" | "line";
  className?: string;
};

export function LinkButton({
  href,
  children,
  variant = "primary",
  className,
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 touch-manipulation items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
        variant === "primary" &&
          "bg-accent text-bg shadow-[0_0_30px_rgba(255,106,26,0.18)] hover:bg-text active:bg-text",
        variant === "ghost" &&
          "border border-line bg-surface/70 text-text hover:border-accent hover:text-accent active:border-accent active:text-accent",
        variant === "pill" &&
          "border border-text/70 bg-bg/40 text-text backdrop-blur hover:border-accent hover:text-accent active:border-accent active:text-accent",
        variant === "line" &&
          "rounded-none border-b border-line px-0 text-text hover:border-accent hover:text-accent active:border-accent active:text-accent",
        className,
      )}
    >
      {children}
    </Link>
  );
}
