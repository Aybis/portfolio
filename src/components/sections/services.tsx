import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

import type { Services as ServicesType } from '@/data';

import { ScrollAnimation } from '../client/scroll-animation';
import { Container } from '../layout/container';
import { Section } from '../layout/section';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardTitle, CardDescription } from '../ui/card';

interface ServicesProps {
  items: ServicesType;
}

/**
 * Services section with service cards grid
 *
 * @component Server Component
 */
export function Services({ items }: ServicesProps) {
  return (
    <Section id="services" background="muted">
      <Container>
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <ScrollAnimation>
            <Badge showDot className="mb-4">
              Services
            </Badge>
            <h2 className="font-[family-name:var(--font-syne)] text-3xl font-bold md:text-4xl lg:text-5xl">
              What I Do
            </h2>
          </ScrollAnimation>
          <ScrollAnimation delay={100}>
            <Button asChild variant="outline">
              <Link href="#contact">
                Get In Touch
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </ScrollAnimation>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {items.map((service, index) => (
            <ScrollAnimation key={service.id} delay={index * 100}>
              <Card
                variant={service.featured ? 'featured' : 'interactive'}
                className="group relative h-full overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 h-1 w-0 transition-all duration-300 group-hover:w-full ${
                    service.featured ? 'bg-white' : 'bg-[var(--color-dark)]'
                  }`}
                />
                <CardTitle className={service.featured ? 'text-white' : 'text-[var(--color-dark)]'}>
                  {service.title}
                </CardTitle>
                <CardDescription
                  className={`mt-3 ${service.featured ? 'text-white/70' : 'text-[var(--color-gray-500)]'}`}
                >
                  {service.description}
                </CardDescription>
                <div className="mt-6 flex justify-end">
                  <ArrowUpRight
                    className={`h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ${
                      service.featured ? 'text-white' : 'text-[var(--color-dark)]'
                    }`}
                  />
                </div>
              </Card>
            </ScrollAnimation>
          ))}
        </div>
      </Container>
    </Section>
  );
}
