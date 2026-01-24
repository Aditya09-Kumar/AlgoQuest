import { useState } from "react";
import { ChevronDown } from "lucide-react";

/*
  PLACEHOLDER: FAQ Content
  Replace with actual frequently asked questions.
  Consider adding questions about:
  - Prerequisites
  - Time commitment
  - Refund policy
  - Certificate validity
  - Job guarantee details
  - Technical requirements
*/
const faqs = [
  {
    question: "What are the prerequisites for this program?",
    answer:
      "Basic programming knowledge (any language) and familiarity with Python is helpful but not required. We cover Python fundamentals in Week 1. A strong desire to learn and commit 15-20 hours per week is essential.",
  },
  {
    question: "How much time do I need to commit per week?",
    answer:
      "We recommend 15-20 hours per week for optimal learning. This includes live sessions (4-6 hours), self-study (6-8 hours), and project work (4-6 hours). The program is designed for working professionals.",
  },
  {
    question: "What if I miss a live session?",
    answer:
      "All live sessions are recorded and available within 24 hours. You can watch at your convenience and ask questions in our community or during doubt-clearing sessions held twice a week.",
  },
  {
    question: "Do you offer placement assistance?",
    answer:
      "Yes! We provide comprehensive placement support including resume reviews, mock interviews, portfolio building, and direct referrals to our partner companies. Our 92% placement rate speaks for itself.",
  },
  {
    question: "What is your refund policy?",
    answer:
      "We offer a 7-day refund policy. If you're not satisfied with the program within the first 7 days, we'll refund your full payment, no questions asked. For EMI plans, refund applies to the first installment.",
  },
  {
    question: "Will I get a certificate?",
    answer:
      "Yes, upon successful completion of the program and capstone project, you'll receive a verified certificate from AlgoQuest. The certificate includes your project portfolio link and can be shared on LinkedIn.",
  },
  {
    question: "What tech stack will I learn?",
    answer:
      "You'll work with Python, NumPy, Pandas, Scikit-learn, PyTorch, TensorFlow, Hugging Face Transformers, FastAPI, Docker, and cloud platforms (AWS/GCP). We focus on industry-standard tools used at top tech companies.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about the program. Can&apos;t find what
            you&apos;re looking for? Reach out to us.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="card overflow-hidden"
            >
              <button
                type="button"
                className="w-full p-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              >
                <h3 className="text-lg font-medium text-gray-900 pr-4">
                  {faq.question}
                </h3>
                <ChevronDown
                  size={20}
                  className={`text-gray-400 flex-shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 animate-slide-down">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-600">
            Still have questions?{" "}
            <a
              href="mailto:hello@algoquest.com"
              className="text-primary-600 hover:underline font-medium"
            >
              Contact us
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
