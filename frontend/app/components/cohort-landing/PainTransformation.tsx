import { X, Check, ArrowRight } from "lucide-react";
import type { Cohort } from "~/lib/api.server";

interface PainTransformationProps {
  cohort: Cohort;
}

// Default pain points if not provided by API
const defaultPainPoints = [
  {
    title: "Overwhelming Resources",
    description: "Drowning in tutorials, courses, and YouTube videos with no clear path forward",
  },
  {
    title: "Tutorial Hell",
    description: "Stuck watching videos without building real projects that matter",
  },
  {
    title: "No Industry Guidance",
    description: "Learning in isolation without mentors who've worked at top companies",
  },
  {
    title: "Imposter Syndrome",
    description: "Feeling like you're not good enough despite hours of self-study",
  },
];

// Default transformations if not provided by API
const defaultTransformations = [
  {
    before: "Confused about where to start",
    after: "Clear roadmap with structured curriculum",
  },
  {
    before: "Building toy projects nobody cares about",
    after: "Production-ready portfolio that impresses recruiters",
  },
  {
    before: "Learning alone, stuck on problems",
    after: "1:1 mentorship from FAANG engineers",
  },
  {
    before: "No idea how to crack interviews",
    after: "Mock interviews + placement support",
  },
];

export function PainTransformation({ cohort }: PainTransformationProps) {
  const landing = cohort.landing_content;

  // Use API data or fallback to defaults
  const painPoints = landing?.pain_points?.length ? landing.pain_points : defaultPainPoints;
  const transformations = landing?.transformations?.length ? landing.transformations : defaultTransformations;

  return (
    <section className="section bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Sound <span className="text-error-500">Familiar?</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Most aspiring engineers struggle with the same challenges
          </p>
        </div>

        {/* Pain Points Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
          {painPoints.map((pain, index) => (
            <div
              key={pain.title || index}
              className="flex items-start gap-4 p-6 bg-white rounded-xl border border-gray-200"
            >
              <div className="w-10 h-10 rounded-full bg-error-100 flex items-center justify-center shrink-0">
                <X className="w-5 h-5 text-error-500" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{pain.title}</h3>
                <p className="text-gray-600 text-sm">{pain.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Transformation Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Imagine <span className="gradient-text">Instead...</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Here's what your journey looks like after joining AlgoQuest
          </p>
        </div>

        {/* Transformation Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {transformations.map((item, index) => (
            <div
              key={item.before || index}
              className="p-6 bg-white rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="flex items-center gap-2 text-gray-400">
                  <X className="w-4 h-4" />
                  <span className="text-sm line-through">{item.before}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-success-100 flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 text-success-600" />
                </div>
                <span className="font-medium text-gray-900">{item.after}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700"
          >
            See how we make this happen
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
