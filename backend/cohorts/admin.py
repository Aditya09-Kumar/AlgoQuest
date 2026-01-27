from django.contrib import admin
from .models import Cohort, PricingPlan


@admin.register(Cohort)
class CohortAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'level', 'duration', 'price', 'enrolled_count', 'is_active']
    list_filter = ['level', 'is_active']
    search_fields = ['name', 'slug', 'description']
    prepopulated_fields = {'slug': ('name',)}
    ordering = ['-created_at']


@admin.register(PricingPlan)
class PricingPlanAdmin(admin.ModelAdmin):
    list_display = ['name', 'plan_id', 'price', 'total', 'highlight', 'display_order']
    list_filter = ['highlight']
    ordering = ['display_order']
