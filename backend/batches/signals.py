from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import BatchEnrollment


@receiver(post_save, sender=BatchEnrollment)
def auto_enroll_in_cohort(sender, instance, created, **kwargs):
    """
    When a student is assigned to a batch, automatically create an active
    Enrollment for the parent cohort if one doesn't already exist.
    This ensures the dashboard and curriculum access work without a separate
    payment/enrollment step for admin-assigned students.
    """
    if not created:
        return
    from enrollments.models import Enrollment
    cohort = instance.batch.cohort
    Enrollment.objects.get_or_create(
        user=instance.user,
        cohort=cohort,
        defaults={'amount': 0, 'status': 'active'},
    )
