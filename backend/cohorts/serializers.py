from rest_framework import serializers
from .models import Cohort, PricingPlan


class CohortSerializer(serializers.ModelSerializer):
    """Cohort serializer with camelCase output."""

    class Meta:
        model = Cohort
        fields = '__all__'

    def to_representation(self, instance):
        return {
            'id': str(instance.id),
            'name': instance.name,
            'slug': instance.slug,
            'description': instance.description,
            'longDescription': instance.long_description,
            'icon': instance.icon,
            'color': instance.color,
            'image': instance.image,
            'duration': instance.duration,
            'level': instance.level,
            'enrolledCount': instance.enrolled_count,
            'startDate': instance.start_date,
            'price': float(instance.price),
            'originalPrice': float(instance.original_price),
            'features': instance.features,
            'curriculum': instance.curriculum,
        }


class PricingPlanSerializer(serializers.ModelSerializer):
    """Pricing plan serializer with camelCase output."""

    class Meta:
        model = PricingPlan
        fields = '__all__'

    def to_representation(self, instance):
        data = {
            'id': instance.plan_id,
            'name': instance.name,
            'badge': instance.badge,
            'gstRate': float(instance.gst_rate),
            'total': float(instance.total),
            'description': instance.description,
            'highlight': instance.highlight,
        }
        # Include optional fields only if they have values
        if instance.original_price is not None:
            data['originalPrice'] = float(instance.original_price)
        if instance.price is not None:
            data['price'] = float(instance.price)
        if instance.price_per_month is not None:
            data['pricePerMonth'] = float(instance.price_per_month)
        return data
