import uuid
from datetime import timedelta

from django.conf import settings
from django.contrib.auth.models import AbstractUser
from django.db import models
from django.utils import timezone

MAX_LOGIN_ATTEMPTS = 5
LOCKOUT_DURATION_HOURS = 24


class User(AbstractUser):
    """Extended user model with additional fields."""
    phone = models.CharField(max_length=15, blank=True)
    avatar = models.URLField(blank=True)
    bio = models.TextField(blank=True)
    linkedin_url = models.URLField(blank=True)
    github_url = models.URLField(blank=True)
    location = models.CharField(max_length=100, blank=True)
    website_url = models.URLField(blank=True)

    class Meta:
        db_table = 'users'

    def __str__(self):
        return self.email or self.username


class PasswordResetToken(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='reset_tokens'
    )
    token = models.UUIDField(default=uuid.uuid4, unique=True, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    used = models.BooleanField(default=False)

    def is_valid(self):
        return not self.used and self.created_at >= timezone.now() - timedelta(hours=1)

    class Meta:
        ordering = ['-created_at']


class LoginAttempt(models.Model):
    """Tracks failed login attempts per email for brute-force protection."""
    email = models.EmailField(unique=True, db_index=True)
    attempts = models.PositiveIntegerField(default=0)
    last_attempt_at = models.DateTimeField(null=True, blank=True)
    locked_until = models.DateTimeField(null=True, blank=True)

    def is_locked(self):
        return bool(self.locked_until and timezone.now() < self.locked_until)

    def record_failure(self):
        self.attempts += 1
        self.last_attempt_at = timezone.now()
        if self.attempts >= MAX_LOGIN_ATTEMPTS:
            self.locked_until = timezone.now() + timedelta(hours=LOCKOUT_DURATION_HOURS)
        self.save()

    def reset(self):
        self.attempts = 0
        self.locked_until = None
        self.last_attempt_at = None
        self.save()

    def __str__(self):
        return f"{self.email} ({self.attempts} attempts)"

    class Meta:
        verbose_name = "Login Attempt"
        verbose_name_plural = "Login Attempts"
