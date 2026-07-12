const processSteps = [
  {
    title: "Understand",
    description:
      "Get clear on the offer, audience, proof, constraints, and what the build needs to make easier.",
  },
  {
    title: "Shape",
    description:
      "Turn the messy version into a focused structure: pages, flows, sections, content, and priorities.",
  },
  {
    title: "Build",
    description:
      "Design and develop the experience with enough polish to feel premium and enough restraint to stay maintainable.",
  },
  {
    title: "Refine",
    description:
      "Review the details, tighten the copy, check the paths, and prepare the site or system for real use.",
  },
];

export function ProcessSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
      <div className="mb-10 grid gap-5 lg:grid-cols-[0.65fr_1.35fr]">
        <p className="text-xs font-semibold uppercase text-accent">Process</p>
        <div>
          <h2 className="max-w-4xl text-4xl font-semibold leading-[0.95] text-text sm:text-6xl lg:text-7xl">
            A clean path from rough idea to usable digital build.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            The process is simple on purpose. Better decisions, clearer
            structure, tighter execution, and fewer loose ends.
          </p>
        </div>
      </div>

      <div className="border-t border-line">
        {processSteps.map((step, index) => (
          <article
            key={step.title}
            className="grid gap-5 border-b border-line py-7 transition duration-200 hover:border-accent/60 active:border-accent/60 lg:grid-cols-[0.28fr_0.72fr] lg:items-start"
          >
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold uppercase text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-3xl font-semibold leading-none text-text sm:text-4xl">
                {step.title}
              </h3>
            </div>
            <p className="max-w-3xl text-base leading-7 text-muted sm:text-lg">
              {step.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
