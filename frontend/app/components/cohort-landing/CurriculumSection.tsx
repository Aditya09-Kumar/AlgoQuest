import { CheckCircle, ChevronDown } from "lucide-react";
import { useState } from "react";
import type { Cohort, CurriculumModule } from "~/lib/api.server";

interface CurriculumSectionProps {
  cohort: Cohort;
}

// Default curriculum for AI/ML courses
const defaultCurriculum: CurriculumModule[] = [
  {
    id: "1",
    week: "Week 1-2",
    title: "Python & ML Foundations",
    topics: [
      "Python for Data Science (NumPy, Pandas)",
      "Data visualization (Matplotlib, Seaborn)",
      "Statistical foundations for ML",
      "Exploratory Data Analysis",
    ],
    project: "EDA on real-world dataset",
    display_order: 1,
  },
  {
    id: "2",
    week: "Week 3-4",
    title: "Machine Learning Fundamentals",
    topics: [
      "Supervised Learning (Regression, Classification)",
      "Model evaluation & validation",
      "Feature engineering techniques",
      "Scikit-learn mastery",
    ],
    project: "End-to-end ML pipeline",
    display_order: 2,
  },
  {
    id: "3",
    week: "Week 5-6",
    title: "Deep Learning & Neural Networks",
    topics: [
      "Neural network architecture",
      "TensorFlow & PyTorch basics",
      "CNNs for Computer Vision",
      "Transfer learning",
    ],
    project: "Image classification model",
    display_order: 3,
  },
  {
    id: "4",
    week: "Week 7-8",
    title: "NLP & Large Language Models",
    topics: [
      "Text preprocessing & embeddings",
      "Transformers architecture",
      "Working with OpenAI APIs",
      "Prompt engineering",
    ],
    project: "Build a chatbot with LLMs",
    display_order: 4,
  },
  {
    id: "5",
    week: "Week 9-10",
    title: "MLOps & Deployment",
    topics: [
      "Model deployment strategies",
      "Docker & containerization",
      "CI/CD for ML",
      "Monitoring & maintenance",
    ],
    project: "Deploy model to production",
    display_order: 5,
  },
];

export function CurriculumSection({ cohort }: CurriculumSectionProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const landing = cohort.landing_content;

  // Use API data or fallback to defaults
  const curriculum = landing?.curriculum_modules?.length
    ? landing.curriculum_modules
    : defaultCurriculum;

  return (
    <section id="curriculum" className="section bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Week-by-Week <span className="gradient-text">Curriculum</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A structured learning path designed by industry experts to take you from beginner to job-ready
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          {curriculum.map((module, index) => {
            const isExpanded = expandedIndex === index;
            const isLast = index === curriculum.length - 1;

            return (
              <div key={module.id || index} className="relative">
                {/* Timeline line */}
                {!isLast && (
                  <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-gray-200" />
                )}

                {/* Module Card */}
                <div className="relative flex gap-4 pb-8">
                  {/* Timeline dot */}
                  <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center shrink-0 z-10 border-4 border-white">
                    <span className="text-sm font-bold text-primary-600">
                      {index + 1}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <button
                      onClick={() => setExpandedIndex(isExpanded ? null : index)}
                      className="w-full text-left bg-white rounded-xl border border-gray-200 p-5 hover:border-primary-300 hover:shadow-sm transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xs font-medium text-primary-600 uppercase tracking-wider">
                            {module.week}
                          </span>
                          <h3 className="text-lg font-semibold text-gray-900 mt-1">
                            {module.title}
                          </h3>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-gray-400 transition-transform ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </div>

                      {/* Expanded content */}
                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t border-gray-100">
                          <ul className="space-y-2">
                            {module.topics.map((topic, topicIndex) => (
                              <li
                                key={topicIndex}
                                className="flex items-start gap-2 text-sm text-gray-600"
                              >
                                <CheckCircle className="w-4 h-4 text-success-500 mt-0.5 shrink-0" />
                                {topic}
                              </li>
                            ))}
                          </ul>

                          {module.project && (
                            <div className="mt-4 p-3 bg-primary-50 rounded-lg">
                              <span className="text-xs font-medium text-primary-600 uppercase">
                                Hands-on Project
                              </span>
                              <p className="text-sm text-gray-900 mt-1">
                                {module.project}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Download Syllabus CTA */}
        <div className="text-center mt-8">
          <button className="btn-outline btn-md">
            Download Full Syllabus (PDF)
          </button>
        </div>
      </div>
    </section>
  );
}
