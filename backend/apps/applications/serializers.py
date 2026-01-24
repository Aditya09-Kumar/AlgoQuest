"""
Serializers for applications app.
"""

from rest_framework import serializers

from apps.cohorts.serializers import CohortListSerializer, PricingTierSerializer
from apps.users.serializers import UserSerializer

from .models import Application, Enrollment


class ApplicationSerializer(serializers.ModelSerializer):
    """Serializer for Application model."""

    user = UserSerializer(read_only=True)
    cohort = CohortListSerializer(read_only=True)
    pricing_tier = PricingTierSerializer(read_only=True)
    experience_level_display = serializers.CharField(
        source="get_experience_level_display", read_only=True
    )
    status_display = serializers.CharField(source="get_status_display", read_only=True)

    class Meta:
        model = Application
        fields = (
            "id",
            "user",
            "cohort",
            "pricing_tier",
            "experience_level",
            "experience_level_display",
            "current_occupation",
            "motivation",
            "status",
            "status_display",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("id", "user", "status", "created_at", "updated_at")


class ApplicationCreateSerializer(serializers.ModelSerializer):
    """Serializer for creating an application."""

    cohort_slug = serializers.SlugField(write_only=True)
    pricing_tier_slug = serializers.SlugField(write_only=True)

    class Meta:
        model = Application
        fields = (
            "cohort_slug",
            "pricing_tier_slug",
            "experience_level",
            "current_occupation",
            "motivation",
        )

    def validate(self, attrs):
        from apps.cohorts.models import Cohort, PricingTier

        cohort_slug = attrs.pop("cohort_slug")
        pricing_tier_slug = attrs.pop("pricing_tier_slug")

        try:
            cohort = Cohort.objects.get(slug=cohort_slug, is_active=True)
        except Cohort.DoesNotExist:
            raise serializers.ValidationError({"cohort_slug": "Cohort not found."})

        if cohort.is_full:
            raise serializers.ValidationError({"cohort_slug": "This cohort is full."})

        try:
            pricing_tier = PricingTier.objects.get(
                cohort=cohort, slug=pricing_tier_slug, is_active=True
            )
        except PricingTier.DoesNotExist:
            raise serializers.ValidationError(
                {"pricing_tier_slug": "Pricing tier not found."}
            )

        attrs["cohort"] = cohort
        attrs["pricing_tier"] = pricing_tier
        return attrs

    def create(self, validated_data):
        user = self.context["request"].user
        validated_data["user"] = user
        return super().create(validated_data)


class EnrollmentSerializer(serializers.ModelSerializer):
    """Serializer for Enrollment model."""

    user = UserSerializer(read_only=True)
    cohort = CohortListSerializer(read_only=True)
    status_display = serializers.CharField(source="get_status_display", read_only=True)

    class Meta:
        model = Enrollment
        fields = (
            "id",
            "user",
            "cohort",
            "status",
            "status_display",
            "enrolled_at",
            "completed_at",
        )
