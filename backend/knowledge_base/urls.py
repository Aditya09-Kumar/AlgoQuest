from django.urls import path
from . import views

urlpatterns = [
    path('/<str:cohort_slug>', views.knowledge_base_detail, name='knowledge-base-detail'),
]
