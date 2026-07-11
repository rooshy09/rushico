import { LinkButton } from "@/components/primitives/link-button";
import { StartProjectButton } from "@/components/primitives/start-project-button";

const heroSignals = ["Websites", "Commerce", "Systems", "Workflows"];

export function HomepageHero() {
  return (
    <section className="mx-auto grid min-h-[calc(100vh-8rem)] w-full max-w-7xl gap-10 px-5 pb-12 pt-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:pb-16 lg:pt-16">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase text-accent">
          Independent digital studio
        </p>
        <h1 className="mt-6 max-w-5xl text-5xl font-semibold leading-[0.9] text-text sm:text-7xl lg:text-8xl">
          Digital builds for brands that need to look sharper and move faster.
        </h1>
        <p className="mt-7 max-w-2xl text-base leading-7 text-muted sm:text-lg">
          RushiCo builds premium websites, e-commerce experiences, and focused
          digital systems for businesses that need a sharper public presence and
          cleaner ways to operate.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <StartProjectButton variant="primary">Start a Project</StartProjectButton>
          <LinkButton href="/work" variant="ghost">
            View Work
          </LinkButton>
        </div>
      </div>

      <div className="relative min-h-[26rem] min-w-0 overflow-hidden border border-line bg-surface p-4 shadow-[0_40px_80px_rgba(0,0,0,0.28)] lg:min-h-[36rem]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_18%,rgba(255,106,26,0.24),transparent_18rem),linear-gradient(135deg,rgba(241,232,210,0.08),transparent_42%)]" />
        <div className="relative grid h-full grid-rows-[1fr_auto] gap-4">
          <div className="grid gap-3 sm:grid-cols-5">
            <div className="flex min-w-0 flex-col justify-between bg-bg/70 p-5 sm:col-span-3">
              <div className="flex items-center justify-between border-b border-line pb-4 text-xs uppercase text-muted">
                <span>RushiCo</span>
                <span>01 / Build</span>
              </div>
              <div>
                <p className="max-w-xs text-4xl font-semibold leading-none text-text sm:text-5xl">
                  Shape the offer. Build the experience.
                </p>
                <p className="mt-5 text-sm leading-6 text-muted">
                  Brand sites, storefronts, and focused systems with clear
                  structure, strong presentation, and practical paths forward.
                </p>
              </div>
            </div>
            <div className="grid min-w-0 gap-3 sm:col-span-2">
              <div className="min-w-0 border border-line bg-surface-soft p-4">
                <p className="text-xs uppercase text-muted">Signal</p>
                <p className="mt-8 text-5xl font-semibold leading-none text-accent">
                  RC
                </p>
              </div>
              <div className="min-w-0 border border-line bg-accent p-4 text-bg">
                <p className="text-xs font-semibold uppercase">Next step</p>
                <p className="mt-10 text-2xl font-semibold leading-none">Inquiry</p>
              </div>
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-4">
            {heroSignals.map((signal) => (
              <div
                key={signal}
                className="border border-line bg-bg/60 px-4 py-3 text-sm font-semibold text-text transition hover:border-accent hover:text-accent active:border-accent active:text-accent"
              >
                {signal}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
