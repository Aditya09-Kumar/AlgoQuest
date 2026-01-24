import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Cohort, FAQ } from "~/lib/api.server";

interface FAQSectionProps {
  cohort: Cohort;
}

const defaultFAQs: FAQ[] = [
  {
    id: "1",
    question: "Who is this program for?",
    answer:
      "This program is designed for aspiring AI/ML engineers, software developers looking to transition into AI, and anyone with basic programming knowledge who wants to build a career in AI. No prior ML experience is required.",
    display_order: 1,
  },
  {
    id: "2",
    question: "What are the prerequisites?",
    answer:
      "You should have basic programming knowledge (preferably Python) and familiarity with mathematics at a high school level. We provide refresher modules for Python and statistics if needed.",
    display_order: 2,
  },
  {
    id: "3",
    question: "How much time do I need to commit?",
    answer:
      "Plan for 15-20 hours per week. This includes live sessions (4-6 hours), assignments, projects, and self-study. The program is designed for working professionals.",
    display_order: 3,
  },
  {
    id: "4",
    question: "What if I miss a live session?",
    answer:
      "All live sessions are recorded and available within 24 hours. You'll have lifetime access to the recordings, so you can catch up at your convenience.",
    display_order: 4,
  },
  {
    id: "5",
    question: "Is there a refund policy?",
    answer:
      "Yes! We offer a 7-day money-back guarantee. If you're not satisfied within the first week, we'll refund your payment in full, no questions asked.",
    display_order: 5,
  },
  {
    id: "6",
    question: "Will I get placement support?",
    answer:
      "Absolutely! We provide resume reviews, LinkedIn optimization, mock interviews with FAANG engineers, and direct referrals to our hiring partners. Our placement support continues for 6 months after the program.",
    display_order: 6,
  },
  {
    id: "7",
    question: "What kind of projects will I build?",
    answer:
      "You'll build 3-5 production-ready projects including an end-to-end ML pipeline, a computer vision application, an NLP chatbot, and a deployed ML model. These projects form your portfolio for job applications.",
    display_order: 7,
  },
  {
    id: "8",
    question: "Are EMI options available?",
    answer:
      "Yes, we offer flexible EMI options. You can split your payment into 2-3 monthly installments. EMI options are available at checkout.",
    display_order: 8,
  },
];

export function FAQSection({ cohort }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const landing = cohort.landing_content;

  // Use API data or fallback to defaults
  const faqs = landing?.faqs?.length ? landing.faqs : defaultFAQs;

  return (
    <section className="section bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Got questions? We've got answers.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.id || index}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium text-gray-900 pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Still have questions?
          </p>
          <a
            href="mailto:support@algoquest.com"
            className="text-primary-600 font-medium hover:underline"
          >
            Contact us at support@algoquest.com
          </a>
        </div>
      </div>
    </section>
  );
}
