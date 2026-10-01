"use client";

import { useRef } from "react";
import { useInView, motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

interface EditorialHeroProps {
  stats?: {
    totalEnrolled?: number;
    completionRate?: number;
    companiesHiring?: number;
    averageRating?: number;
  } | null;
}

export function EditorialHero({ stats }: EditorialHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="relative bg-background overflow-hidden"
      id="hero"
      aria-label="Hero section"
    >
      {/* Subtle red glow top-left */}
      <div
        className="absolute top-0 left-0 w-[640px] h-[480px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 0% 0%, rgba(239,68,68,0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">

          {/* ── LEFT: Copy ── */}
          <div className="flex flex-col">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <span className="editorial-eyebrow mb-6 block">
                Learn by Building, Together
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              className="font-serif text-5xl sm:text-6xl xl:text-7xl font-bold leading-[1.06] tracking-tight mb-6"
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            >
              <span className="text-foreground">Elevate Your Skills,</span>
              <br />
              <span className="text-primary italic">Elevate Your</span>
              <br />
              <span className="text-primary italic">Career</span>
            </motion.h1>

            {/* Sub-copy */}
            <motion.div
              className="mb-8 space-y-2 max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.18, ease: "easeOut" }}
            >
              <p className="text-foreground font-semibold text-base sm:text-lg leading-snug">
                Learn from FAANG mentors in live cohorts &amp; self-paced courses.
              </p>
              <p className="text-muted text-sm sm:text-base leading-relaxed">
                Get a{" "}
                <span className="text-primary font-medium">clearer route</span> from curious
                learner to confident builder—with real projects and people in your
                corner.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-3 mb-7"
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.26, ease: "easeOut" }}
            >
              <a
                href="#programs"
                className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-white font-semibold text-sm sm:text-base px-5 py-3 rounded-lg transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                Explore the cohorts <span aria-hidden="true">&#8594;</span>
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-1.5 text-foreground hover:text-primary text-sm sm:text-base font-semibold px-2 py-3 border-b border-border hover:border-primary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
              >
                See how it works <span aria-hidden="true">&#8600;</span>
              </a>
            </motion.div>

            {/* Enrollment status */}
            <motion.div
              className="flex items-center gap-2 text-xs text-muted"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.36 }}
            >
              <CheckCircle2 size={13} className="text-muted-foreground flex-shrink-0" />
              <span>
                Cohort enrollment is currently closed.{" "}
                <a href="#cta" className="text-primary font-medium hover:underline">
                  Next cohort updates are available.
                </a>
              </span>
            </motion.div>
          </div>

          {/* ── RIGHT: Hero Visual ── */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 32 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            {/* "Make your next move" pill */}
            <div
              className="absolute -top-4 -right-2 z-20 w-16 h-16 rounded-full bg-primary flex items-center justify-center text-center text-white text-[10px] font-semibold leading-tight shadow-lg shadow-primary/30"
              aria-hidden="true"
            >
              Make<br />your<br />next<br />move.
            </div>

            {/* Card */}
            <div className="relative rounded-2xl overflow-hidden border border-border shadow-2xl bg-card text-card-foreground">
              {/* Card header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-1">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-muted/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-muted/40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-muted/40" />
                </div>
                <p className="text-[10px] uppercase tracking-widest text-muted">
                  Your Learning Map &middot; 01&ndash;03
                </p>
                <div className="w-12" aria-hidden="true" />
              </div>

              {/* Grid background body */}
              <div className="grid-bg p-6 min-h-[280px] sm:min-h-[300px]">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold italic text-foreground mb-1">
                  Progress, in practice.
                </h2>
                <p className="text-[10px] uppercase tracking-widest text-muted mb-8">
                  A path from learning to making
                </p>

                {/* Journey timeline */}
                <div className="relative mb-8">
                  {/* Track line */}
                  <div className="absolute top-[10px] left-[10px] right-[10px] h-px bg-border" aria-hidden="true" />
                  <div className="flex justify-between relative">
                    {[
                      { label: "Learn", active: true },
                      { label: "Build", active: true },
                      { label: "Share", active: false },
                    ].map((step) => (
                      <div key={step.label} className="flex flex-col items-center gap-2">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center z-10 relative ${
                            step.active
                              ? "bg-primary border-primary timeline-dot-active"
                              : "bg-surface-1 border-border"
                          }`}
                          aria-label={step.label}
                        >
                          {!step.active && (
                            <div className="w-2 h-2 rounded-full bg-muted" />
                          )}
                        </div>
                        <span className="text-[10px] text-muted">{step.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Current task card */}
                <div className="bg-surface-2 border border-border rounded-xl p-4 space-y-2 shadow-sm">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] uppercase tracking-widest text-muted">This Week</p>
                    <p className="text-[10px] uppercase tracking-widest text-muted">Sprint 03</p>
                  </div>
                  <h3 className="text-foreground font-semibold text-base">Build something real</h3>
                  {/* Progress bar */}
                  <div className="relative h-1.5 bg-border rounded-full overflow-hidden">
                    <div
                      className="absolute top-0 left-0 h-full bg-primary rounded-full hero-progress-bar"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-muted">Project momentum</span>
                    <span className="text-[10px] text-primary font-medium">Moving</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}



