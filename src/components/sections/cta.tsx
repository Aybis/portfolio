import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { ScrollAnimation } from '../client/scroll-animation';
import { Container } from '../layout/container';
import { Section } from '../layout/section';
import { Button } from '../ui/button';

/**
 * Call to action section
 *
 * @component Server Component
 */
export function CTA() {
  return (
    <Section id="contact" background="dark">
      <Container>
        <ScrollAnimation>
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-syne)] text-3xl font-bold md:text-4xl lg:text-5xl">
              Let&apos;s Connect There
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-white/70">
              Ready to transform your data infrastructure? Let&apos;s discuss how I can help your
              organization achieve its data goals.
            </p>
            <div className="mt-8">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-[var(--color-dark)]"
              >
                <Link href="mailto:hello@ama.com">
                  Hire Me Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </ScrollAnimation>
      </Container>
    </Section>
  );
}
