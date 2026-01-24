"""
Serializers for payments app.
"""

from rest_framework import serializers

from .models import Order


class OrderSerializer(serializers.ModelSerializer):
    """Serializer for Order model."""

    amount_inr = serializers.FloatField(read_only=True)
    status_display = serializers.CharField(source="get_status_display", read_only=True)
    cohort_name = serializers.CharField(source="application.cohort.name", read_only=True)
    pricing_tier_name = serializers.CharField(
        source="application.pricing_tier.name", read_only=True
    )

    class Meta:
        model = Order
        fields = (
            "id",
            "razorpay_order_id",
            "razorpay_payment_id",
            "amount",
            "amount_inr",
            "currency",
            "status",
            "status_display",
            "payment_method",
            "cohort_name",
            "pricing_tier_name",
            "created_at",
            "paid_at",
        )


class CreateOrderSerializer(serializers.Serializer):
    """Serializer for creating a Razorpay order."""

    application_id = serializers.UUIDField()


class VerifyPaymentSerializer(serializers.Serializer):
    """Serializer for verifying Razorpay payment."""

    razorpay_order_id = serializers.CharField()
    razorpay_payment_id = serializers.CharField()
    razorpay_signature = serializers.CharField()


class PaymentFailedSerializer(serializers.Serializer):
    """Serializer for recording failed payment."""

    razorpay_order_id = serializers.CharField()
    reason = serializers.CharField(required=False, allow_blank=True)
