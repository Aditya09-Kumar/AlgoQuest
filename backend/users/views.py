import logging
import uuid

from django.conf import settings
from django.contrib.auth import authenticate, get_user_model
from django.core.mail import send_mail
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken

from .models import PasswordResetToken, LoginAttempt, MAX_LOGIN_ATTEMPTS
from .serializers import UserSerializer, SignupSerializer, LoginSerializer

logger = logging.getLogger(__name__)

User = get_user_model()


@api_view(['POST'])
@permission_classes([AllowAny])
def signup_view(request):
    """Register a new user and return JWT token."""
    serializer = SignupSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        refresh = RefreshToken.for_user(user)
        return Response({
            'user': UserSerializer(user).data,
            'token': str(refresh.access_token),
        }, status=status.HTTP_201_CREATED)
    return Response({'error': serializer.errors}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    """Login and return JWT token. Locks account after 5 failed attempts for 24 hours."""
    serializer = LoginSerializer(data=request.data)
    if not serializer.is_valid():
        return Response({'error': serializer.errors}, status=status.HTTP_400_BAD_REQUEST)

    email = serializer.validated_data['email'].lower()
    password = serializer.validated_data['password']

    attempt_record, _ = LoginAttempt.objects.get_or_create(email=email)

    if attempt_record.is_locked():
        locked_until = attempt_record.locked_until.strftime('%Y-%m-%d %H:%M UTC')
        return Response(
            {
                'error': (
                    'Account locked due to too many failed login attempts. '
                    f'Access is restricted until {locked_until}. '
                    'Please contact the team to unlock your account.'
                ),
                'locked': True,
                'locked_until': attempt_record.locked_until,
            },
            status=status.HTTP_429_TOO_MANY_REQUESTS,
        )

    user = authenticate(username=email, password=password)
    if user is None:
        try:
            user_obj = User.objects.get(email=email)
            user = authenticate(username=user_obj.username, password=password)
        except User.DoesNotExist:
            pass

    if user is not None:
        attempt_record.reset()
        refresh = RefreshToken.for_user(user)
        return Response({
            'user': UserSerializer(user).data,
            'token': str(refresh.access_token),
        })

    attempt_record.record_failure()

    if attempt_record.is_locked():
        locked_until = attempt_record.locked_until.strftime('%Y-%m-%d %H:%M UTC')
        return Response(
            {
                'error': (
                    'Account locked after too many failed login attempts. '
                    f'Access is restricted until {locked_until}. '
                    'Please contact the team to unlock your account.'
                ),
                'locked': True,
                'locked_until': attempt_record.locked_until,
            },
            status=status.HTTP_429_TOO_MANY_REQUESTS,
        )

    remaining = MAX_LOGIN_ATTEMPTS - attempt_record.attempts
    return Response(
        {'error': f'Invalid email or password. {remaining} attempt(s) remaining before account lockout.'},
        status=status.HTTP_401_UNAUTHORIZED,
    )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout_view(request):
    """Logout the user (client should remove token)."""
    # JWT tokens are stateless, so we just return success
    # In production, you might want to blacklist the token
    return Response({'success': True})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me_view(request):
    """Get current authenticated user."""
    return Response({'user': UserSerializer(request.user).data})


@api_view(['POST'])
@permission_classes([AllowAny])
def forgot_password_view(request):
    email = request.data.get('email', '').strip()
    _SAFE_RESPONSE = Response(
        {'message': 'If an account with that email exists, a reset link has been sent.'}
    )

    if not email:
        return _SAFE_RESPONSE

    user = User.objects.filter(email=email).first()
    if user is None:
        return _SAFE_RESPONSE

    # Invalidate existing unused tokens
    PasswordResetToken.objects.filter(user=user, used=False).delete()

    reset_token = PasswordResetToken.objects.create(user=user)
    reset_url = f"{settings.FRONTEND_URL}/reset-password?token={reset_token.token}"
    first_name = user.first_name or user.email.split('@')[0]

    plain_body = (
        f"Hi {first_name},\n\n"
        f"Click this link to reset your password (valid for 1 hour):\n\n"
        f"{reset_url}\n\n"
        f"If you did not request this, ignore this email."
    )

    html_body = f"""<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#0f0f0f;font-family:Arial,sans-serif;color:#e5e5e5;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr><td align="center" style="padding:40px 16px;">
      <table width="480" cellpadding="0" cellspacing="0" style="background:#1a1a1a;border-radius:12px;overflow:hidden;">
        <tr><td style="padding:32px 40px 24px;">
          <h1 style="margin:0 0 8px;font-size:22px;color:#ffffff;">AlgoElevate</h1>
          <p style="margin:0 0 24px;font-size:14px;color:#888;">Password Reset Request</p>
          <p style="margin:0 0 16px;font-size:15px;">Hi {first_name},</p>
          <p style="margin:0 0 28px;font-size:15px;line-height:1.6;">
            We received a request to reset your AlgoElevate password. Click the button below to choose a new one.
          </p>
          <a href="{reset_url}"
             style="display:inline-block;padding:12px 28px;background:#6366f1;color:#ffffff;
                    text-decoration:none;border-radius:8px;font-size:15px;font-weight:600;">
            Reset Password
          </a>
          <p style="margin:28px 0 0;font-size:13px;color:#666;line-height:1.6;">
            This link expires in 1 hour. If you didn't request a password reset, you can safely ignore this email.
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>"""

    try:
        send_mail(
            subject='Reset your AlgoElevate password',
            message=plain_body,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[user.email],
            html_message=html_body,
            fail_silently=False,
        )
    except Exception:
        logger.exception("Failed to send password reset email to %s", user.email)

    return _SAFE_RESPONSE


@api_view(['POST'])
@permission_classes([AllowAny])
def reset_password_view(request):
    token_str = request.data.get('token', '').strip()
    password = request.data.get('password', '')

    try:
        token_uuid = uuid.UUID(token_str)
    except (ValueError, AttributeError):
        return Response({'error': 'Invalid or expired reset link.'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        reset_token = PasswordResetToken.objects.select_related('user').get(token=token_uuid)
    except PasswordResetToken.DoesNotExist:
        return Response({'error': 'Invalid or expired reset link.'}, status=status.HTTP_400_BAD_REQUEST)

    if not reset_token.is_valid():
        return Response({'error': 'Invalid or expired reset link.'}, status=status.HTTP_400_BAD_REQUEST)

    if len(password) < 6:
        return Response({'error': 'Password must be at least 6 characters.'}, status=status.HTTP_400_BAD_REQUEST)

    user = reset_token.user
    user.set_password(password)
    user.save()

    reset_token.used = True
    reset_token.save()

    return Response({'message': 'Password reset successfully.'})
