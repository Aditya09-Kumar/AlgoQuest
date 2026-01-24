import { Users, Briefcase, Award, TrendingUp } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "500+",
    label: "Students Trained",
    /*
      PLACEHOLDER: Actual student count
      Update this value with real metrics from the platform
    */
  },
  {
    icon: Briefcase,
    value: "92%",
    label: "Placement Rate",
    /*
      PLACEHOLDER: Actual placement rate
      Calculate from enrolled students who got placed
    */
  },
  {
    icon: TrendingUp,
    value: "40 LPA",
    label: "Avg. Package",
    /*
      PLACEHOLDER: Average package
      Calculate from placement data
    */
  },
  {
    icon: Award,
    value: "4.9/5",
    label: "Student Rating",
    /*
      PLACEHOLDER: Average rating
      Aggregate from student feedback
    */
  },
];

export function Stats() {
  return (
    <section className="py-12 bg-gray-50 border-y border-gray-100">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg text-primary-600 mb-3">
                <stat.icon size={24} />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
