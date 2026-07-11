import type { Testimonial } from "@/data/testimonials";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  if (!testimonial.approved) {
    return null;
  }

  return (
    <figure className="border border-line bg-surface p-6">
      <blockquote className="text-xl leading-snug text-text">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-8 text-sm text-muted">
        <span className="block font-semibold text-text">{testimonial.person}</span>
        {testimonial.role}, {testimonial.company}
      </figcaption>
    </figure>
  );
}
