"use client";

import { Container, Section } from "~/components/ui";
import { AnimatedCounter } from "~/components/animations";
import { ScrollReveal } from "~/components/animations";

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  { value: 5000, suffix: "+", label: "Students Enrolled" },
  { value: 95, suffix: "%", label: "Completion Rate" },
  { value: 150, suffix: "+", label: "Companies Hiring" },
  { value: 4.9, suffix: "/5", label: "Average Rating" },
];

export function StatsSection() {
  return (
    <Section variant="muted" padding="md">
      <Container>
        <ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    duration={2.5}
                  />
                </div>
                <p className="text-muted text-sm md:text-base">{stat.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </Container>
    </Section>
  );
}
