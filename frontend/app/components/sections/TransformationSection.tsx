"use client";

import { ArrowRight } from "lucide-react";
import { Container, Section, Badge } from "~/components/ui";
import { ScrollReveal, StaggerContainer, StaggerItem } from "~/components/animations";

export interface Transformation {
  before: string;
  after: string;
}

interface TransformationSectionProps {
  transformations: Transformation[];
  title?: string;
  subtitle?: string;
  duration?: string;
}

export function TransformationSection({
  transformations,
  title = "The Transformation",
  subtitle = "Where You'll Be After Completing This Cohort",
  duration,
}: TransformationSectionProps) {
  return (
    <Section variant="default" padding="lg">
      <Container>
        <ScrollReveal>
          <div className="text-center mb-12">
            <Badge variant="success" size="md" className="mb-4">
              {title}
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              {duration ? `Where You'll Be After ${duration}` : subtitle}
            </h2>
          </div>
        </ScrollReveal>

        <div className="max-w-4xl mx-auto">
          <StaggerContainer className="space-y-4">
            {transformations.map((item, index) => (
              <StaggerItem key={index}>
                <div className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all">
                  <div className="flex-1 text-right">
                    <span className="text-muted line-through">{item.before}</span>
                  </div>
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <ArrowRight className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <span className="text-foreground font-semibold">{item.after}</span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </Container>
    </Section>
  );
}
