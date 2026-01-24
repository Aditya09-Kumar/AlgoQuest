"""
Razorpay integration service for AlgoQuest LMS.
"""

import hashlib
import hmac
import logging

import razorpay
from django.conf import settings

logger = logging.getLogger(__name__)


class RazorpayService:
    """Service class for Razorpay operations."""

    def __init__(self):
        self.key_id = settings.RAZORPAY_KEY_ID
        self.key_secret = settings.RAZORPAY_KEY_SECRET
        self._client = None
        # Demo mode if explicitly enabled, no key, or key starts with rzp_demo
        self._demo_mode = (
            getattr(settings, "RAZORPAY_DEMO_MODE", False)
            or not self.key_id
            or self.key_id.startswith("rzp_demo")
        )

    @property
    def client(self):
        """Lazy initialization of Razorpay client."""
        if self._client is None and not self._demo_mode:
            self._client = razorpay.Client(auth=(self.key_id, self.key_secret))
        return self._client

    @property
    def is_demo_mode(self):
        """Check if running in demo mode."""
        return self._demo_mode

    def create_order(self, amount: int, currency: str = "INR", notes: dict = None) -> dict:
        """
        Create a Razorpay order.

        Args:
            amount: Amount in paise (e.g., 3000000 = Rs. 30,000)
            currency: Currency code (default: INR)
            notes: Additional notes for the order

        Returns:
            Order data dict with 'id', 'amount', 'currency', etc.
        """
        if self._demo_mode:
            # Return mock order for demo mode
            import uuid

            return {
                "id": f"order_demo_{uuid.uuid4().hex[:16]}",
                "amount": amount,
                "currency": currency,
                "status": "created",
                "notes": notes or {},
            }

        try:
            order_data = {
                "amount": amount,
                "currency": currency,
                "notes": notes or {},
            }
            order = self.client.order.create(data=order_data)
            logger.info(f"Created Razorpay order: {order['id']}")
            return order
        except Exception as e:
            logger.error(f"Failed to create Razorpay order: {e}")
            raise

    def verify_payment_signature(
        self, razorpay_order_id: str, razorpay_payment_id: str, razorpay_signature: str
    ) -> bool:
        """
        Verify Razorpay payment signature.

        Args:
            razorpay_order_id: Razorpay order ID
            razorpay_payment_id: Razorpay payment ID
            razorpay_signature: Signature from Razorpay

        Returns:
            True if signature is valid, False otherwise
        """
        if self._demo_mode:
            # Accept demo signatures
            return razorpay_signature.startswith("demo_signature_")

        try:
            params = {
                "razorpay_order_id": razorpay_order_id,
                "razorpay_payment_id": razorpay_payment_id,
                "razorpay_signature": razorpay_signature,
            }
            self.client.utility.verify_payment_signature(params)
            return True
        except razorpay.errors.SignatureVerificationError:
            logger.warning(f"Invalid signature for order: {razorpay_order_id}")
            return False
        except Exception as e:
            logger.error(f"Error verifying signature: {e}")
            return False

    def verify_webhook_signature(self, body: bytes, signature: str) -> bool:
        """
        Verify Razorpay webhook signature.

        Args:
            body: Raw request body
            signature: X-Razorpay-Signature header value

        Returns:
            True if signature is valid, False otherwise
        """
        if self._demo_mode:
            return True

        try:
            expected = hmac.new(
                self.key_secret.encode(),
                body,
                hashlib.sha256,
            ).hexdigest()
            return hmac.compare_digest(expected, signature)
        except Exception as e:
            logger.error(f"Error verifying webhook signature: {e}")
            return False

    def fetch_payment(self, payment_id: str) -> dict:
        """
        Fetch payment details from Razorpay.

        Args:
            payment_id: Razorpay payment ID

        Returns:
            Payment data dict
        """
        if self._demo_mode:
            return {
                "id": payment_id,
                "status": "captured",
                "method": "demo",
            }

        try:
            return self.client.payment.fetch(payment_id)
        except Exception as e:
            logger.error(f"Failed to fetch payment {payment_id}: {e}")
            raise


# Singleton instance
razorpay_service = RazorpayService()
