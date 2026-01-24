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
import { getFeaturedCohorts, type Cohort } from "~/lib/api.server";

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
    const cohorts = await getFeaturedCohorts();
    return json({ cohorts, error: null });
  } catch (error) {
    console.error("Failed to fetch featured cohorts:", error);
    return json({ cohorts: [], error: "Failed to load cohort data" });
  }
}

export default function Index() {
  const { cohorts } = useLoaderData<typeof loader>();

  // Cast to Cohort[] for type safety (loader always returns Cohort[])
  const typedCohorts = cohorts as Cohort[];

  // Use the first cohort for hero/CTA (soonest starting)
  const primaryCohort = typedCohorts.length > 0 ? typedCohorts[0] : null;

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero spotsRemaining={primaryCohort?.spots_remaining} cohortName={primaryCohort?.name} />
        <Stats />
        <Problem />
        <Curriculum />
        <Pricing cohorts={typedCohorts} />
        <FAQ />
        <CTA spotsRemaining={primaryCohort?.spots_remaining} cohortName={primaryCohort?.name} />
      </main>
      <Footer />
    </div>
  );
}
