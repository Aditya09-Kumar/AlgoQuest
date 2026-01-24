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


# =============================================================================
# LANDING PAGE CONTENT MODELS
# =============================================================================


class LandingPageContent(models.Model):
    """
    Hero section and general landing page content for a cohort.
    One-to-one relationship with Cohort.
    """

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    cohort = models.OneToOneField(
        Cohort, on_delete=models.CASCADE, related_name="landing_content"
    )

    # Hero section
    hero_headline = models.CharField(
        max_length=255,
        blank=True,
        help_text="Main headline (uses cohort name if empty)",
    )
    hero_subheadline = models.TextField(
        blank=True,
        help_text="Subheadline text (uses cohort description if empty)",
    )
    video_url = models.URLField(
        blank=True,
        help_text="YouTube or Vimeo URL for hero video",
    )
    video_thumbnail = models.URLField(
        blank=True,
        help_text="Thumbnail image URL for video",
    )

    # Trust elements
    refund_policy = models.CharField(
        max_length=255,
        default="7-day money-back guarantee",
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "landing_page_content"
        verbose_name = "landing page content"
        verbose_name_plural = "landing page content"

    def __str__(self):
        return f"Landing content for {self.cohort.name}"


class HeroStat(models.Model):
    """
    Stats displayed in the hero section (e.g., "10+ Weeks", "50+ Hours").
    """

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    landing_content = models.ForeignKey(
        LandingPageContent, on_delete=models.CASCADE, related_name="stats"
    )

    value = models.CharField(max_length=50, help_text="e.g., '10+', '50+', '100%'")
    label = models.CharField(max_length=100, help_text="e.g., 'Weeks', 'Hours'")
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        db_table = "hero_stats"
        ordering = ["display_order"]

    def __str__(self):
        return f"{self.value} {self.label}"


class PainPoint(models.Model):
    """
    Pain points that resonate with the target audience.
    """

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    landing_content = models.ForeignKey(
        LandingPageContent, on_delete=models.CASCADE, related_name="pain_points"
    )

    title = models.CharField(max_length=255)
    description = models.TextField()
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        db_table = "pain_points"
        ordering = ["display_order"]

    def __str__(self):
        return self.title


class Transformation(models.Model):
    """
    Before/after transformation items.
    """

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    landing_content = models.ForeignKey(
        LandingPageContent, on_delete=models.CASCADE, related_name="transformations"
    )

    before = models.CharField(max_length=255, help_text="The 'before' state")
    after = models.CharField(max_length=255, help_text="The 'after' state")
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        db_table = "transformations"
        ordering = ["display_order"]

    def __str__(self):
        return f"{self.before} → {self.after}"


class Inclusion(models.Model):
    """
    What's included in the program (features/benefits).
    """

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    landing_content = models.ForeignKey(
        LandingPageContent, on_delete=models.CASCADE, related_name="inclusions"
    )

    title = models.CharField(max_length=255)
    description = models.TextField()
    icon = models.CharField(
        max_length=50,
        default="check",
        help_text="Lucide icon name (e.g., 'video', 'users', 'message-circle')",
    )
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        db_table = "inclusions"
        ordering = ["display_order"]

    def __str__(self):
        return self.title


class CurriculumModule(models.Model):
    """
    Curriculum modules/weeks for the program.
    """

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    landing_content = models.ForeignKey(
        LandingPageContent, on_delete=models.CASCADE, related_name="curriculum_modules"
    )

    week = models.CharField(max_length=50, help_text="e.g., 'Week 1-2', 'Module 1'")
    title = models.CharField(max_length=255)
    topics = models.JSONField(
        default=list,
        help_text='List of topics covered, e.g., ["Python basics", "Data structures"]',
    )
    project = models.CharField(
        max_length=255,
        blank=True,
        help_text="Hands-on project for this module",
    )
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        db_table = "curriculum_modules"
        ordering = ["display_order"]

    def __str__(self):
        return f"{self.week}: {self.title}"


class FAQ(models.Model):
    """
    Frequently asked questions.
    """

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    landing_content = models.ForeignKey(
        LandingPageContent, on_delete=models.CASCADE, related_name="faqs"
    )

    question = models.CharField(max_length=500)
    answer = models.TextField()
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        db_table = "faqs"
        ordering = ["display_order"]
        verbose_name = "FAQ"
        verbose_name_plural = "FAQs"

    def __str__(self):
        return self.question[:50]


class Instructor(models.Model):
    """
    Instructor information for the cohort.
    """

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    landing_content = models.OneToOneField(
        LandingPageContent, on_delete=models.CASCADE, related_name="instructor"
    )

    name = models.CharField(max_length=255)
    title = models.CharField(max_length=255, help_text="e.g., 'Senior ML Engineer at Google'")
    bio = models.TextField()
    photo_url = models.URLField(blank=True)
    linkedin_url = models.URLField(blank=True)
    credentials = models.JSONField(
        default=list,
        help_text='List of credentials, e.g., ["10+ years at FAANG", "500+ mentored students"]',
    )

    class Meta:
        db_table = "instructors"

    def __str__(self):
        return self.name
