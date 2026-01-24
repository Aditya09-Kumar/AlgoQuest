import { ArrowRight, Clock } from "lucide-react";

interface CTAProps {
  spotsRemaining?: number;
  cohortName?: string;
}

export function CTA({ spotsRemaining, cohortName }: CTAProps) {
  return (
    <section className="section bg-white">
      <div className="container-custom">
        <div className="gradient-bg rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
          </div>

          <div className="relative">
            {/* Urgency badge */}
            <div className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full text-white text-sm font-medium mb-6">
              <Clock size={16} className="mr-2" />
              {spotsRemaining !== undefined && spotsRemaining <= 20
                ? `Only ${spotsRemaining} spots left`
                : "Limited Spots Available"}
              {cohortName ? ` - ${cohortName.split(" - ")[1] || cohortName}` : ""}
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Career?
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
              Join 500+ successful alumni who landed their dream jobs in AI/ML.
              Your journey starts with a single click.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#pricing"
                className="btn bg-white text-primary-600 hover:bg-gray-100 btn-lg group"
              >
                Apply Now
                <ArrowRight
                  size={20}
                  className="ml-2 group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href="#curriculum"
                className="btn border-2 border-white text-white hover:bg-white/10 btn-lg"
              >
                View Curriculum
              </a>
            </div>

            <p className="text-white/60 text-sm mt-6">
              No spam. Unsubscribe anytime. 7-day money-back guarantee.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
