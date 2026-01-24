"""
Admin configuration for applications app.
"""

from django.contrib import admin

from .models import Application, Enrollment


@admin.register(Application)
class ApplicationAdmin(admin.ModelAdmin):
    """Admin interface for Application model."""

    list_display = (
        "user",
        "cohort",
        "pricing_tier",
        "experience_level",
        "status",
        "created_at",
    )
    list_filter = ("status", "experience_level", "cohort", "pricing_tier")
    search_fields = ("user__email", "user__full_name", "cohort__name")
    ordering = ("-created_at",)

    fieldsets = (
        (None, {"fields": ("user", "cohort", "pricing_tier")}),
        ("Details", {"fields": ("experience_level", "current_occupation", "motivation")}),
        ("Status", {"fields": ("status",)}),
        ("Timestamps", {"fields": ("created_at", "updated_at")}),
    )

    readonly_fields = ("created_at", "updated_at")
    raw_id_fields = ("user",)


@admin.register(Enrollment)
class EnrollmentAdmin(admin.ModelAdmin):
    """Admin interface for Enrollment model."""

    list_display = ("user", "cohort", "order", "status", "enrolled_at", "completed_at")
    list_filter = ("status", "cohort")
    search_fields = ("user__email", "user__full_name", "cohort__name")
    ordering = ("-enrolled_at",)

    fieldsets = (
        (None, {"fields": ("user", "cohort", "order")}),
        ("Status", {"fields": ("status", "completed_at")}),
        ("Timestamps", {"fields": ("enrolled_at",)}),
    )

    readonly_fields = ("enrolled_at",)
    raw_id_fields = ("user", "order")
