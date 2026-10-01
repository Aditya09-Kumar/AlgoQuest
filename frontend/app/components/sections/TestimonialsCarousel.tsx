"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ScrollReveal } from "~/components/animations";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Dev Season completely changed the way I approached development. Instead of just following tutorials, I actually built and shipped a working project using the MERN stack.",
    name: "Riya Sharma",
    role: "B.Tech CSE Student",
    initials: "RS",
  },
  {
    quote:
      "Before AlgoQuest, I knew React and Node separately but didn't know how everything fits together. Building the OJ project helped me understand the complete MERN architecture in practice.",
    name: "Aditya Verma",
    role: "Software Engineering Student",
    initials: "AV",
  },
  {
    quote:
      "The biggest difference was actually building something large. Working on the Online Judge taught me APIs, authentication, databases, frontend-backend integration and deployment in a way tutorials never did.",
    name: "Ananya Singh",
    role: "B.Tech CSE Student",
    initials: "AS",
  },
  {
    quote:
      "Dev Season gave me the confidence to work with the MERN stack from scratch. The mentor feedback and debugging sessions were what helped me understand why things actually work.",
    name: "Arjun Mehta",
    role: "Computer Science Student",
    initials: "AM",
  },
  {
    quote:
      "Working on a real Online Judge project made development feel much more practical. I learned how React, Node.js, Express and MongoDB come together to create a real product.",
    name: "Priya Nair",
    role: "B.Tech CSE Student",
    initials: "PN",
  },
];

export function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = TESTIMONIALS.length;

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused) return;
    intervalRef.current = setInterval(next, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused, next]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") { prev(); setPaused(true); }
    if (e.key === "ArrowRight") { next(); setPaused(true); }
  };

  return (
    <section
      className="bg-background py-20 sm:py-28 border-t border-border"
      aria-label="Student testimonials"
      aria-roledescription="carousel"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14 items-end">
            <div>
              <span className="editorial-eyebrow mb-4 block">
                Learning Is Better With a Community
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground leading-tight">
                Real learners.
                <br />
                Real progress.
              </h2>
            </div>
            <div className="md:pl-8 flex items-end justify-start md:justify-end">
              {/* Nav arrows */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => { prev(); setPaused(true); }}
                  className="w-9 h-9 rounded-full border border-border bg-surface-2 flex items-center justify-center text-muted hover:text-foreground hover:border-primary/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => { next(); setPaused(true); }}
                  className="w-9 h-9 rounded-full border border-border bg-surface-2 flex items-center justify-center text-muted hover:text-foreground hover:border-primary/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Carousel */}
        <div
          className="relative overflow-hidden rounded-2xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          aria-live="polite"
          aria-atomic="true"
          role="group"
          aria-label="Testimonials slider"
        >
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
            aria-label={`Testimonial ${current + 1} of ${total}`}
          >
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.name}
                className="w-full flex-shrink-0 bg-card text-card-foreground border border-border rounded-2xl p-8 sm:p-10 lg:p-12 shadow-lg"
                aria-hidden={i !== current}
                role="group"
                aria-roledescription="slide"
                aria-label={`Testimonial from ${t.name}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-[1fr,auto] gap-8 lg:gap-12 items-start">
                  {/* Quote */}
                  <div>
                    {/* Stars */}
                    <div className="flex gap-1 mb-6" aria-label="5 star rating">
                      {Array.from({ length: 5 }).map((_, si) => (
                        <Star
                          key={si}
                          size={14}
                          className="text-primary fill-primary"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="font-serif text-xl sm:text-2xl lg:text-3xl font-medium text-foreground italic leading-snug mb-8 max-w-2xl">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                    {/* Attribution */}
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center flex-shrink-0">
                        <span className="text-primary font-bold text-xs">{t.initials}</span>
                      </div>
                      <div>
                        <p className="text-foreground font-semibold text-sm">{t.name}</p>
                        <p className="text-muted text-xs mt-0.5">{t.role}</p>
                      </div>
                    </div>
                  </div>

                  {/* Side rating block */}
                  <div className="hidden lg:flex flex-col items-end gap-2 flex-shrink-0 pt-1">
                    <div className="flex gap-1" aria-hidden="true">
                      {Array.from({ length: 5 }).map((_, si) => (
                        <Star key={si} size={16} className="text-primary fill-primary" />
                      ))}
                    </div>
                    <p className="text-4xl font-bold text-foreground">4.6/5</p>
                    <p className="text-xs text-muted uppercase tracking-wider">Average learner rating</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination dots */}
        <div className="flex items-center justify-center gap-2 mt-6" aria-label="Slide navigation">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => { setCurrent(i); setPaused(true); }}
              className={`transition-all duration-300 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                i === current
                  ? "w-6 h-1.5 bg-primary"
                  : "w-1.5 h-1.5 bg-border hover:bg-muted"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
              aria-current={i === current ? "true" : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
