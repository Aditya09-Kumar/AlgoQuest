from django.urls import path
from . import views

urlpatterns = [
    path('/log', views.log_event, name='log-security-event'),
    path('/events', views.list_events, name='list-security-events'),
]
