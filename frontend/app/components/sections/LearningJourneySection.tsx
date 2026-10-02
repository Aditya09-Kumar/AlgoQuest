"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { ScrollReveal } from "~/components/animations";
import { Compass, Users, Code2 } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: Compass,
    title: "Find your path",
    description:
      "Choose the program that matches what you want to build next.",
  },
  {
    number: "02",
    icon: Users,
    title: "Learn with people",
    description:
      "Move through a clear curriculum with mentor guidance and peer momentum.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Make it real",
    description: "Put your learning to work in hands-on software projects.",
  },
];

export function LearningJourneySection() {
  const lineRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(lineRef, { once: true, margin: "-60px" });

  return (
    <section
      id="learning-model"
      className="bg-background py-20 sm:py-28 border-t border-border"
      aria-label="Learning journey"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 items-end">
            <div>
              <span className="editorial-eyebrow mb-4 block">
                A Learning Journey with Momentum
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground leading-tight">
                From first question
                <br />
                to finished project.
              </h2>
            </div>
            <div className="md:pl-8">
              <p className="text-muted text-sm sm:text-base leading-relaxed max-w-md">
                Structure gives you a way forward.{" "}
                <span className="text-foreground font-semibold">Community and mentorship</span>{" "}
                help you keep moving.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div
            ref={lineRef}
            className="absolute top-[10px] left-[10px] right-[10px] h-px bg-border hidden md:block"
            aria-hidden="true"
          >
            <div
              className="absolute top-0 left-0 h-full bg-primary transition-all duration-1000 ease-out"
              style={{ width: isInView ? "66%" : "0%" }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 relative">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <ScrollReveal key={step.number} delay={i * 0.12}>
                  <div className="relative">
                    {/* Step indicator dot (sits directly on the line) */}
                    <div className="mb-4">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex-shrink-0 z-10 relative flex items-center justify-center ${
                          i < 2
                            ? "bg-primary border-primary"
                            : "bg-surface-2 border-border"
                        }`}
                        aria-hidden="true"
                      >
                        {i < 2 && (
                          <div className="w-2 h-2 rounded-full bg-white/80" />
                        )}
                      </div>
                    </div>

                    {/* Step number (positioned below the line) */}
                    <span className="text-primary font-bold text-sm font-mono block mb-3">
                      {step.number}
                    </span>

                    {/* Icon */}
                    <div className="mb-3">
                      <Icon size={18} className="text-muted" />
                    </div>

                    <h3 className="text-foreground font-bold text-lg mb-2">{step.title}</h3>
                    <p className="text-muted text-sm leading-relaxed max-w-xs">
                      {step.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
