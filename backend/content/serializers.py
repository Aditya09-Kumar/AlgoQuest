from rest_framework import serializers
from .models import (
    LandingPageConfig,
    CompanyLogo,
    Instructor,
    Testimonial,
    SalaryReveal,
    Bonus,
    FAQ,
)


class CompanyLogoSerializer(serializers.ModelSerializer):
    class Meta:
        model = CompanyLogo
        fields = ['id', 'name', 'logo_url', 'website_url']

    def to_representation(self, instance):
        """Transform to frontend expected format."""
        return {
            'name': instance.name,
            'logo': instance.logo_url,
        }


class InstructorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Instructor
        fields = [
            'id', 'name', 'role', 'bio', 'image_url',
            'credentials', 'twitter_url', 'linkedin_url', 'youtube_url'
        ]

    def to_representation(self, instance):
        """Transform to frontend expected format."""
        return {
            'name': instance.name,
            'role': instance.role,
            'bio': instance.bio,
            'image': instance.image_url,
            'credentials': instance.credentials,
            'social': {
                'twitter': instance.twitter_url or None,
                'linkedin': instance.linkedin_url or None,
                'youtube': instance.youtube_url or None,
            },
        }


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = [
            'id', 'name', 'role', 'company', 'previous_role',
            'image_url', 'content', 'rating', 'salary_before',
            'salary_after', 'category', 'testimonial_type',
            'is_featured', 'video_url', 'linkedin_url'
        ]

    def to_representation(self, instance):
        """Transform to frontend expected format."""
        return {
            'id': instance.id,
            'name': instance.name,
            'role': instance.role,
            'company': instance.company,
            'previousRole': instance.previous_role,
            'image': instance.image_url,
            'content': instance.content,
            'rating': instance.rating,
            'salaryBefore': instance.salary_before,
            'salaryAfter': instance.salary_after,
            'videoUrl': instance.video_url or None,
            'linkedinUrl': instance.linkedin_url or None,
            'featured': instance.is_featured,
            'type': instance.testimonial_type,
        }


class SalaryRevealSerializer(serializers.ModelSerializer):
    class Meta:
        model = SalaryReveal
        fields = [
            'id', 'name', 'image_url', 'previous_company',
            'current_company', 'salary_before', 'salary_after',
            'percent_increase', 'timeline'
        ]

    def to_representation(self, instance):
        """Transform to frontend expected format."""
        return {
            'name': instance.name,
            'image': instance.image_url,
            'previousCompany': instance.previous_company,
            'currentCompany': instance.current_company,
            'salaryBefore': instance.salary_before,
            'salaryAfter': instance.salary_after,
            'percentIncrease': instance.percent_increase,
            'timeline': instance.timeline,
        }


class BonusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bonus
        fields = ['id', 'title', 'description', 'value', 'features', 'icon_name']

    def to_representation(self, instance):
        """Transform to frontend expected format."""
        return {
            'title': instance.title,
            'description': instance.description,
            'value': instance.value,
            'features': instance.features,
            'iconName': instance.icon_name,
        }


class FAQSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQ
        fields = ['id', 'question', 'answer']

    def to_representation(self, instance):
        """Transform to frontend expected format."""
        return {
            'question': instance.question,
            'answer': instance.answer,
        }


class LandingPageConfigSerializer(serializers.ModelSerializer):
    class Meta:
        model = LandingPageConfig
        fields = '__all__'
