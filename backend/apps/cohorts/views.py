"""
API views for cohorts app.
"""

from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import Cohort
from .serializers import CohortDetailSerializer, CohortListSerializer


class CohortListView(generics.ListAPIView):
    """
    List all active cohorts.

    GET /api/cohorts/
    """

    serializer_class = CohortListSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Cohort.objects.filter(is_active=True)

        # Filter by featured
        featured = self.request.query_params.get("featured")
        if featured == "true":
            queryset = queryset.filter(is_featured=True)

        return queryset


class CohortDetailView(generics.RetrieveAPIView):
    """
    Get cohort details with pricing tiers.

    GET /api/cohorts/{slug}/
    """

    serializer_class = CohortDetailSerializer
    permission_classes = [AllowAny]
    lookup_field = "slug"

    def get_queryset(self):
        return Cohort.objects.filter(is_active=True).prefetch_related("pricing_tiers")


class FeaturedCohortView(generics.RetrieveAPIView):
    """
    Get the featured cohort for the landing page.

    GET /api/cohorts/featured/
    """

    serializer_class = CohortDetailSerializer
    permission_classes = [AllowAny]

    def get_object(self):
        return (
            Cohort.objects.filter(is_active=True, is_featured=True)
            .prefetch_related("pricing_tiers")
            .first()
        )
