from django.urls import path
from . import views

urlpatterns = [
    path('/<slug:cohort_slug>', views.admin_curriculum_detail, name='admin-curriculum-detail'),
]
