"""
Management command to seed sample cohort data.

Usage:
    python manage.py seed_cohort
    python manage.py seed_cohort --clear  # Clear existing data first
"""

from datetime import date, timedelta

from django.core.management.base import BaseCommand

from apps.cohorts.models import Cohort, PricingTier


class Command(BaseCommand):
    help = "Seed sample cohorts with pricing tiers for development"

    def add_arguments(self, parser):
        parser.add_argument(
            "--clear",
            action="store_true",
            help="Clear existing cohorts before seeding",
        )

    def handle(self, *args, **options):
        if options["clear"]:
            self.stdout.write("Clearing existing cohorts...")
            Cohort.objects.all().delete()
            self.stdout.write(self.style.WARNING("All cohorts deleted."))

        self.stdout.write("Creating sample cohorts...")

        # Define multiple cohorts
        cohorts_data = [
            {
                "name": "AI Foundations - February 2026",
                "slug": "ai-foundations-feb-2026",
                "description": (
                    "Perfect for beginners. Learn the fundamentals of AI/ML with hands-on projects. "
                    "No prior experience required - just curiosity and dedication."
                ),
                "start_date": date(2026, 2, 1),
                "end_date": date(2026, 3, 15),
                "max_enrollments": 100,
                "current_enrollments": 72,
                "is_active": True,
                "is_featured": True,
                "pricing": [
                    {
                        "name": "7-Day Trial",
                        "slug": "trial",
                        "description": "Try the first week free",
                        "price": 0,
                        "original_price": None,
                        "features": [
                            "Access to Week 1 content",
                            "Community Discord access",
                            "Live Q&A session",
                        ],
                        "duration_days": 7,
                        "display_order": 1,
                    },
                    {
                        "name": "Full Course",
                        "slug": "upfront",
                        "description": "One-time payment - Best value",
                        "price": 1500000,  # Rs. 15,000
                        "original_price": 2500000,  # Rs. 25,000
                        "features": [
                            "Complete 6-week curriculum",
                            "Live sessions (2x/week)",
                            "Doubt clearing support",
                            "3 mini projects",
                            "Certificate of completion",
                            "Community access",
                        ],
                        "duration_days": None,
                        "display_order": 2,
                    },
                    {
                        "name": "Monthly Plan",
                        "slug": "emi",
                        "description": "2 easy installments",
                        "price": 900000,  # Rs. 9,000/month
                        "original_price": 1250000,  # Rs. 12,500/month
                        "features": [
                            "Complete 6-week curriculum",
                            "Live sessions (2x/week)",
                            "Doubt clearing support",
                            "3 mini projects",
                            "Certificate of completion",
                        ],
                        "duration_days": None,
                        "display_order": 3,
                    },
                ],
            },
            {
                "name": "AI Mastery Program - February 2026",
                "slug": "ai-mastery-feb-2026",
                "description": (
                    "Our flagship intensive program. Master AI/ML in 10 weeks with live mentorship "
                    "from FAANG engineers. Build production-ready projects and get placed at top tech companies."
                ),
                "start_date": date(2026, 2, 15),
                "end_date": date(2026, 4, 26),
                "max_enrollments": 50,
                "current_enrollments": 38,
                "is_active": True,
                "is_featured": True,
                "pricing": [
                    {
                        "name": "14-Day Trial",
                        "slug": "trial",
                        "description": "Try before you commit",
                        "price": 500000,  # Rs. 5,000
                        "original_price": None,
                        "features": [
                            "Access to Week 1-2 content",
                            "Live class recordings",
                            "Community Discord access",
                            "Upgrade anytime to full program",
                        ],
                        "duration_days": 14,
                        "display_order": 1,
                    },
                    {
                        "name": "Full Program",
                        "slug": "upfront",
                        "description": "Best value - Save 50%",
                        "price": 3000000,  # Rs. 30,000
                        "original_price": 6000000,  # Rs. 60,000
                        "features": [
                            "Complete 10-week curriculum",
                            "Live mentorship sessions (2x/week)",
                            "1:1 doubt clearing calls",
                            "Project reviews by FAANG engineers",
                            "Placement support & mock interviews",
                            "Lifetime community access",
                            "Certificate of completion",
                            "LinkedIn recommendation",
                        ],
                        "duration_days": None,
                        "display_order": 2,
                    },
                    {
                        "name": "Monthly EMI",
                        "slug": "emi",
                        "description": "3 monthly installments",
                        "price": 1500000,  # Rs. 15,000/month
                        "original_price": 2000000,  # Rs. 20,000/month
                        "features": [
                            "Complete 10-week curriculum",
                            "Live mentorship sessions (2x/week)",
                            "1:1 doubt clearing calls",
                            "Project reviews",
                            "Placement support",
                            "Community access during program",
                            "Certificate of completion",
                        ],
                        "duration_days": None,
                        "display_order": 3,
                    },
                ],
            },
            {
                "name": "GenAI & LLMs Bootcamp - March 2026",
                "slug": "genai-llms-march-2026",
                "description": (
                    "Deep dive into Generative AI and Large Language Models. Learn to build "
                    "RAG systems, fine-tune models, and deploy AI applications at scale."
                ),
                "start_date": date(2026, 3, 1),
                "end_date": date(2026, 4, 15),
                "max_enrollments": 40,
                "current_enrollments": 12,
                "is_active": True,
                "is_featured": True,
                "pricing": [
                    {
                        "name": "Full Bootcamp",
                        "slug": "upfront",
                        "description": "Complete access - Save 40%",
                        "price": 3500000,  # Rs. 35,000
                        "original_price": 5500000,  # Rs. 55,000
                        "features": [
                            "6-week intensive curriculum",
                            "Hands-on RAG project",
                            "LLM fine-tuning workshop",
                            "Vector database deep dive",
                            "Production deployment guide",
                            "1:1 mentorship sessions",
                            "Certificate + GitHub portfolio",
                        ],
                        "duration_days": None,
                        "display_order": 1,
                    },
                    {
                        "name": "2-Part Payment",
                        "slug": "emi",
                        "description": "Split into 2 payments",
                        "price": 2000000,  # Rs. 20,000 x 2
                        "original_price": 2750000,  # Rs. 27,500 x 2
                        "features": [
                            "6-week intensive curriculum",
                            "Hands-on RAG project",
                            "LLM fine-tuning workshop",
                            "Vector database deep dive",
                            "Production deployment guide",
                            "Group mentorship sessions",
                            "Certificate",
                        ],
                        "duration_days": None,
                        "display_order": 2,
                    },
                ],
            },
            {
                "name": "MLOps & Deployment - April 2026",
                "slug": "mlops-april-2026",
                "description": (
                    "Learn to deploy, monitor, and scale ML models in production. "
                    "Master Docker, Kubernetes, ML pipelines, and cloud deployment."
                ),
                "start_date": date(2026, 4, 1),
                "end_date": date(2026, 5, 15),
                "max_enrollments": 35,
                "current_enrollments": 5,
                "is_active": True,
                "is_featured": False,  # Not featured - upcoming
                "pricing": [
                    {
                        "name": "Early Bird",
                        "slug": "upfront",
                        "description": "Limited time - 50% off",
                        "price": 2000000,  # Rs. 20,000
                        "original_price": 4000000,  # Rs. 40,000
                        "features": [
                            "6-week hands-on curriculum",
                            "Docker & Kubernetes labs",
                            "CI/CD pipeline projects",
                            "Cloud deployment (AWS/GCP)",
                            "ML monitoring & observability",
                            "Industry mentorship",
                            "Certificate of completion",
                        ],
                        "duration_days": None,
                        "display_order": 1,
                    },
                ],
            },
            {
                "name": "AI Foundations - January 2026 (Completed)",
                "slug": "ai-foundations-jan-2026",
                "description": (
                    "Our introductory AI program. This cohort has completed."
                ),
                "start_date": date(2026, 1, 5),
                "end_date": date(2026, 2, 15),
                "max_enrollments": 80,
                "current_enrollments": 80,
                "is_active": False,  # Completed cohort
                "is_featured": False,
                "pricing": [],  # No pricing for completed cohorts
            },
        ]

        created_count = 0
        for cohort_data in cohorts_data:
            pricing_data = cohort_data.pop("pricing")

            # Skip if already exists
            if Cohort.objects.filter(slug=cohort_data["slug"]).exists():
                self.stdout.write(
                    self.style.WARNING(f"  Skipped (exists): {cohort_data['name']}")
                )
                continue

            cohort = Cohort.objects.create(**cohort_data)
            created_count += 1
            self.stdout.write(f"  Created: {cohort.name}")

            for tier_data in pricing_data:
                tier = PricingTier.objects.create(cohort=cohort, **tier_data)
                self.stdout.write(
                    f"    - {tier.name}: Rs. {tier.price_inr:,.0f}"
                )

        if created_count > 0:
            self.stdout.write(
                self.style.SUCCESS(f"\nCreated {created_count} new cohort(s)!")
            )
        else:
            self.stdout.write(
                self.style.WARNING("\nNo new cohorts created (all already exist).")
            )

        # Summary
        total = Cohort.objects.count()
        active = Cohort.objects.filter(is_active=True).count()
        featured = Cohort.objects.filter(is_featured=True, is_active=True).count()

        self.stdout.write(f"\nCohort summary:")
        self.stdout.write(f"  Total: {total}")
        self.stdout.write(f"  Active: {active}")
        self.stdout.write(f"  Featured: {featured}")
        self.stdout.write(f"\nAdmin: http://localhost:8000/admin/cohorts/cohort/")
        self.stdout.write(f"API: http://localhost:8000/api/cohorts/")
