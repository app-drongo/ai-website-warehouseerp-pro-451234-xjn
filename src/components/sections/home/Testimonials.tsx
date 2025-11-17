'use client';

import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_TESTIMONIALS = {
  badge: 'Customer Success',
  title: 'Trusted by warehouse managers worldwide',
  description:
    'See how our ERP solution has transformed warehouse operations for small businesses across the globe.',
  testimonials: [
    {
      name: 'Marcus Thompson',
      role: 'Warehouse Manager',
      company: 'LogiFlow Solutions',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'Our inventory accuracy improved by 95% within the first month. The real-time tracking and automated alerts have eliminated stockouts completely.',
    },
    {
      name: 'Sarah Martinez',
      role: 'Operations Director',
      company: 'QuickShip Logistics',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'This ERP system cut our order processing time in half. The barcode scanning and automated workflows are game-changers for our small team.',
    },
    {
      name: 'David Chen',
      role: 'Supply Chain Manager',
      company: 'Metro Distribution',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'Finally, a warehouse management system built for small businesses. Easy to implement, affordable, and incredibly powerful. ROI in just 3 months.',
    },
    {
      name: 'Jennifer Rodriguez',
      role: 'Inventory Coordinator',
      company: 'StoreSmart Fulfillment',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'The reporting dashboard gives us insights we never had before. We can now predict demand patterns and optimize our storage layout efficiently.',
    },
    {
      name: 'Robert Kim',
      role: 'Warehouse Owner',
      company: 'FlexiStore Co',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'Setup was surprisingly simple for a system this comprehensive. The mobile app lets me monitor operations from anywhere. Highly recommend!',
    },
    {
      name: 'Amanda Foster',
      role: 'Fulfillment Manager',
      company: 'RapidPack Services',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'Our picking accuracy went from 92% to 99.8%. The guided picking routes and quality control features have transformed our daily operations.',
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-background py-20 sm:py-24 lg:py-32"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
            <Star className="size-4 fill-primary" />
            <span data-editable="badge">{config.badge}</span>
          </div>

          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            data-editable="title"
          >
            {config.title}
          </h2>

          <p className="mt-4 text-lg text-muted-foreground" data-editable="description">
            {config.description}
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {config.testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-md"
            >
              <Quote className="absolute right-6 top-6 size-8 text-primary/10" />

              <div className="relative">
                <div className="mb-4 flex items-center gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-primary text-primary" />
                  ))}
                </div>

                <blockquote
                  className="text-base leading-relaxed text-foreground"
                  data-editable={`testimonials[${idx}].quote`}
                >
                  &quot;{testimonial.quote}&quot;
                </blockquote>

                <div className="mt-6 flex items-center gap-3">
                  <div className="relative size-12 overflow-hidden rounded-full border-2 border-primary/10">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                      data-editable-src={`testimonials[${idx}].avatar`}
                    />
                  </div>
                  <div>
                    <p
                      className="font-semibold text-foreground"
                      data-editable={`testimonials[${idx}].name`}
                    >
                      {testimonial.name}
                    </p>
                    <p
                      className="text-sm text-muted-foreground"
                      data-editable={`testimonials[${idx}].role`}
                    >
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
