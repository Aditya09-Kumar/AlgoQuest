from django.contrib import admin
from .models import Cohort, PricingPlan


class PricingPlanInline(admin.TabularInline):
    model = PricingPlan
    extra = 0
    fields = ['plan_id', 'name', 'badge', 'original_price', 'price', 'price_per_month', 'gst_rate', 'total', 'description', 'highlight', 'display_order']
    ordering = ['display_order']


@admin.register(Cohort)
class CohortAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'level', 'duration', 'price', 'enrolled_count', 'is_active']
    list_filter = ['level', 'is_active']
    search_fields = ['name', 'slug', 'description']
    prepopulated_fields = {'slug': ('name',)}
    ordering = ['-created_at']
    inlines = [PricingPlanInline]


@admin.register(PricingPlan)
class PricingPlanAdmin(admin.ModelAdmin):
    list_display = ['cohort', 'name', 'plan_id', 'price', 'total', 'highlight', 'display_order']
    list_filter = ['cohort', 'highlight']
    search_fields = ['cohort__name', 'name', 'plan_id']
    ordering = ['cohort', 'display_order']
