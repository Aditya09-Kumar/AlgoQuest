"""
Admin configuration for cohorts app.
"""

from django.contrib import admin

from .models import (
    Cohort,
    CurriculumModule,
    FAQ,
    HeroStat,
    Inclusion,
    Instructor,
    LandingPageContent,
    PainPoint,
    PricingTier,
    Transformation,
)


class PricingTierInline(admin.TabularInline):
    """Inline admin for pricing tiers."""

    model = PricingTier
    extra = 0
    fields = ("name", "slug", "price", "original_price", "is_active", "display_order")


@admin.register(Cohort)
class CohortAdmin(admin.ModelAdmin):
    """Admin interface for Cohort model."""

    list_display = (
        "name",
        "slug",
        "start_date",
        "end_date",
        "current_enrollments",
        "max_enrollments",
        "is_active",
        "is_featured",
    )
    list_filter = ("is_active", "is_featured", "start_date")
    search_fields = ("name", "slug", "description")
    prepopulated_fields = {"slug": ("name",)}
    ordering = ("-start_date",)

    fieldsets = (
        (None, {"fields": ("name", "slug", "description")}),
        ("Schedule", {"fields": ("start_date", "end_date")}),
        ("Enrollment", {"fields": ("max_enrollments", "current_enrollments")}),
        ("Status", {"fields": ("is_active", "is_featured")}),
        ("Timestamps", {"fields": ("created_at", "updated_at")}),
    )

    readonly_fields = ("created_at", "updated_at")
    inlines = [PricingTierInline]


@admin.register(PricingTier)
class PricingTierAdmin(admin.ModelAdmin):
    """Admin interface for PricingTier model."""

    list_display = (
        "name",
        "cohort",
        "slug",
        "price_display",
        "original_price_display",
        "discount_percentage",
        "is_active",
    )
    list_filter = ("is_active", "slug", "cohort")
    search_fields = ("name", "cohort__name")
    ordering = ("cohort", "display_order")

    fieldsets = (
        (None, {"fields": ("cohort", "name", "slug", "description")}),
        ("Pricing", {"fields": ("price", "original_price")}),
        ("Details", {"fields": ("features", "duration_days")}),
        ("Display", {"fields": ("is_active", "display_order")}),
    )

    @admin.display(description="Price (INR)")
    def price_display(self, obj):
        return f"Rs. {obj.price_inr:,.0f}"

    @admin.display(description="Original (INR)")
    def original_price_display(self, obj):
        if obj.original_price_inr:
            return f"Rs. {obj.original_price_inr:,.0f}"
        return "-"


# =============================================================================
# LANDING PAGE CONTENT ADMIN
# =============================================================================


class HeroStatInline(admin.TabularInline):
    """Inline admin for hero stats."""

    model = HeroStat
    extra = 0
    fields = ("value", "label", "display_order")


class PainPointInline(admin.TabularInline):
    """Inline admin for pain points."""

    model = PainPoint
    extra = 0
    fields = ("title", "description", "display_order")


class TransformationInline(admin.TabularInline):
    """Inline admin for transformations."""

    model = Transformation
    extra = 0
    fields = ("before", "after", "display_order")


class InclusionInline(admin.TabularInline):
    """Inline admin for inclusions."""

    model = Inclusion
    extra = 0
    fields = ("title", "description", "icon", "display_order")


class CurriculumModuleInline(admin.TabularInline):
    """Inline admin for curriculum modules."""

    model = CurriculumModule
    extra = 0
    fields = ("week", "title", "topics", "project", "display_order")


class FAQInline(admin.TabularInline):
    """Inline admin for FAQs."""

    model = FAQ
    extra = 0
    fields = ("question", "answer", "display_order")


@admin.register(LandingPageContent)
class LandingPageContentAdmin(admin.ModelAdmin):
    """Admin interface for LandingPageContent model."""

    list_display = ("cohort", "hero_headline", "has_video", "updated_at")
    list_filter = ("cohort",)
    search_fields = ("cohort__name", "hero_headline", "hero_subheadline")

    fieldsets = (
        (None, {"fields": ("cohort",)}),
        ("Hero Section", {"fields": ("hero_headline", "hero_subheadline", "video_url", "video_thumbnail")}),
        ("Trust Elements", {"fields": ("refund_policy",)}),
        ("Timestamps", {"fields": ("created_at", "updated_at")}),
    )

    readonly_fields = ("created_at", "updated_at")
    inlines = [
        HeroStatInline,
        PainPointInline,
        TransformationInline,
        InclusionInline,
        CurriculumModuleInline,
        FAQInline,
    ]

    @admin.display(description="Has Video", boolean=True)
    def has_video(self, obj):
        return bool(obj.video_url)


@admin.register(Instructor)
class InstructorAdmin(admin.ModelAdmin):
    """Admin interface for Instructor model."""

    list_display = ("name", "title", "landing_content")
    list_filter = ("landing_content__cohort",)
    search_fields = ("name", "title", "bio")

    fieldsets = (
        (None, {"fields": ("landing_content",)}),
        ("Profile", {"fields": ("name", "title", "bio", "photo_url", "linkedin_url")}),
        ("Credentials", {"fields": ("credentials",)}),
    )
