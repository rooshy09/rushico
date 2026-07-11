import { FeaturedWork } from "@/components/sections/featured-work";
import { HomeTestimonials } from "@/components/sections/home-testimonials";
import { HomepageHero } from "@/components/sections/homepage-hero";
import { LogoRail } from "@/components/sections/logo-rail";
import { ProcessSection } from "@/components/sections/process-section";
import { ScrollNarrative } from "@/components/sections/scroll-narrative";
import { WhatWeBuild } from "@/components/sections/what-we-build";

export default function Home() {
  return (
    <>
      <HomepageHero />
      <LogoRail />
      <ScrollNarrative text="A website should do more than exist online. It should make people trust you faster, understand what you offer, and feel confident taking the next step." />
      <WhatWeBuild />
      <FeaturedWork />
      <ProcessSection />
      <HomeTestimonials />
    </>
  );
}
