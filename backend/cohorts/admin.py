from django.contrib import admin
from import_export import resources
from import_export.admin import ImportExportModelAdmin
from .models import Cohort, PricingPlan


# Resource classes for import/export
class CohortResource(resources.ModelResource):
    class Meta:
        model = Cohort
        fields = ('id', 'name', 'slug', 'description', 'long_description', 'icon', 'color',
                  'image', 'hero_video_url', 'duration', 'level', 'enrolled_count', 'start_date',
                  'price', 'original_price', 'is_active', 'created_at', 'updated_at')
        export_order = fields


class PricingPlanResource(resources.ModelResource):
    class Meta:
        model = PricingPlan
        fields = ('id', 'cohort', 'plan_id', 'name', 'badge', 'original_price', 'price',
                  'price_per_month', 'gst_rate', 'total', 'description', 'highlight', 'display_order')
        export_order = fields


class PricingPlanInline(admin.TabularInline):
    model = PricingPlan
    extra = 0
    fields = ['plan_id', 'name', 'badge', 'original_price', 'price', 'price_per_month', 'gst_rate', 'total', 'description', 'highlight', 'display_order']
    ordering = ['display_order']


@admin.register(Cohort)
class CohortAdmin(ImportExportModelAdmin):
    resource_class = CohortResource
    list_display = ['name', 'slug', 'level', 'duration', 'price', 'enrolled_count', 'is_active']
    list_filter = ['level', 'is_active']
    search_fields = ['name', 'slug', 'description']
    prepopulated_fields = {'slug': ('name',)}
    ordering = ['-created_at']
    inlines = [PricingPlanInline]

    # Use filter_horizontal for nice multi-select UI
    filter_horizontal = ['mentors', 'testimonials', 'faqs', 'pain_points', 'transformations', 'achievements', 'why_different_cards', 'mentor_insights']

    fieldsets = (
        ('Basic Info', {
            'fields': ('name', 'slug', 'description', 'long_description')
        }),
        ('Display', {
            'fields': ('icon', 'color', 'image', 'hero_video_url', 'level', 'duration', 'start_date'),
            'description': 'Hero background: if video URL is provided, it plays instead of the image.'
        }),
        ('Pricing & Stats', {
            'fields': ('price', 'original_price', 'enrolled_count', 'is_active')
        }),
        ('Curriculum', {
            'fields': ('features', 'curriculum'),
            'classes': ('collapse',),
        }),
        ('Per-Cohort Content', {
            'fields': ('mentors', 'testimonials', 'faqs', 'pain_points', 'transformations'),
            'description': 'Select content for this cohort. Leave empty to use defaults on frontend.'
        }),
        ('Achievements / Success Stories', {
            'fields': ('achievements',),
            'description': 'Optional: Select achievements to showcase on this cohort page.'
        }),
        ('Why Elevate is Different', {
            'fields': (
                'why_different_cards',
                'why_different_video_url', 'why_different_video_thumbnail',
                'why_different_presenter_name', 'why_different_presenter_title'
            ),
            'description': 'Optional: Configure the "Why Elevate is Different" section. Leave cards empty to hide the section.'
        }),
        ('Program Overview Video', {
            'fields': (
                'program_overview_video_url',
                'program_overview_video_title',
                'program_overview_video_subtitle'
            ),
            'description': 'Optional: Add a curriculum walkthrough video for the "Everything You Need" section.'
        }),
        ('Mentor Insights', {
            'fields': (
                'mentor_insights',
                'mentor_insights_headline',
                'mentor_insights_subtitle'
            ),
            'description': 'Optional: Select mentor insight videos for the "Top 1% Engineers Mindset" section.'
        }),
    )


@admin.register(PricingPlan)
class PricingPlanAdmin(ImportExportModelAdmin):
    resource_class = PricingPlanResource
    list_display = ['cohort', 'name', 'plan_id', 'price', 'total', 'highlight', 'display_order']
    list_filter = ['cohort', 'highlight']
    search_fields = ['cohort__name', 'name', 'plan_id']
    ordering = ['cohort', 'display_order']
