"use client";

import { ScrollReveal } from "~/components/animations";
import { Code2, Cpu, Monitor } from "lucide-react";

const PROGRAMS = [
  {
    icon: Code2,
    duration: "4 weeks",
    title: "Dev Season",
    description:
      "Build production-ready applications and sharpen your software engineering skills.",
    tags: ["Live cohort", "Mentor-guided"],
    tagIcons: [Monitor, Monitor],
    enrollmentStatus: "Enrollment closed",
    href: "#cta",
  },
  {
    icon: Cpu,
    duration: "8 weeks",
    title: "AI Development Cohort",
    description:
      "Build intelligent applications using modern AI technologies.",
    tags: ["Live cohort", "Build with AI"],
    tagIcons: [Monitor, Cpu],
    enrollmentStatus: "Enrollment closed",
    href: "#cta",
  },
];

export function ChoosePathSection() {
  return (
    <section
      id="programs"
      className="bg-background py-20 sm:py-28"
      aria-label="Choose your path"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14 items-end">
            <div>
              <span className="editorial-eyebrow mb-4 block">
                Choose Your Next Chapter
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground leading-tight">
                Two focused paths.
                <br />
                One stronger you.
              </h2>
            </div>
            <div className="md:pl-8">
              <p className="text-muted text-sm sm:text-base leading-relaxed max-w-md">
                Start with the work you want to do. Each cohort is built around a{" "}
                <span className="text-foreground font-semibold">clear timeline</span>, mentor guidance, and making—not
                just watching.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Program Cards */}
          {PROGRAMS.map((program, i) => {
            const Icon = program.icon;
            return (
              <ScrollReveal key={program.title} delay={i * 0.08}>
                <article className="group relative h-full bg-card border border-border rounded-2xl p-6 flex flex-col transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:-translate-y-0.5">
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-9 h-9 rounded-lg border border-border bg-surface-2 flex items-center justify-center">
                      <Icon size={17} className="text-muted" />
                    </div>
                    <span className="text-[11px] text-muted bg-surface-2 border border-border px-2.5 py-1 rounded-full">
                      {program.duration}
                    </span>
                  </div>

                  <h3 className="text-card-foreground font-bold text-xl mb-2">{program.title}</h3>
                  <p className="text-muted text-sm leading-relaxed mb-5 flex-1">
                    {program.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {program.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 text-[11px] text-muted border border-border bg-surface-2 px-2.5 py-1 rounded-full"
                      >
                        <Monitor size={10} className="opacity-60" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                    <span className="text-xs text-primary font-medium flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {program.enrollmentStatus}
                    </span>
                    <a
                      href={program.href}
                      className="text-xs text-muted hover:text-foreground transition-colors font-semibold flex items-center gap-1"
                    >
                      Program updates <span aria-hidden="true">&#8594;</span>
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}

          {/* Red CTA Card */}
          <ScrollReveal delay={0.16}>
            <article className="relative h-full bg-primary rounded-2xl p-6 flex flex-col overflow-hidden min-h-[260px] shadow-lg shadow-primary/10">
              {/* Subtle decorative circle */}
              <div
                className="absolute bottom-0 right-0 w-32 h-32 rounded-full opacity-15"
                style={{ background: "rgba(255,255,255,0.2)", transform: "translate(30%, 30%)" }}
                aria-hidden="true"
              />

              <span className="text-[10px] uppercase tracking-[0.15em] text-white/80 font-semibold mb-5 block">
                Stay in the Loop
              </span>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight mb-3">
                Not open today.
                <br />
                Not out of reach.
              </h3>

              <p className="text-white/90 text-sm leading-relaxed mb-6 flex-1">
                Enrollment is currently closed. Be first to hear when the next
                cohort is announced.
              </p>

              <a
                href="#cta"
                className="inline-flex items-center justify-between gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold px-4 py-3 rounded-xl transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white w-full mt-auto"
              >
                Get next cohort updates
                <span aria-hidden="true">&#8594;</span>
              </a>
            </article>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
