import { TestimonialCard } from "@/components/primitives/testimonial-card";
import { testimonials } from "@/data/testimonials";

const approvedTestimonials = testimonials.filter((testimonial) => testimonial.approved);

export function HomeTestimonials() {
  if (approvedTestimonials.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
      <div className="mb-10 grid gap-5 lg:grid-cols-[0.65fr_1.35fr]">
        <p className="text-xs font-semibold uppercase text-accent">Client words</p>
        <h2 className="max-w-4xl text-4xl font-semibold leading-[0.95] text-text sm:text-6xl lg:text-7xl">
          Real feedback only, shown when it is approved.
        </h2>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {approvedTestimonials.map((testimonial) => (
          <TestimonialCard
            key={`${testimonial.person}-${testimonial.company}`}
            testimonial={testimonial}
          />
        ))}
      </div>
    </section>
  );
}
