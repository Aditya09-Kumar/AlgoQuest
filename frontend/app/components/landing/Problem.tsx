import { XCircle, CheckCircle } from "lucide-react";

const problems = [
  "Watching endless YouTube tutorials without real progress",
  "Building toy projects that don't impress recruiters",
  "Struggling to understand complex ML concepts alone",
  "No clear path from learning to landing a job",
];

const solutions = [
  "Structured curriculum designed by FAANG engineers",
  "Build production-ready projects for your portfolio",
  "Live mentorship and doubt-clearing sessions",
  "Direct placement support with partner companies",
];

export function Problem() {
  return (
    <section className="section bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Stop Struggling.{" "}
            <span className="gradient-text">Start Succeeding.</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Most aspiring AI engineers face the same challenges. We&apos;ve
            built a program that solves them all.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Problems */}
          <div className="card p-6 md:p-8 border-error-500/20">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <span className="w-8 h-8 bg-error-500/10 rounded-full flex items-center justify-center mr-3">
                <XCircle size={18} className="text-error-500" />
              </span>
              Without AlgoQuest
            </h3>
            <ul className="space-y-4">
              {problems.map((problem, index) => (
                <li key={index} className="flex items-start">
                  <XCircle
                    size={20}
                    className="text-error-500 mr-3 mt-0.5 flex-shrink-0"
                  />
                  <span className="text-gray-600">{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div className="card p-6 md:p-8 border-success-500/20 bg-success-500/5">
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <span className="w-8 h-8 bg-success-500/10 rounded-full flex items-center justify-center mr-3">
                <CheckCircle size={18} className="text-success-500" />
              </span>
              With AlgoQuest
            </h3>
            <ul className="space-y-4">
              {solutions.map((solution, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle
                    size={20}
                    className="text-success-500 mr-3 mt-0.5 flex-shrink-0"
                  />
                  <span className="text-gray-700">{solution}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
