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
    help = "Seed sample cohort with pricing tiers for development"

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

        # Check if cohort already exists
        if Cohort.objects.filter(slug="ai-mastery-feb-2026").exists():
            self.stdout.write(
                self.style.WARNING("Sample cohort already exists. Use --clear to reset.")
            )
            return

        self.stdout.write("Creating sample cohort...")

        # Create the featured cohort
        cohort = Cohort.objects.create(
            name="AI Mastery Program - February 2026",
            slug="ai-mastery-feb-2026",
            description=(
                "Master AI/ML in 10 weeks with live mentorship from FAANG engineers. "
                "Build production-ready projects and get placed at top tech companies."
            ),
            start_date=date(2026, 2, 1),
            end_date=date(2026, 4, 12),
            max_enrollments=50,
            current_enrollments=38,  # Show scarcity
            is_active=True,
            is_featured=True,
        )

        self.stdout.write(f"Created cohort: {cohort.name}")

        # Create pricing tiers
        # Prices in paise (multiply by 100)
        tiers = [
            {
                "name": "14-Day Trial",
                "slug": "trial",
                "description": "Try before you commit. Experience our live classes and community.",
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
                "description": "Best value - Save 50% with one-time payment",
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
                "description": "Pay as you learn - 3 monthly installments",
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
        ]

        for tier_data in tiers:
            tier = PricingTier.objects.create(cohort=cohort, **tier_data)
            self.stdout.write(f"  Created tier: {tier.name} - Rs. {tier.price_inr:,.0f}")

        self.stdout.write(
            self.style.SUCCESS(
                f"\nSuccessfully created cohort with {len(tiers)} pricing tiers!"
            )
        )
        self.stdout.write(f"\nView in admin: http://localhost:8000/admin/cohorts/cohort/")
        self.stdout.write(f"API endpoint: http://localhost:8000/api/cohorts/featured/")
