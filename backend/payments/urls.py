from django.urls import path
from . import views

urlpatterns = [
    path('order/', views.create_order, name='create-order'),
    path('verify/', views.verify_payment, name='verify-payment'),
]
