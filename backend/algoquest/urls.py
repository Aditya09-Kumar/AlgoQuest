"""
URL configuration for AlgoQuest LMS.
"""

from django.conf import settings
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/auth/", include("apps.users.urls")),
    path("api/cohorts/", include("apps.cohorts.urls")),
    path("api/applications/", include("apps.applications.urls")),
    path("api/payments/", include("apps.payments.urls")),
]

# Debug toolbar (development only)
if settings.DEBUG:
    try:
        import debug_toolbar

        urlpatterns = [
            path("__debug__/", include(debug_toolbar.urls)),
        ] + urlpatterns
    except ImportError:
        pass

# Admin site customization
admin.site.site_header = "AlgoQuest Administration"
admin.site.site_title = "AlgoQuest Admin"
admin.site.index_title = "Welcome to AlgoQuest Admin"
