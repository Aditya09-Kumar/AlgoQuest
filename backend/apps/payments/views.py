"""
API views for payments app.
"""

from django.conf import settings
from django.db import transaction
from django.utils import timezone
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.applications.models import Application, Enrollment

from .models import Order
from .razorpay_service import razorpay_service
from .serializers import (
    CreateOrderSerializer,
    OrderSerializer,
    PaymentFailedSerializer,
    VerifyPaymentSerializer,
)


class OrderListView(generics.ListAPIView):
    """
    List user's orders (order history).

    GET /api/payments/orders/
    """

    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).select_related(
            "application__cohort", "application__pricing_tier"
        )


class CreateOrderView(APIView):
    """
    Create a Razorpay order for an application.

    POST /api/payments/create-order/
    """

    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = CreateOrderSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        application_id = serializer.validated_data["application_id"]

        # Get the application
        try:
            application = Application.objects.select_related(
                "cohort", "pricing_tier"
            ).get(id=application_id, user=request.user)
        except Application.DoesNotExist:
            return Response(
                {"detail": "Application not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        # Check if already enrolled
        if Enrollment.objects.filter(
            user=request.user, cohort=application.cohort
        ).exists():
            return Response(
                {"detail": "You are already enrolled in this cohort."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Check for existing pending order
        existing_order = Order.objects.filter(
            application=application, status=Order.Status.CREATED
        ).first()

        if existing_order:
            return Response(
                {
                    "order_id": existing_order.razorpay_order_id,
                    "amount": existing_order.amount,
                    "currency": existing_order.currency,
                    "key_id": settings.RAZORPAY_KEY_ID,
                    "is_demo": razorpay_service.is_demo_mode,
                }
            )

        # Create Razorpay order
        amount = application.pricing_tier.price
        notes = {
            "application_id": str(application.id),
            "user_email": request.user.email,
            "cohort": application.cohort.name,
            "pricing_tier": application.pricing_tier.name,
        }

        razorpay_order = razorpay_service.create_order(
            amount=amount,
            currency="INR",
            notes=notes,
        )

        # Create order record
        order = Order.objects.create(
            user=request.user,
            application=application,
            razorpay_order_id=razorpay_order["id"],
            amount=amount,
            currency="INR",
        )

        return Response(
            {
                "order_id": order.razorpay_order_id,
                "amount": order.amount,
                "currency": order.currency,
                "key_id": settings.RAZORPAY_KEY_ID,
                "is_demo": razorpay_service.is_demo_mode,
            },
            status=status.HTTP_201_CREATED,
        )


class VerifyPaymentView(APIView):
    """
    Verify Razorpay payment and complete enrollment.

    POST /api/payments/verify/
    """

    permission_classes = [IsAuthenticated]

    @transaction.atomic
    def post(self, request):
        serializer = VerifyPaymentSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        razorpay_order_id = serializer.validated_data["razorpay_order_id"]
        razorpay_payment_id = serializer.validated_data["razorpay_payment_id"]
        razorpay_signature = serializer.validated_data["razorpay_signature"]

        # Get the order
        try:
            order = Order.objects.select_related("application__cohort").get(
                razorpay_order_id=razorpay_order_id, user=request.user
            )
        except Order.DoesNotExist:
            return Response(
                {"detail": "Order not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        if order.status == Order.Status.PAID:
            return Response({"detail": "Payment already verified."})

        # Verify signature
        is_valid = razorpay_service.verify_payment_signature(
            razorpay_order_id, razorpay_payment_id, razorpay_signature
        )

        if not is_valid:
            return Response(
                {"detail": "Invalid payment signature."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Update order
        order.razorpay_payment_id = razorpay_payment_id
        order.razorpay_signature = razorpay_signature
        order.status = Order.Status.PAID
        order.paid_at = timezone.now()

        # Get payment method if available
        if not razorpay_service.is_demo_mode:
            try:
                payment = razorpay_service.fetch_payment(razorpay_payment_id)
                order.payment_method = payment.get("method", "other")
            except Exception:
                order.payment_method = Order.PaymentMethod.OTHER
        else:
            order.payment_method = Order.PaymentMethod.OTHER

        order.save()

        # Update application status
        application = order.application
        application.status = Application.Status.ENROLLED
        application.save()

        # Create enrollment
        Enrollment.objects.create(
            user=request.user,
            cohort=application.cohort,
            order=order,
        )

        # Update cohort enrollment count
        cohort = application.cohort
        cohort.current_enrollments += 1
        cohort.save()

        return Response({"detail": "Payment verified successfully."})


class PaymentFailedView(APIView):
    """
    Record a failed payment attempt.

    POST /api/payments/failed/
    """

    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = PaymentFailedSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        razorpay_order_id = serializer.validated_data["razorpay_order_id"]
        reason = serializer.validated_data.get("reason", "")

        try:
            order = Order.objects.get(
                razorpay_order_id=razorpay_order_id, user=request.user
            )
        except Order.DoesNotExist:
            return Response(
                {"detail": "Order not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        order.status = Order.Status.FAILED
        order.failed_at = timezone.now()
        order.failure_reason = reason
        order.save()

        return Response({"detail": "Payment failure recorded."})
