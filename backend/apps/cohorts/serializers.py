"""
Serializers for cohorts app.
"""

from rest_framework import serializers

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


# =============================================================================
# LANDING PAGE CONTENT SERIALIZERS
# =============================================================================


class HeroStatSerializer(serializers.ModelSerializer):
    """Serializer for HeroStat model."""

    class Meta:
        model = HeroStat
        fields = ("id", "value", "label", "display_order")


class PainPointSerializer(serializers.ModelSerializer):
    """Serializer for PainPoint model."""

    class Meta:
        model = PainPoint
        fields = ("id", "title", "description", "display_order")


class TransformationSerializer(serializers.ModelSerializer):
    """Serializer for Transformation model."""

    class Meta:
        model = Transformation
        fields = ("id", "before", "after", "display_order")


class InclusionSerializer(serializers.ModelSerializer):
    """Serializer for Inclusion model."""

    class Meta:
        model = Inclusion
        fields = ("id", "title", "description", "icon", "display_order")


class CurriculumModuleSerializer(serializers.ModelSerializer):
    """Serializer for CurriculumModule model."""

    class Meta:
        model = CurriculumModule
        fields = ("id", "week", "title", "topics", "project", "display_order")


class FAQSerializer(serializers.ModelSerializer):
    """Serializer for FAQ model."""

    class Meta:
        model = FAQ
        fields = ("id", "question", "answer", "display_order")


class InstructorSerializer(serializers.ModelSerializer):
    """Serializer for Instructor model."""

    class Meta:
        model = Instructor
        fields = ("id", "name", "title", "bio", "photo_url", "linkedin_url", "credentials")


class LandingPageContentSerializer(serializers.ModelSerializer):
    """Serializer for LandingPageContent with all related content."""

    stats = HeroStatSerializer(many=True, read_only=True)
    pain_points = PainPointSerializer(many=True, read_only=True)
    transformations = TransformationSerializer(many=True, read_only=True)
    inclusions = InclusionSerializer(many=True, read_only=True)
    curriculum_modules = CurriculumModuleSerializer(many=True, read_only=True)
    faqs = FAQSerializer(many=True, read_only=True)
    instructor = InstructorSerializer(read_only=True)

    class Meta:
        model = LandingPageContent
        fields = (
            "id",
            "hero_headline",
            "hero_subheadline",
            "video_url",
            "video_thumbnail",
            "refund_policy",
            "stats",
            "pain_points",
            "transformations",
            "inclusions",
            "curriculum_modules",
            "faqs",
            "instructor",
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
    """Serializer for cohort detail with pricing tiers and landing content."""

    pricing_tiers = PricingTierSerializer(many=True, read_only=True)
    landing_content = LandingPageContentSerializer(read_only=True)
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
            "landing_content",
        )
