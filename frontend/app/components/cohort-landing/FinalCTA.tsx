import { ArrowRight, Users, Clock } from "lucide-react";
import { Link } from "@remix-run/react";
import type { Cohort } from "~/lib/api.server";

interface FinalCTAProps {
  cohort: Cohort;
}

function getDaysUntilStart(startDate: string): number {
  const start = new Date(startDate);
  const now = new Date();
  const diff = start.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

export function FinalCTA({ cohort }: FinalCTAProps) {
  const daysUntilStart = getDaysUntilStart(cohort.start_date);

  return (
    <section className="section bg-gradient-to-br from-primary-600 to-primary-800 text-white">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          {/* Headline */}
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Career?
          </h2>
          <p className="text-lg text-primary-100 mb-8">
            Join hundreds of students who've landed their dream AI jobs.
            Don't let this opportunity pass you by.
          </p>

          {/* Urgency indicators */}
          <div className="flex items-center justify-center gap-6 mb-8">
            <div className="flex items-center gap-2 text-primary-100">
              <Users className="h-5 w-5" />
              <span className="font-medium">
                {cohort.spots_remaining} seats remaining
              </span>
            </div>
            <div className="h-6 w-px bg-primary-400" />
            <div className="flex items-center gap-2 text-primary-100">
              <Clock className="h-5 w-5" />
              <span className="font-medium">
                {daysUntilStart} days until cohort starts
              </span>
            </div>
          </div>

          {/* CTA Button */}
          <Link
            to={`/apply/${cohort.slug}`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-700 font-semibold rounded-xl hover:bg-gray-100 transition-colors shadow-lg"
          >
            Apply Now — Secure Your Spot
            <ArrowRight className="h-5 w-5" />
          </Link>

          {/* Trust note */}
          <p className="mt-6 text-sm text-primary-200">
            7-day money-back guarantee • Secure payment • EMI available
          </p>
        </div>
      </div>
    </section>
  );
}
