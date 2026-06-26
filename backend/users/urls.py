from django.urls import path
from . import views

urlpatterns = [
    path('signup', views.signup_view, name='signup'),
    path('login', views.login_view, name='login'),
    path('logout', views.logout_view, name='logout'),
    path('refresh', views.refresh_view, name='refresh'),
    path('me', views.me_view, name='me'),
    path('forgot-password', views.forgot_password_view, name='forgot-password'),
    path('reset-password', views.reset_password_view, name='reset-password'),
    path('otp/request', views.request_otp_view, name='request-otp'),
    path('otp/verify', views.verify_otp_view, name='verify-otp'),
]
