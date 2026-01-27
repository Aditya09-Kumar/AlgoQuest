from django.urls import path
from . import views

urlpatterns = [
    path('', views.landing_page_content, name='landing-page-content'),
]
