"use client";

import { ArrowRight } from "lucide-react";
import { Container, Section, Button } from "~/components/ui";
import { ScrollReveal } from "~/components/animations";

interface CTASectionProps {
  title?: string;
  description?: string;
  buttonText?: string;
  href?: string;
}

export function CTASection({
  title = "Ready to Transform Your Career?",
  description = "Join thousands of professionals who have accelerated their careers with our cohort programs.",
  buttonText = "Get Started Today",
  href = "#cohorts",
}: CTASectionProps) {
  return (
    <Section variant="gradient" padding="lg">
      <Container size="md">
        <ScrollReveal>
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">{title}</h2>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              {description}
            </p>
            <a href={href}>
              <Button
                size="lg"
                className="bg-white text-background hover:bg-white/90"
                glow
              >
                {buttonText}
                <ArrowRight className="w-5 h-5" />
              </Button>
            </a>
          </div>
        </ScrollReveal>
      </Container>
    </Section>
  );
}
