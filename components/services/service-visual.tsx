import type { ServiceVisualPreset } from "@/data/services";
import { cn } from "@/lib/utils";

type ServiceVisualProps = {
  preset: ServiceVisualPreset;
  light?: boolean;
};

const baseLine = "absolute border border-current/20 bg-current/[0.035]";

export function ServiceVisual({ preset, light = false }: ServiceVisualProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        `service-visual service-visual--${preset} relative aspect-[4/3] min-h-72 w-full overflow-hidden border`,
        light
          ? "border-bg/20 bg-bg/[0.035] text-bg"
          : "border-line bg-surface text-text",
      )}
    >
      <div className="absolute inset-x-5 top-5 flex items-center justify-between text-[0.65rem] uppercase tracking-[0.18em] opacity-45">
        <span>RushiCo</span>
        <span>Structure / Direction</span>
      </div>

      {preset === "editorial" ? (
        <>
          <div className={cn(baseLine, "service-visual__frame inset-x-[10%] bottom-[12%] top-[23%]")} />
          <div className={cn(baseLine, "service-visual__field service-visual__field--primary left-[16%] right-[42%] top-[33%] h-[13%] bg-current/[0.1]")} />
          <div className={cn(baseLine, "service-visual__guide left-[16%] right-[25%] top-[51%] h-px")} />
          <div className={cn(baseLine, "service-visual__field service-visual__field--supporting bottom-[20%] left-[16%] h-[16%] w-[22%]")} />
          <div className="service-visual__marker absolute bottom-[20%] right-[15%] size-3 rounded-full bg-accent" />
        </>
      ) : null}

      {preset === "catalogue" ? (
        <>
          <div className={cn(baseLine, "service-visual__catalogue-field service-visual__catalogue-field--left bottom-[16%] left-[9%] top-[24%] w-[25%]")} />
          <div className={cn(baseLine, "service-visual__catalogue-field service-visual__catalogue-field--primary bottom-[16%] left-[37.5%] top-[24%] w-[25%] bg-current/[0.09]")} />
          <div className={cn(baseLine, "service-visual__catalogue-field service-visual__catalogue-field--right bottom-[16%] right-[9%] top-[24%] w-[25%]")} />
          <div className="service-visual__catalogue-marker absolute bottom-[10%] left-[37.5%] h-0.5 w-[25%] bg-accent" />
        </>
      ) : null}

      {preset === "pathways" ? (
        <>
          <div className={cn(baseLine, "service-visual__node service-visual__node--left left-[10%] top-[28%] h-[18%] w-[24%]")} />
          <div className={cn(baseLine, "service-visual__node service-visual__node--right right-[10%] top-[28%] h-[18%] w-[24%]")} />
          <div className={cn(baseLine, "service-visual__node service-visual__node--bottom bottom-[16%] left-[38%] h-[18%] w-[24%] bg-current/[0.09]")} />
          <div className="service-visual__path service-visual__path--horizontal absolute left-[34%] top-[37%] h-px w-[32%] bg-current/30" />
          <div className="service-visual__path service-visual__path--vertical absolute bottom-[34%] left-1/2 h-[19%] w-px bg-current/30" />
          <div className="service-visual__path-marker absolute bottom-[32%] left-[calc(50%-0.3rem)] size-2.5 rounded-full bg-accent" />
        </>
      ) : null}

      {preset === "modules" ? (
        <>
          <div className={cn(baseLine, "service-visual__module service-visual__module--one left-[10%] top-[26%] h-[20%] w-[22%]")} />
          <div className={cn(baseLine, "service-visual__module service-visual__module--two left-[39%] top-[26%] h-[20%] w-[22%] bg-current/[0.09]")} />
          <div className={cn(baseLine, "service-visual__module service-visual__module--three right-[10%] top-[26%] h-[20%] w-[22%]")} />
          <div className={cn(baseLine, "service-visual__module service-visual__module--four bottom-[15%] left-[24%] h-[20%] w-[22%]")} />
          <div className={cn(baseLine, "service-visual__module service-visual__module--five bottom-[15%] right-[24%] h-[20%] w-[22%]")} />
          <div className="service-visual__module-path service-visual__module-path--left absolute left-[32%] top-[36%] h-px w-[7%] bg-current/30" />
          <div className="service-visual__module-path service-visual__module-path--right absolute right-[32%] top-[36%] h-px w-[7%] bg-current/30" />
          <div className="service-visual__module-accent absolute left-1/2 top-[44%] h-[21%] w-px bg-accent" />
        </>
      ) : null}
    </div>
  );
}
