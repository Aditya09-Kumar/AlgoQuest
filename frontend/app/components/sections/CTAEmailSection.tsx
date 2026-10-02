"use client";

import { useState } from "react";
import { ScrollReveal } from "~/components/animations";
import { ArrowRight } from "lucide-react";

export function CTAEmailSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section
      id="cta"
      className="bg-background py-20 sm:py-28 border-t border-border"
      aria-label="Cohort update sign-up"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">

          {/* Left */}
          <ScrollReveal direction="fadeRight">
            <div>
              <span className="editorial-eyebrow mb-4 block">
                Your Next Step Starts Here
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground leading-tight mb-4">
                Hear about the next cohort.
              </h2>
              <p className="text-muted text-sm sm:text-base leading-relaxed max-w-sm">
                Enrollment is currently closed. Leave your email to receive updates
                when the next cohort is announced.
              </p>
            </div>
          </ScrollReveal>

          {/* Right: Form */}
          <ScrollReveal delay={0.1}>
            {submitted ? (
              <div className="py-8">
                <p className="text-foreground font-semibold text-lg mb-1">
                  {"You're"} on the list!
                </p>
                <p className="text-muted text-sm">
                  {"We'll"} send you a note when the next cohort is announced. No spam, ever.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-2">
                  <label
                    htmlFor="cta-email"
                    className="block text-[10px] uppercase tracking-[0.12em] text-muted font-semibold mb-2"
                  >
                    Email Address
                  </label>
                  <div className="flex gap-3 flex-col sm:flex-row">
                    <input
                      id="cta-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="flex-1 bg-surface-2 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder-muted/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors min-w-0"
                      aria-label="Your email address"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-semibold text-sm px-5 py-3 rounded-lg transition-colors duration-200 flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap"
                    >
                      Get updates
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <p className="text-[11px] text-muted mt-3">
                  No spam. Just a note when the next cohort is announced.
                </p>
              </form>
            )}
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
