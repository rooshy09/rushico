import type { Metadata } from "next";
import { WorkIndex } from "@/components/sections/work-index";

export const metadata: Metadata = {
  title: "Selected Work | RushiCo",
  description:
    "Selected RushiCo work across storefronts, service workflows, and custom digital systems.",
};

export default function WorkPage() {
  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-24">
        <div className="grid gap-7 lg:grid-cols-[0.55fr_1.45fr]">
          <p className="text-xs font-semibold uppercase text-accent">
            Selected work
          </p>
          <div>
            <h1 className="max-w-6xl text-5xl font-semibold leading-[0.9] text-text sm:text-7xl lg:text-8xl">
              Work across commerce, platforms, and digital systems.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              A focused set of digital builds spanning storefronts, service
              workflows, and custom operating systems.
            </p>
          </div>
        </div>
      </section>
      <WorkIndex />
    </>
  );
}
