import csv
import io

from django.contrib import admin, messages
from django.contrib.auth import get_user_model
from django.http import HttpResponseRedirect
from django.shortcuts import render
from django.urls import reverse
from django.contrib.admin.helpers import ACTION_CHECKBOX_NAME

from .models import Batch, BatchEnrollment

User = get_user_model()


def import_students_from_csv(modeladmin, request, queryset):
    """Admin action: import students into a batch via CSV upload."""
    if queryset.count() != 1:
        modeladmin.message_user(
            request,
            "Please select exactly one batch to import students into.",
            level=messages.ERROR,
        )
        return

    batch = queryset.first()

    if 'apply' in request.POST:
        csv_file = request.FILES.get('csv_file')
        if not csv_file:
            modeladmin.message_user(request, "No file uploaded.", level=messages.ERROR)
            return render(request, 'admin/batches/import_csv.html', {
                'batch': batch,
                'queryset': queryset,
                'action_checkbox_name': ACTION_CHECKBOX_NAME,
                'opts': modeladmin.model._meta,
                'title': f'Import students into {batch.name}',
                **modeladmin.admin_site.each_context(request),
            })

        enrolled = 0
        skipped_not_found = 0
        skipped_already_enrolled = 0

        try:
            decoded = csv_file.read().decode('utf-8-sig')  # utf-8-sig handles BOM from Excel
            reader = csv.DictReader(io.StringIO(decoded))
            for row in reader:
                email = row.get('email', '').strip()
                if not email:
                    continue
                notes = row.get('notes', '').strip()

                try:
                    user = User.objects.get(email=email)
                except User.DoesNotExist:
                    skipped_not_found += 1
                    continue

                if BatchEnrollment.objects.filter(user=user, batch=batch).exists():
                    skipped_already_enrolled += 1
                    continue

                BatchEnrollment.objects.create(
                    user=user,
                    batch=batch,
                    assigned_by=request.user,
                    notes=notes,
                )
                enrolled += 1
        except Exception as exc:
            modeladmin.message_user(request, f"Error reading CSV: {exc}", level=messages.ERROR)
            return render(request, 'admin/batches/import_csv.html', {
                'batch': batch,
                'queryset': queryset,
                'action_checkbox_name': ACTION_CHECKBOX_NAME,
                'opts': modeladmin.model._meta,
                'title': f'Import students into {batch.name}',
                **modeladmin.admin_site.each_context(request),
            })

        modeladmin.message_user(
            request,
            f"{enrolled} students enrolled, "
            f"{skipped_not_found} skipped (not found), "
            f"{skipped_already_enrolled} skipped (already enrolled).",
        )
        opts = modeladmin.model._meta
        return HttpResponseRedirect(
            reverse(f'admin:{opts.app_label}_{opts.model_name}_changelist')
        )

    return render(request, 'admin/batches/import_csv.html', {
        'batch': batch,
        'queryset': queryset,
        'action_checkbox_name': ACTION_CHECKBOX_NAME,
        'opts': modeladmin.model._meta,
        'title': f'Import students into {batch.name}',
        **modeladmin.admin_site.each_context(request),
    })


import_students_from_csv.short_description = "Import students from CSV"


@admin.register(Batch)
class BatchAdmin(admin.ModelAdmin):
    list_display = ['name', 'cohort', 'start_date', 'end_date', 'is_active', 'student_count']
    list_filter = ['cohort', 'is_active']
    search_fields = ['name', 'cohort__name']
    actions = [import_students_from_csv]

    def student_count(self, obj):
        return obj.enrollments.count()
    student_count.short_description = 'Students'


@admin.register(BatchEnrollment)
class BatchEnrollmentAdmin(admin.ModelAdmin):
    list_display = ['user_email', 'batch_name', 'cohort_name', 'enrolled_at', 'assigned_by']
    list_filter = ['batch__cohort', 'batch']
    search_fields = ['user__email', 'batch__name']

    def user_email(self, obj):
        return obj.user.email
    user_email.short_description = 'Email'
    user_email.admin_order_field = 'user__email'

    def batch_name(self, obj):
        return obj.batch.name
    batch_name.short_description = 'Batch'
    batch_name.admin_order_field = 'batch__name'

    def cohort_name(self, obj):
        return obj.batch.cohort.name
    cohort_name.short_description = 'Cohort'
    cohort_name.admin_order_field = 'batch__cohort__name'
