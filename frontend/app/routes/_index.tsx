import type { MetaFunction } from "@remix-run/node";
import { Header } from "~/components/landing/Header";
import { Hero } from "~/components/landing/Hero";
import { Stats } from "~/components/landing/Stats";
import { Problem } from "~/components/landing/Problem";
import { Curriculum } from "~/components/landing/Curriculum";
import { Pricing } from "~/components/landing/Pricing";
import { FAQ } from "~/components/landing/FAQ";
import { CTA } from "~/components/landing/CTA";
import { Footer } from "~/components/landing/Footer";

export const meta: MetaFunction = () => {
  return [
    { title: "AlgoQuest - Master AI & Get Hired | Learn from FAANG Mentors" },
    {
      name: "description",
      content:
        "Join AlgoQuest's intensive AI program. Learn from FAANG mentors, build real projects, and land your dream job in AI/ML. Limited spots available.",
    },
    {
      property: "og:title",
      content: "AlgoQuest - Master AI & Get Hired",
    },
    {
      property: "og:description",
      content:
        "Learn AI from FAANG mentors. Join our intensive program and land your dream job in AI/ML.",
    },
    { property: "og:type", content: "website" },
  ];
};

export default function Index() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Problem />
        <Curriculum />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
