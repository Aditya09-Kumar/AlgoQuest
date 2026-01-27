from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import Cohort, PricingPlan
from .serializers import CohortSerializer, PricingPlanSerializer


@api_view(['GET'])
@permission_classes([AllowAny])
def cohorts_list(request):
    """List all active cohorts with pricing plans."""
    cohorts = Cohort.objects.filter(is_active=True)
    pricing_plans = PricingPlan.objects.all()

    return Response({
        'cohorts': CohortSerializer(cohorts, many=True).data,
        'pricingPlans': PricingPlanSerializer(pricing_plans, many=True).data,
    })


@api_view(['GET'])
@permission_classes([AllowAny])
def cohort_detail(request, slug):
    """Get cohort details by slug."""
    try:
        cohort = Cohort.objects.get(slug=slug, is_active=True)
        pricing_plans = PricingPlan.objects.all()

        return Response({
            'cohort': CohortSerializer(cohort).data,
            'pricingPlans': PricingPlanSerializer(pricing_plans, many=True).data,
        })
    except Cohort.DoesNotExist:
        return Response(
            {'error': 'Cohort not found'},
            status=status.HTTP_404_NOT_FOUND
        )
