from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from import_export import resources
from import_export.admin import ImportExportMixin
from .models import User


class UserResource(resources.ModelResource):
    class Meta:
        model = User
        fields = ('id', 'email', 'first_name', 'last_name', 'phone', 'is_active',
                  'is_staff', 'is_superuser', 'date_joined', 'last_login')
        export_order = fields


@admin.register(User)
class UserAdmin(ImportExportMixin, BaseUserAdmin):
    resource_class = UserResource
    list_display = ['email', 'first_name', 'phone', 'is_staff', 'date_joined']
    list_filter = ['is_staff', 'is_superuser', 'is_active']
    search_fields = ['email', 'first_name', 'phone']
    ordering = ['-date_joined']

    fieldsets = BaseUserAdmin.fieldsets + (
        ('Additional Info', {'fields': ('phone', 'avatar')}),
    )
