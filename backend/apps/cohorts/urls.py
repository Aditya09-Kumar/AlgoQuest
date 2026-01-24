"""
URL patterns for cohorts app.
"""

from django.urls import path

from .views import CohortDetailView, CohortListView, FeaturedCohortView

app_name = "cohorts"

urlpatterns = [
    path("", CohortListView.as_view(), name="list"),
    path("featured/", FeaturedCohortView.as_view(), name="featured"),
    path("<slug:slug>/", CohortDetailView.as_view(), name="detail"),
]
