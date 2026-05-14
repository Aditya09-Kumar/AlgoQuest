from django.db import models
from django.conf import settings


class Batch(models.Model):
    cohort = models.ForeignKey('cohorts.Cohort', on_delete=models.CASCADE, related_name='batches')
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    start_date = models.DateField()
    end_date = models.DateField(null=True, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['start_date']
        unique_together = ('cohort', 'name')

    def __str__(self):
        return f"{self.cohort.name} — {self.name}"


class BatchEnrollment(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='batch_enrollments'
    )
    batch = models.ForeignKey(Batch, on_delete=models.CASCADE, related_name='enrollments')
    enrolled_at = models.DateTimeField(auto_now_add=True)
    assigned_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='batch_assignments'
    )
    notes = models.TextField(blank=True)

    class Meta:
        unique_together = ('user', 'batch')
        ordering = ['-enrolled_at']

    def __str__(self):
        return f"{self.user.email} in {self.batch}"
