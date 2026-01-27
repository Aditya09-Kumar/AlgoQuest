from django.urls import path, re_path
from . import views

urlpatterns = [
    path('', views.enrollments_view, name='enrollments'),
    re_path(r'^/check/?$', views.enrollment_check, name='enrollment-check'),
]
