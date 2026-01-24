"""
Admin configuration for payments app.
"""

from django.contrib import admin

from .models import Order


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    """Admin interface for Order model."""

    list_display = (
        "razorpay_order_id",
        "user",
        "application",
        "amount_display",
        "status",
        "payment_method",
        "created_at",
        "paid_at",
    )
    list_filter = ("status", "payment_method", "created_at")
    search_fields = (
        "razorpay_order_id",
        "razorpay_payment_id",
        "user__email",
        "user__full_name",
    )
    ordering = ("-created_at",)

    fieldsets = (
        (None, {"fields": ("user", "application")}),
        (
            "Razorpay",
            {
                "fields": (
                    "razorpay_order_id",
                    "razorpay_payment_id",
                    "razorpay_signature",
                )
            },
        ),
        ("Amount", {"fields": ("amount", "currency")}),
        ("Status", {"fields": ("status", "payment_method", "failure_reason")}),
        ("Timestamps", {"fields": ("created_at", "paid_at", "failed_at")}),
    )

    readonly_fields = ("created_at", "paid_at", "failed_at")
    raw_id_fields = ("user", "application")

    @admin.display(description="Amount (INR)")
    def amount_display(self, obj):
        return f"Rs. {obj.amount_inr:,.0f}"
