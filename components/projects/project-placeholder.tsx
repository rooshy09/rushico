import type {
  ProjectPlaceholderVariant,
  ProjectDetail,
} from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectPlaceholderProps = {
  variant: ProjectPlaceholderVariant;
  preset?: ProjectDetail["theme"]["placeholderPreset"];
  className?: string;
  index?: number;
};

export function ProjectPlaceholder({
  variant,
  preset = "editorial",
  className,
  index = 0,
}: ProjectPlaceholderProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative h-full min-h-64 min-w-0 overflow-hidden bg-[var(--project-color)] text-[var(--project-foreground)]",
        className,
      )}
      data-placeholder-preset={preset}
    >
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(color-mix(in_srgb,var(--project-foreground)_20%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_srgb,var(--project-foreground)_20%,transparent)_1px,transparent_1px)] [background-size:clamp(2rem,5vw,5rem)_clamp(2rem,5vw,5rem)]" />

      {preset === "editorial" && variant === "hero" ? (
        <>
          <div className="absolute -right-[7%] -top-[24%] aspect-square w-[68%] rounded-full border border-[var(--project-foreground)]/30" />
          <div className="absolute right-[7%] top-[7%] aspect-square w-[42%] rounded-full bg-[var(--project-soft)] opacity-75 blur-[1px]" />
          <div className="absolute inset-x-[6%] bottom-[8%] top-[17%] grid grid-cols-[1.45fr_0.55fr] gap-3 sm:gap-5">
            <div className="relative overflow-hidden border border-[var(--project-foreground)]/30 bg-bg/90">
              <div className="absolute bottom-0 left-[12%] top-0 w-[24%] -skew-x-6 bg-[var(--project-soft)] opacity-70" />
              <div className="absolute bottom-[13%] left-[9%] right-[9%] h-px bg-text/45" />
              <div className="absolute bottom-[8%] left-[9%] h-px w-[30%] bg-text/25" />
            </div>
            <div className="grid gap-3 sm:gap-5">
              <div className="border border-[var(--project-foreground)]/25 bg-[var(--project-foreground)]/10" />
              <div className="relative overflow-hidden border border-[var(--project-foreground)]/25 bg-bg/85">
                <div className="absolute inset-[18%] rounded-full border border-[var(--project-soft)]" />
              </div>
            </div>
          </div>
        </>
      ) : null}

      {preset === "editorial" && variant === "catalogue" ? (
        <>
          <div className="absolute -left-[18%] top-[5%] h-[92%] w-[68%] rotate-6 rounded-[50%] border border-[var(--project-foreground)]/35 bg-bg/80" />
          <div className="absolute right-[8%] top-[12%] h-[70%] w-[34%] border border-[var(--project-foreground)]/25 bg-[var(--project-soft)]/70" />
          <div className="absolute bottom-[10%] right-[7%] h-px w-[48%] bg-[var(--project-foreground)]/45" />
        </>
      ) : null}

      {preset === "editorial" && variant === "detail" ? (
        <>
          <div className="absolute inset-[9%] border border-[var(--project-foreground)]/30 bg-bg/80" />
          <div className="absolute left-[17%] top-[20%] h-[62%] w-px rotate-12 bg-[var(--project-soft)]" />
          <div className="absolute left-[38%] top-[12%] h-[76%] w-px rotate-12 bg-[var(--project-foreground)]/35" />
          <div className="absolute left-[59%] top-[20%] h-[62%] w-px rotate-12 bg-[var(--project-soft)]" />
        </>
      ) : null}

      {preset === "editorial" && variant === "texture" ? (
        <>
          <div className="absolute inset-[14%] rounded-full border border-[var(--project-foreground)]/35" />
          <div className="absolute inset-[27%] rounded-full border border-[var(--project-soft)]" />
          <div className="absolute inset-[40%] rounded-full bg-bg/85" />
        </>
      ) : null}

      {preset === "editorial" && variant === "mobile" ? (
        <>
          <div
            className={cn(
              "absolute inset-[7%] border border-[var(--project-foreground)]/25 bg-bg/90",
              index % 2 === 1 && "bg-[var(--project-soft)]/65",
            )}
          />
          <div className="absolute inset-x-[17%] top-[19%] h-[36%] rounded-[48%] border border-[var(--project-foreground)]/35" />
          <div className="absolute bottom-[20%] left-[17%] h-px w-[56%] bg-[var(--project-foreground)]/40" />
          <div className="absolute bottom-[15%] left-[17%] h-px w-[34%] bg-[var(--project-foreground)]/25" />
        </>
      ) : null}

      {preset === "pathways" && variant === "hero" ? (
        <>
          <div className="absolute -left-[12%] top-[18%] h-[54%] w-[74%] rounded-[50%] border border-[var(--project-foreground)]/35" />
          <div className="absolute left-[28%] top-[44%] h-px w-[48%] rotate-[12deg] bg-[var(--project-foreground)]/50" />
          <div className="absolute bottom-[12%] right-[7%] top-[12%] w-[31%] border border-[var(--project-foreground)]/30 bg-bg/85" />
          <div className="absolute right-[16%] top-[22%] size-[clamp(2.5rem,6vw,5rem)] rounded-full border border-[var(--project-foreground)]/45 bg-[var(--project-soft)]" />
          <div className="absolute right-[12%] top-[48%] size-[clamp(1.5rem,3vw,2.75rem)] rounded-full bg-[var(--project-foreground)]" />
          <div className="absolute bottom-[20%] right-[21%] size-[clamp(2rem,4vw,3.5rem)] rounded-full border border-[var(--project-soft)] bg-bg" />
          <div className="absolute left-[9%] top-[38%] size-4 rounded-full bg-[var(--project-foreground)] sm:size-5" />
          <div className="absolute left-[43%] top-[55%] size-4 rounded-full border border-[var(--project-foreground)] bg-[var(--project-soft)] sm:size-5" />
          <div className="absolute bottom-[15%] left-[10%] h-px w-[35%] bg-[var(--project-foreground)]/40" />
        </>
      ) : null}

      {preset === "pathways" && variant === "catalogue" ? (
        <>
          <div className="absolute inset-x-[8%] top-[18%] h-px bg-[var(--project-foreground)]/40" />
          <div className="absolute inset-x-[8%] top-1/2 h-px bg-[var(--project-foreground)]/40" />
          <div className="absolute inset-x-[8%] bottom-[18%] h-px bg-[var(--project-foreground)]/40" />
          <div className="absolute bottom-[18%] left-[18%] top-[18%] w-px bg-[var(--project-foreground)]/30" />
          <div className="absolute bottom-[18%] left-1/2 top-[18%] w-px bg-[var(--project-foreground)]/30" />
          <div className="absolute bottom-[18%] right-[18%] top-[18%] w-px bg-[var(--project-foreground)]/30" />
          <div className="absolute left-[14%] top-[13%] size-8 rounded-full bg-bg ring-1 ring-[var(--project-foreground)]/45 sm:size-12" />
          <div className="absolute left-[46%] top-[45%] size-8 rounded-full bg-[var(--project-soft)] ring-1 ring-[var(--project-foreground)]/45 sm:size-12" />
          <div className="absolute bottom-[13%] right-[14%] size-8 rounded-full bg-[var(--project-foreground)] sm:size-12" />
          <div className="absolute right-[29%] top-[18%] h-[32%] w-[18%] rounded-tr-[80%] border-r border-t border-[var(--project-foreground)]/50" />
        </>
      ) : null}

      {preset === "pathways" && variant === "detail" ? (
        <>
          <div className="absolute bottom-[10%] left-[18%] top-[10%] w-[24%] rounded-full border border-[var(--project-foreground)]/35 bg-bg/80" />
          <div className="absolute bottom-[10%] right-[18%] top-[10%] w-[24%] rounded-full border border-[var(--project-foreground)]/35 bg-[var(--project-soft)]/70" />
          <div className="absolute left-[30%] right-[30%] top-[30%] h-px bg-[var(--project-foreground)]/55" />
          <div className="absolute left-[30%] right-[30%] top-[70%] h-px bg-[var(--project-foreground)]/55" />
          <div className="absolute left-[25%] top-[25%] size-5 rounded-full bg-[var(--project-foreground)]" />
          <div className="absolute right-[25%] top-[65%] size-5 rounded-full border border-[var(--project-foreground)] bg-bg" />
          <div className="absolute left-1/2 top-1/2 size-10 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[var(--project-foreground)]/50 bg-[var(--project-soft)]" />
        </>
      ) : null}

      {preset === "pathways" && variant === "texture" ? (
        <>
          <div className="absolute left-1/2 top-1/2 size-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--project-foreground)]/35" />
          <div className="absolute left-1/2 top-1/2 size-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--project-foreground)]/45 bg-[var(--project-soft)]/70" />
          <div className="absolute left-1/2 top-[7%] h-[86%] w-px bg-[var(--project-foreground)]/35" />
          <div className="absolute left-[7%] top-1/2 h-px w-[86%] bg-[var(--project-foreground)]/35" />
          <div className="absolute left-1/2 top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--project-foreground)]" />
          <div className="absolute left-[17%] top-[46%] size-4 rounded-full bg-bg ring-1 ring-[var(--project-foreground)]" />
          <div className="absolute right-[17%] top-[46%] size-4 rounded-full bg-bg ring-1 ring-[var(--project-foreground)]" />
        </>
      ) : null}

      {preset === "pathways" && variant === "mobile" ? (
        <>
          <div
            className={cn(
              "absolute inset-[7%] border border-[var(--project-foreground)]/25 bg-bg/90",
              index % 2 === 1 && "bg-[var(--project-soft)]/65",
            )}
          />
          <div className="absolute bottom-[18%] left-1/2 top-[16%] w-px -translate-x-1/2 bg-[var(--project-foreground)]/45" />
          <div className="absolute left-1/2 top-[18%] size-7 -translate-x-1/2 rounded-full bg-[var(--project-foreground)]" />
          <div className="absolute left-1/2 top-[45%] size-7 -translate-x-1/2 rounded-full border border-[var(--project-foreground)] bg-[var(--project-soft)]" />
          <div className="absolute bottom-[18%] left-1/2 size-7 -translate-x-1/2 rounded-full border border-[var(--project-foreground)] bg-bg" />
          <div className="absolute left-[28%] top-[31%] h-px w-[22%] bg-[var(--project-foreground)]/35" />
          <div className="absolute left-1/2 top-[58%] h-px w-[22%] bg-[var(--project-foreground)]/35" />
        </>
      ) : null}

      {preset === "inventory" && variant === "hero" ? (
        <>
          <div className="absolute inset-x-[6%] bottom-[9%] top-[12%] grid grid-cols-4 grid-rows-3 gap-2 sm:grid-cols-6 sm:gap-4">
            {Array.from({ length: 18 }).map((_, cellIndex) => (
              <div
                key={cellIndex}
                className={cn(
                  "relative border border-[var(--project-foreground)]/25 bg-bg/70",
                  cellIndex > 11 && "hidden sm:block",
                  cellIndex === 2 && "col-span-2 bg-[var(--project-soft)]/45",
                  cellIndex === 9 && "row-span-2 bg-[var(--project-foreground)]/10",
                )}
              >
                <span className="absolute left-2 top-2 size-1.5 rounded-full bg-[var(--project-foreground)]/55" />
                <span className="absolute bottom-2 left-2 right-2 h-px bg-[var(--project-foreground)]/25" />
              </div>
            ))}
          </div>
          <div className="absolute bottom-[5%] left-[12%] top-[7%] w-px bg-[var(--project-foreground)]/35" />
          <div className="absolute bottom-[5%] right-[12%] top-[7%] w-px bg-[var(--project-foreground)]/35" />
        </>
      ) : null}

      {preset === "inventory" && variant === "catalogue" ? (
        <>
          <div className="absolute inset-[8%] grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-5">
            {Array.from({ length: 12 }).map((_, cellIndex) => (
              <div
                key={cellIndex}
                className={cn(
                  "relative border border-[var(--project-foreground)]/25 bg-bg/75",
                  cellIndex > 8 && "hidden sm:block",
                  cellIndex % 5 === 0 && "bg-[var(--project-soft)]/45",
                )}
              >
                <span className="absolute inset-x-[18%] top-[15%] h-[52%] border border-[var(--project-foreground)]/20" />
                <span className="absolute bottom-[14%] left-[18%] h-px w-[44%] bg-[var(--project-foreground)]/35" />
              </div>
            ))}
          </div>
        </>
      ) : null}

      {preset === "inventory" && variant === "detail" ? (
        <>
          <div className="absolute bottom-[9%] left-[8%] top-[9%] w-[43%] border border-[var(--project-foreground)]/30 bg-bg/75">
            <div className="absolute inset-[12%] grid grid-cols-2 gap-3">
              {Array.from({ length: 6 }).map((_, cellIndex) => (
                <span
                  key={cellIndex}
                  className="border border-[var(--project-foreground)]/25 bg-[var(--project-foreground)]/10"
                />
              ))}
            </div>
          </div>
          <div className="absolute bottom-[9%] right-[8%] top-[9%] w-[33%] border border-[var(--project-foreground)]/30 bg-[var(--project-soft)]/40">
            <div className="absolute left-[15%] right-[15%] top-[18%] h-px bg-[var(--project-foreground)]/45" />
            <div className="absolute left-[15%] right-[28%] top-[32%] h-px bg-[var(--project-foreground)]/25" />
            <div className="absolute inset-x-[15%] bottom-[14%] grid h-[38%] grid-cols-2 gap-2">
              <span className="border border-[var(--project-foreground)]/25 bg-bg/60" />
              <span className="border border-[var(--project-foreground)]/25 bg-bg/60" />
            </div>
          </div>
          <div className="absolute left-[51%] top-1/2 h-px w-[8%] bg-[var(--project-foreground)]/55" />
        </>
      ) : null}

      {preset === "inventory" && variant === "texture" ? (
        <>
          <div className="absolute left-1/2 top-1/2 h-[72%] w-[48%] -translate-x-1/2 -translate-y-1/2 rotate-[-5deg] border border-[var(--project-foreground)]/25 bg-bg/55" />
          <div className="absolute left-1/2 top-1/2 h-[72%] w-[48%] -translate-x-[46%] -translate-y-[46%] rotate-2 border border-[var(--project-foreground)]/35 bg-[var(--project-soft)]/35" />
          <div className="absolute left-1/2 top-1/2 h-[72%] w-[48%] -translate-x-[42%] -translate-y-[42%] border border-[var(--project-foreground)]/45 bg-bg/75">
            <div className="absolute inset-[12%] border border-[var(--project-foreground)]/20" />
            <div className="absolute inset-x-[18%] bottom-[17%] h-px bg-[var(--project-foreground)]/35" />
          </div>
        </>
      ) : null}

      {preset === "inventory" && variant === "mobile" ? (
        <>
          <div
            className={cn(
              "absolute inset-[7%] border border-[var(--project-foreground)]/25 bg-bg/85",
              index % 2 === 1 && "bg-[var(--project-soft)]/40",
            )}
          >
            <div className="absolute inset-x-[12%] top-[10%] grid h-[46%] grid-cols-2 gap-2">
              {Array.from({ length: 4 }).map((_, cellIndex) => (
                <span
                  key={cellIndex}
                  className="relative border border-[var(--project-foreground)]/25 bg-[var(--project-foreground)]/10"
                >
                  <span className="absolute left-1.5 top-1.5 size-1 rounded-full bg-[var(--project-foreground)]/55" />
                </span>
              ))}
            </div>
            <div className="absolute inset-x-[12%] bottom-[22%] h-px bg-[var(--project-foreground)]/35" />
            <div className="absolute bottom-[11%] left-[12%] h-[5%] w-[46%] bg-[var(--project-foreground)]/20" />
          </div>
        </>
      ) : null}
    </div>
  );
}
