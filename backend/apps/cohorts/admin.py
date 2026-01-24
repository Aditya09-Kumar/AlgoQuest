"""
Admin configuration for cohorts app.
"""

from django.contrib import admin

from .models import Cohort, PricingTier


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
