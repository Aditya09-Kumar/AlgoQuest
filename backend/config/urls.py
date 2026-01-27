"""
URL configuration for config project.
"""
from django.contrib import admin
from django.urls import path, include
from payments import views as payments_views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('users.urls')),
    path('api/cohorts', include('cohorts.urls')),
    path('api/enrollments', include('enrollments.urls')),
    path('api/content/landing', include('content.urls')),
    # Payment routes
    path('api/order', payments_views.create_order, name='create-order'),
    path('api/payment/verify', payments_views.verify_payment, name='verify-payment'),
]
