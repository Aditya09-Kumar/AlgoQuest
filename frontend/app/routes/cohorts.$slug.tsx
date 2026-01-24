/**
 * Cohort Landing Page
 *
 * Dedicated sales page for each cohort with conversion-optimized sections.
 * Uses backend-driven content for per-cohort customization.
 */

import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { Header } from "~/components/landing/Header";
import { Footer } from "~/components/landing/Footer";
import {
  CohortHero,
  PainTransformation,
  WhatsIncluded,
  CurriculumSection,
  CohortPricing,
  FAQSection,
  FinalCTA,
} from "~/components/cohort-landing";
import { getCohortBySlug, type Cohort } from "~/lib/api.server";

export const meta: MetaFunction<typeof loader> = ({ data }) => {
  if (!data?.cohort) {
    return [{ title: "Program Not Found - AlgoQuest" }];
  }

  const headline = data.cohort.landing_content?.hero_headline || data.cohort.name;
  const description = data.cohort.landing_content?.hero_subheadline || data.cohort.description;

  return [
    { title: `${headline} - AlgoQuest` },
    { name: "description", content: description },
    { property: "og:title", content: `${headline} - AlgoQuest` },
    { property: "og:description", content: description },
  ];
};

export async function loader({ params }: LoaderFunctionArgs) {
  const { slug } = params;
  if (!slug) {
    throw new Response("Not Found", { status: 404 });
  }

  const cohort = await getCohortBySlug(slug);
  if (!cohort) {
    throw new Response("Cohort not found", { status: 404 });
  }

  // Only show active cohorts
  if (!cohort.is_active) {
    throw new Response("This program is no longer available", { status: 404 });
  }

  return json({ cohort });
}

export default function CohortLandingPage() {
  const { cohort } = useLoaderData<typeof loader>();

  return (
    <div className="min-h-screen">
      <Header />

      <main>
        {/* 1. Hero Section - Uses cohort data + landing_content */}
        <CohortHero cohort={cohort as Cohort} />

        {/* 2. Pain Points & Transformation - Uses landing_content or defaults */}
        <PainTransformation cohort={cohort as Cohort} />

        {/* 3. What's Included - Uses landing_content or defaults */}
        <WhatsIncluded cohort={cohort as Cohort} />

        {/* 4. Curriculum Timeline - Uses landing_content or defaults */}
        <CurriculumSection cohort={cohort as Cohort} />

        {/* 5. Pricing Section - Uses cohort pricing_tiers */}
        <CohortPricing cohort={cohort as Cohort} />

        {/* 6. FAQ Section - Uses landing_content or defaults */}
        <FAQSection cohort={cohort as Cohort} />

        {/* 7. Final CTA - Uses cohort data */}
        <FinalCTA cohort={cohort as Cohort} />
      </main>

      <Footer />
    </div>
  );
}
