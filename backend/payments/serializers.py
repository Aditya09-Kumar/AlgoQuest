from rest_framework import serializers


class CreateOrderSerializer(serializers.Serializer):
    """Serializer for creating payment orders."""
    # User info - optional if authenticated (will use user's stored data)
    name = serializers.CharField(max_length=150, allow_blank=True, required=False)
    email = serializers.EmailField(allow_blank=True, required=False)
    phone = serializers.CharField(max_length=15, allow_blank=True, required=False)
    # Required fields
    cohortId = serializers.CharField()
    paymentPlan = serializers.CharField()
    amount = serializers.DecimalField(max_digits=10, decimal_places=2)


class VerifyPaymentSerializer(serializers.Serializer):
    """Serializer for verifying payments."""
    razorpay_order_id = serializers.CharField()
    razorpay_payment_id = serializers.CharField()
    razorpay_signature = serializers.CharField()
    applicationId = serializers.CharField()
