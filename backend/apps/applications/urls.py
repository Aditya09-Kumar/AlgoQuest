"""
URL patterns for applications app.
"""

from django.urls import path

from .views import ApplicationDetailView, ApplicationListCreateView, EnrollmentListView

app_name = "applications"

urlpatterns = [
    path("", ApplicationListCreateView.as_view(), name="list_create"),
    path("<uuid:pk>/", ApplicationDetailView.as_view(), name="detail"),
    path("enrollments/", EnrollmentListView.as_view(), name="enrollments"),
]
