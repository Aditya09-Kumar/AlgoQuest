import uuid
import hmac
import hashlib

from django.conf import settings
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from analytics import events, track
from .serializers import CreateOrderSerializer, VerifyPaymentSerializer

# Client stays None if razorpay is unavailable or unconfigured
try:
    import razorpay
    razorpay_client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))
except Exception:
    razorpay_client = None


@api_view(['POST'])
@permission_classes([AllowAny])
def create_order(request):
    """Create a Razorpay order."""
    serializer = CreateOrderSerializer(data=request.data)
    if serializer.is_valid():
        amount = int(serializer.validated_data['amount'] * 100)  # Convert to paise
        application_id = str(uuid.uuid4())

        # Use authenticated user's data if available, otherwise use request data
        if request.user.is_authenticated:
            name = request.user.first_name or request.user.username
            email = request.user.email
            phone = request.user.phone or ''
        else:
            name = serializer.validated_data.get('name', '')
            email = serializer.validated_data.get('email', '')
            phone = serializer.validated_data.get('phone', '')

        if razorpay_client is None:
            return Response(
                {'error': 'Payment service not configured'},
                status=status.HTTP_503_SERVICE_UNAVAILABLE
            )

        try:
            # Create real Razorpay order
            order = razorpay_client.order.create({
                'amount': amount,
                'currency': 'INR',
                'receipt': application_id,
                'notes': {
                    'name': name,
                    'email': email,
                    'phone': phone,
                    'cohortId': serializer.validated_data['cohortId'],
                    'paymentPlan': serializer.validated_data['paymentPlan'],
                }
            })

            track(
                events.PAYMENT_ORDER_CREATED,
                user=request.user if request.user.is_authenticated else None,
                request=request,
                properties={
                    'order_id': order['id'],
                    'amount': order['amount'] / 100,
                    'currency': order['currency'],
                    'cohort_id': serializer.validated_data['cohortId'],
                    'payment_plan': serializer.validated_data['paymentPlan'],
                },
            )
            return Response({
                'orderId': order['id'],
                'amount': order['amount'],
                'currency': order['currency'],
                'applicationId': application_id,
            })
        except Exception as e:
            track(events.PAYMENT_ORDER_FAILED, request=request, properties={'cohort_id': serializer.validated_data['cohortId'], 'error_type': type(e).__name__})
            return Response(
                {'error': str(e)},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

    return Response({'error': serializer.errors}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def verify_payment(request):
    """Verify Razorpay payment signature."""
    serializer = VerifyPaymentSerializer(data=request.data)
    if serializer.is_valid():
        order_id = serializer.validated_data['razorpay_order_id']
        payment_id = serializer.validated_data['razorpay_payment_id']
        signature = serializer.validated_data['razorpay_signature']

        # Verify payment signature
        try:
            body = f"{order_id}|{payment_id}"
            expected_signature = hmac.new(
                settings.RAZORPAY_KEY_SECRET.encode(),
                body.encode(),
                hashlib.sha256
            ).hexdigest()

            if hmac.compare_digest(expected_signature, signature):
                track(events.PAYMENT_VERIFIED, request=request, properties={'order_id': order_id, 'payment_id': payment_id})
                return Response({
                    'success': True,
                    'message': 'Payment verified successfully',
                    'paymentId': payment_id,
                })
            else:
                track(events.PAYMENT_VERIFICATION_FAILED, request=request, properties={'order_id': order_id, 'reason': 'invalid_signature'})
                return Response({
                    'success': False,
                    'message': 'Invalid payment signature',
                }, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({
                'success': False,
                'message': str(e),
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

    return Response({'error': serializer.errors}, status=status.HTTP_400_BAD_REQUEST)
