from django.urls import path
from . import views

urlpatterns = [
    path('', views.cohorts_list, name='cohorts-list'),
    path('/<slug:slug>', views.cohort_detail, name='cohort-detail'),
]
