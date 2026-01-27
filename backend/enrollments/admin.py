from django.contrib import admin
from .models import Enrollment


@admin.register(Enrollment)
class EnrollmentAdmin(admin.ModelAdmin):
    list_display = ['user', 'cohort', 'status', 'amount', 'enrolled_at']
    list_filter = ['status', 'cohort']
    search_fields = ['user__email', 'cohort__name', 'payment_id', 'order_id']
    ordering = ['-enrolled_at']
    raw_id_fields = ['user', 'cohort']
