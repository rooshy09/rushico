import { cn } from "@/lib/utils";

type SectionProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
};

export function Section({
  eyebrow,
  title,
  description,
  children,
  className,
}: SectionProps) {
  return (
    <section className={cn("mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-24", className)}>
      {(eyebrow || title || description) && (
        <div className="mb-10 grid gap-5 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            {eyebrow ? (
              <p className="text-xs font-semibold uppercase text-accent">{eyebrow}</p>
            ) : null}
          </div>
          <div>
            {title ? (
              <h1 className="max-w-4xl text-4xl font-semibold leading-[0.95] text-text sm:text-6xl lg:text-7xl">
                {title}
              </h1>
            ) : null}
            {description ? (
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
                {description}
              </p>
            ) : null}
          </div>
        </div>
      )}
      {children}
    </section>
  );
}
