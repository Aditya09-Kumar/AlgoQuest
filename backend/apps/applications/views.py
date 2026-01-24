"""
API views for applications app.
"""

from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Application, Enrollment
from .serializers import (
    ApplicationCreateSerializer,
    ApplicationSerializer,
    EnrollmentSerializer,
)


class ApplicationListCreateView(generics.ListCreateAPIView):
    """
    List user's applications or create a new application.

    GET /api/applications/
    POST /api/applications/
    """

    permission_classes = [IsAuthenticated]

    def get_serializer_class(self):
        if self.request.method == "POST":
            return ApplicationCreateSerializer
        return ApplicationSerializer

    def get_queryset(self):
        return Application.objects.filter(user=self.request.user).select_related(
            "cohort", "pricing_tier"
        )

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        # Check if user already has an application for this cohort
        cohort = serializer.validated_data["cohort"]
        if Application.objects.filter(user=request.user, cohort=cohort).exists():
            return Response(
                {"detail": "You already have an application for this cohort."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        application = serializer.save()
        return Response(
            ApplicationSerializer(application).data,
            status=status.HTTP_201_CREATED,
        )


class ApplicationDetailView(generics.RetrieveAPIView):
    """
    Get application details.

    GET /api/applications/{id}/
    """

    serializer_class = ApplicationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Application.objects.filter(user=self.request.user).select_related(
            "cohort", "pricing_tier"
        )


class EnrollmentListView(generics.ListAPIView):
    """
    List user's enrollments (purchased courses).

    GET /api/applications/enrollments/
    """

    serializer_class = EnrollmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Enrollment.objects.filter(user=self.request.user).select_related(
            "cohort", "order"
        )
