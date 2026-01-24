import { useState } from "react";
import { ChevronDown, Code, Brain, Rocket, Briefcase } from "lucide-react";

/*
  PLACEHOLDER: Curriculum Content
  Replace the curriculum data below with actual program content.
  Each week should include:
  - Detailed topics covered
  - Projects to build
  - Technologies used
  - Learning outcomes
*/
const curriculum = [
  {
    icon: Code,
    weeks: "Weeks 1-2",
    title: "Python & ML Foundations",
    description:
      "Master Python for ML, NumPy, Pandas, and fundamental ML algorithms.",
    topics: [
      "Python for Data Science",
      "NumPy & Pandas mastery",
      "Scikit-learn fundamentals",
      "Feature engineering",
    ],
    project: "Build a Netflix-style Recommendation Engine",
  },
  {
    icon: Brain,
    weeks: "Weeks 3-4",
    title: "Deep Learning & Neural Networks",
    description:
      "Dive into neural networks, CNNs, and computer vision applications.",
    topics: [
      "Neural network architecture",
      "PyTorch & TensorFlow",
      "CNNs for computer vision",
      "Transfer learning",
    ],
    project: "Traffic Sign Detection System",
  },
  {
    icon: Brain,
    weeks: "Weeks 5-6",
    title: "NLP & Transformers",
    description:
      "Master modern NLP with transformers, BERT, and GPT architectures.",
    topics: [
      "Transformer architecture",
      "BERT & GPT models",
      "Fine-tuning LLMs",
      "RAG applications",
    ],
    project: "Build an AI Chatbot with RAG",
  },
  {
    icon: Rocket,
    weeks: "Weeks 7-8",
    title: "MLOps & Deployment",
    description:
      "Learn to deploy and scale ML models in production environments.",
    topics: [
      "FastAPI for ML",
      "Docker containerization",
      "AWS/GCP deployment",
      "CI/CD pipelines",
    ],
    project: "Deploy ML API on Cloud",
  },
  {
    icon: Briefcase,
    weeks: "Weeks 9-10",
    title: "Capstone & Placement",
    description:
      "Build your capstone project and prepare for technical interviews.",
    topics: [
      "End-to-end project",
      "System design for ML",
      "Interview preparation",
      "Resume & portfolio review",
    ],
    project: "Industry-grade Capstone Project",
  },
];

export function Curriculum() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="curriculum" className="section bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            10-Week Intensive{" "}
            <span className="gradient-text">Curriculum</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A structured path from fundamentals to job-ready. Every week builds
            on the last, with hands-on projects throughout.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {curriculum.map((item, index) => (
            <div
              key={index}
              className={`card overflow-hidden transition-all duration-300 ${
                openIndex === index ? "ring-2 ring-primary-500" : ""
              }`}
            >
              <button
                type="button"
                className="w-full p-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              >
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600 mr-4">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <span className="text-sm text-primary-600 font-medium">
                      {item.weeks}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <ChevronDown
                  size={20}
                  className={`text-gray-400 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 animate-slide-down">
                  <p className="text-gray-600 mb-4">{item.description}</p>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">
                        Topics Covered
                      </h4>
                      <ul className="space-y-1">
                        {item.topics.map((topic, i) => (
                          <li
                            key={i}
                            className="text-sm text-gray-600 flex items-center"
                          >
                            <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2" />
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">
                        Project
                      </h4>
                      <p className="text-sm text-gray-600 bg-primary-50 p-3 rounded-lg">
                        {item.project}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
