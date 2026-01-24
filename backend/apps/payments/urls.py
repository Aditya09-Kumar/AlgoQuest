"""
URL patterns for payments app.
"""

from django.urls import path

from .views import CreateOrderView, OrderListView, PaymentFailedView, VerifyPaymentView

app_name = "payments"

urlpatterns = [
    path("orders/", OrderListView.as_view(), name="orders"),
    path("create-order/", CreateOrderView.as_view(), name="create_order"),
    path("verify/", VerifyPaymentView.as_view(), name="verify"),
    path("failed/", PaymentFailedView.as_view(), name="failed"),
]
