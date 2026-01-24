"""
Models for applications app.
"""

import uuid

from django.conf import settings
from django.db import models


class Application(models.Model):
    """
    Represents a user's application to a cohort.
    """

    class ExperienceLevel(models.TextChoices):
        STUDENT = "student", "College Student"
        JUNIOR = "0-2yr", "0-2 Years Experience"
        MID = "2-5yr", "2-5 Years Experience"
        SENIOR = "5+yr", "5+ Years Experience"

    class Status(models.TextChoices):
        PENDING = "pending", "Pending"
        APPROVED = "approved", "Approved"
        REJECTED = "rejected", "Rejected"
        ENROLLED = "enrolled", "Enrolled"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="applications",
    )
    cohort = models.ForeignKey(
        "cohorts.Cohort",
        on_delete=models.CASCADE,
        related_name="applications",
    )
    pricing_tier = models.ForeignKey(
        "cohorts.PricingTier",
        on_delete=models.SET_NULL,
        null=True,
        related_name="applications",
    )

    # Application details
    experience_level = models.CharField(
        max_length=50,
        choices=ExperienceLevel.choices,
        default=ExperienceLevel.STUDENT,
    )
    current_occupation = models.CharField(max_length=255)
    motivation = models.TextField(help_text="Why do you want to join this program?")

    # Status
    status = models.CharField(
        max_length=50,
        choices=Status.choices,
        default=Status.PENDING,
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "applications"
        ordering = ["-created_at"]
        unique_together = ["user", "cohort"]
        verbose_name = "application"
        verbose_name_plural = "applications"

    def __str__(self):
        return f"{self.user.email} - {self.cohort.name}"


class Enrollment(models.Model):
    """
    Represents a user's enrollment in a cohort (after successful payment).
    """

    class Status(models.TextChoices):
        ACTIVE = "active", "Active"
        COMPLETED = "completed", "Completed"
        DROPPED = "dropped", "Dropped"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="enrollments",
    )
    cohort = models.ForeignKey(
        "cohorts.Cohort",
        on_delete=models.CASCADE,
        related_name="enrollments",
    )
    order = models.OneToOneField(
        "payments.Order",
        on_delete=models.SET_NULL,
        null=True,
        related_name="enrollment",
    )

    status = models.CharField(
        max_length=50,
        choices=Status.choices,
        default=Status.ACTIVE,
    )

    enrolled_at = models.DateTimeField(auto_now_add=True)
    completed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        db_table = "enrollments"
        ordering = ["-enrolled_at"]
        unique_together = ["user", "cohort"]
        verbose_name = "enrollment"
        verbose_name_plural = "enrollments"

    def __str__(self):
        return f"{self.user.email} - {self.cohort.name}"
