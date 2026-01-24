import type { MetaFunction, LoaderFunctionArgs } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { Header } from "~/components/landing/Header";
import { Hero } from "~/components/landing/Hero";
import { Stats } from "~/components/landing/Stats";
import { Problem } from "~/components/landing/Problem";
import { Curriculum } from "~/components/landing/Curriculum";
import { Pricing } from "~/components/landing/Pricing";
import { FAQ } from "~/components/landing/FAQ";
import { CTA } from "~/components/landing/CTA";
import { Footer } from "~/components/landing/Footer";
import { getFeaturedCohort, type Cohort } from "~/lib/api.server";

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

export async function loader({ request }: LoaderFunctionArgs) {
  try {
    const cohort = await getFeaturedCohort();
    return json({ cohort, error: null });
  } catch (error) {
    console.error("Failed to fetch featured cohort:", error);
    return json({ cohort: null, error: "Failed to load cohort data" });
  }
}

export default function Index() {
  const { cohort } = useLoaderData<typeof loader>();

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero spotsRemaining={cohort?.spots_remaining} cohortName={cohort?.name} />
        <Stats />
        <Problem />
        <Curriculum />
        <Pricing cohort={cohort} />
        <FAQ />
        <CTA spotsRemaining={cohort?.spots_remaining} cohortName={cohort?.name} />
      </main>
      <Footer />
    </div>
  );
}
