import Image from 'next/image';

import type { Testimonials } from '@/data';

import { ScrollAnimation } from '../client/scroll-animation';
import { Container } from '../layout/container';
import { Section } from '../layout/section';

interface TestimonialProps {
  items: Testimonials;
}

/**
 * Testimonial section with quote
 *
 * @component Server Component
 */
export function Testimonial({ items }: TestimonialProps) {
  const testimonial = items[0];

  if (!testimonial) return null;

  return (
    <Section>
      <Container>
        <ScrollAnimation>
          <div className="mx-auto max-w-4xl text-center">
            <blockquote className="font-[family-name:var(--font-syne)] text-2xl leading-relaxed font-medium md:text-3xl lg:text-4xl">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>

            <div className="mt-10 flex items-center justify-center gap-4">
              <div className="relative h-14 w-14 overflow-hidden rounded-full">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.author}
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
              <div className="text-left">
                <div className="font-[family-name:var(--font-syne)] font-semibold">
                  {testimonial.author}
                </div>
                <div className="text-sm text-[var(--color-gray-500)]">{testimonial.role}</div>
              </div>
            </div>
          </div>
        </ScrollAnimation>
      </Container>
    </Section>
  );
}
