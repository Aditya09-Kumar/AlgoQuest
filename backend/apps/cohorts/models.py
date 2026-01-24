"""
Models for cohorts app.
"""

import uuid

from django.db import models
from django.utils.text import slugify


class Cohort(models.Model):
    """
    Represents a cohort/batch for the program.

    Example: "AI Mastery - January 2026 Batch"
    """

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=255)
    slug = models.SlugField(max_length=100, unique=True, blank=True)
    description = models.TextField(blank=True)

    start_date = models.DateField()
    end_date = models.DateField(null=True, blank=True)

    max_enrollments = models.PositiveIntegerField(default=100)
    current_enrollments = models.PositiveIntegerField(default=0)

    is_active = models.BooleanField(default=True)
    is_featured = models.BooleanField(
        default=False, help_text="Show this cohort on the landing page"
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "cohorts"
        ordering = ["-start_date"]
        verbose_name = "cohort"
        verbose_name_plural = "cohorts"

    def __str__(self):
        return self.name

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    @property
    def spots_remaining(self):
        return max(0, self.max_enrollments - self.current_enrollments)

    @property
    def is_full(self):
        return self.current_enrollments >= self.max_enrollments


class PricingTier(models.Model):
    """
    Represents a pricing option for a cohort.

    Example: "Upfront Payment - 50% off", "Monthly EMI", "14-Day Trial"
    """

    TIER_SLUGS = [
        ("upfront", "Upfront Payment"),
        ("emi", "Monthly EMI"),
        ("trial", "Trial"),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    cohort = models.ForeignKey(
        Cohort, on_delete=models.CASCADE, related_name="pricing_tiers"
    )

    name = models.CharField(max_length=100)
    slug = models.CharField(max_length=50, choices=TIER_SLUGS)
    description = models.TextField(blank=True)

    # Prices in paise (INR * 100)
    price = models.PositiveIntegerField(help_text="Price in paise (e.g., 3000000 = Rs. 30,000)")
    original_price = models.PositiveIntegerField(
        null=True, blank=True, help_text="Original price for showing discount"
    )

    # Features included in this tier
    features = models.JSONField(
        default=list,
        blank=True,
        help_text='List of features, e.g., ["Live classes", "1:1 mentorship"]',
    )

    # For trial tier
    duration_days = models.PositiveIntegerField(
        null=True, blank=True, help_text="Duration in days (for trial tier)"
    )

    is_active = models.BooleanField(default=True)
    display_order = models.PositiveIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "pricing_tiers"
        ordering = ["display_order", "price"]
        unique_together = ["cohort", "slug"]
        verbose_name = "pricing tier"
        verbose_name_plural = "pricing tiers"

    def __str__(self):
        return f"{self.cohort.name} - {self.name}"

    @property
    def price_inr(self):
        """Return price in INR (rupees)."""
        return self.price / 100

    @property
    def original_price_inr(self):
        """Return original price in INR (rupees)."""
        if self.original_price:
            return self.original_price / 100
        return None

    @property
    def discount_percentage(self):
        """Calculate discount percentage if original price exists."""
        if self.original_price and self.original_price > self.price:
            return int((1 - self.price / self.original_price) * 100)
        return 0
