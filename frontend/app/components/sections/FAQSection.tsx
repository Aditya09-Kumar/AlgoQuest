"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Container, Section } from "~/components/ui";
import { ScrollReveal } from "~/components/animations";
import { cn } from "~/lib/utils";
import { AnalyticsEvent, track } from "~/lib/analytics";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  faqs?: FAQ[];
}

const defaultFaqs: FAQ[] = [
  {
    question: "What is the time commitment required?",
    answer: "Our cohort programs require approximately 10-15 hours per week. This includes live sessions, self-paced learning, and project work. The program is designed to be completed alongside a full-time job.",
  },
  {
    question: "Do I need prior experience?",
    answer: "Each cohort has different prerequisites. Our AI Engineering cohort requires basic programming knowledge, while our System Design cohort is better suited for developers with 2+ years of experience. Check individual cohort pages for specific requirements.",
  },
  {
    question: "What payment options are available?",
    answer: "We offer flexible payment options including one-time payment, monthly EMI plans, and early bird discounts. All prices include GST. We also offer income share agreements for select programs.",
  },
  {
    question: "Is there a refund policy?",
    answer: "Yes, we offer a 7-day no-questions-asked refund policy. If you're not satisfied with the program within the first week, you can request a full refund.",
  },
  {
    question: "How are the live sessions conducted?",
    answer: "Live sessions are conducted via Zoom and are typically 2-3 hours long. All sessions are recorded and available for replay. We also have a dedicated Discord community for async discussions.",
  },
  {
    question: "What kind of support do I get?",
    answer: "You'll have access to industry mentors, teaching assistants, and a peer community. We offer 1-on-1 mentorship sessions, code reviews, and career guidance throughout the program.",
  },
];

function FAQItem({ faq, isOpen, onToggle }: { faq: FAQ; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-border last:border-b-0">
      <button
        onClick={() => {
          track(AnalyticsEvent.FAQ_TOGGLED, { question: faq.question.slice(0, 120), opening: !isOpen });
          onToggle();
        }}
        className="w-full flex items-center justify-between py-5 text-left"
      >
        <span className="text-base sm:text-lg font-medium text-foreground pr-4">{faq.question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-muted" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-muted leading-relaxed">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQSection({ faqs }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Use provided faqs or fall back to defaults
  const faqList = faqs && faqs.length > 0 ? faqs : defaultFaqs;

  return (
    <Section variant="muted" padding="lg">
      <Container size="md">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted max-w-2xl mx-auto">
              Everything you need to know about our cohort programs.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="bg-card rounded-2xl p-6 md:p-8 border border-border">
            {faqList.map((faq, index) => (
              <FAQItem
                key={index}
                faq={faq}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </ScrollReveal>
      </Container>
    </Section>
  );
}
