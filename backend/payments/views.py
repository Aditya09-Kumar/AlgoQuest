import uuid
import hmac
import hashlib

from django.conf import settings
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .serializers import CreateOrderSerializer, VerifyPaymentSerializer

# Import razorpay only if configured
try:
    import razorpay
    razorpay_client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))
except Exception:
    razorpay_client = None


@api_view(['POST'])
@permission_classes([AllowAny])
def create_order(request):
    """Create a Razorpay order or return demo order."""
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

        # Check if we're in demo mode (no real Razorpay keys)
        if settings.RAZORPAY_KEY_ID.startswith('rzp_test_demo') or razorpay_client is None:
            # Demo mode - return a mock order
            return Response({
                'orderId': f'order_demo_{uuid.uuid4().hex[:16]}',
                'amount': amount,
                'currency': 'INR',
                'applicationId': application_id,
                'demoMode': True,
            })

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

            return Response({
                'orderId': order['id'],
                'amount': order['amount'],
                'currency': order['currency'],
                'applicationId': application_id,
                'demoMode': False,
            })
        except Exception as e:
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

        # Check if demo mode
        if order_id.startswith('order_demo_'):
            return Response({
                'success': True,
                'message': 'Demo payment verified successfully',
                'paymentId': payment_id,
            })

        # Verify real payment
        try:
            body = f"{order_id}|{payment_id}"
            expected_signature = hmac.new(
                settings.RAZORPAY_KEY_SECRET.encode(),
                body.encode(),
                hashlib.sha256
            ).hexdigest()

            if hmac.compare_digest(expected_signature, signature):
                return Response({
                    'success': True,
                    'message': 'Payment verified successfully',
                    'paymentId': payment_id,
                })
            else:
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
