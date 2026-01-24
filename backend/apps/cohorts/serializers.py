"""
Serializers for cohorts app.
"""

from rest_framework import serializers

from .models import Cohort, PricingTier


class PricingTierSerializer(serializers.ModelSerializer):
    """Serializer for PricingTier model."""

    price_inr = serializers.FloatField(read_only=True)
    original_price_inr = serializers.FloatField(read_only=True)
    discount_percentage = serializers.IntegerField(read_only=True)

    class Meta:
        model = PricingTier
        fields = (
            "id",
            "name",
            "slug",
            "description",
            "price",
            "price_inr",
            "original_price",
            "original_price_inr",
            "discount_percentage",
            "features",
            "duration_days",
            "is_active",
            "display_order",
        )


class CohortListSerializer(serializers.ModelSerializer):
    """Serializer for listing cohorts."""

    spots_remaining = serializers.IntegerField(read_only=True)
    is_full = serializers.BooleanField(read_only=True)

    class Meta:
        model = Cohort
        fields = (
            "id",
            "name",
            "slug",
            "description",
            "start_date",
            "end_date",
            "max_enrollments",
            "current_enrollments",
            "spots_remaining",
            "is_full",
            "is_active",
            "is_featured",
        )


class CohortDetailSerializer(serializers.ModelSerializer):
    """Serializer for cohort detail with pricing tiers."""

    pricing_tiers = PricingTierSerializer(many=True, read_only=True)
    spots_remaining = serializers.IntegerField(read_only=True)
    is_full = serializers.BooleanField(read_only=True)

    class Meta:
        model = Cohort
        fields = (
            "id",
            "name",
            "slug",
            "description",
            "start_date",
            "end_date",
            "max_enrollments",
            "current_enrollments",
            "spots_remaining",
            "is_full",
            "is_active",
            "is_featured",
            "pricing_tiers",
        )
