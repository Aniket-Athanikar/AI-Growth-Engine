"""
URL configuration for config project.
"""

from django.contrib import admin
from django.urls import path, include

# MEDIA IMPORTS
from django.conf import settings
from django.conf.urls.static import static


urlpatterns = [

    path('admin/', admin.site.urls),

    path('api/auth/', include('authentication.urls')),

    path('api/dashboard/', include('dashboard.urls')),

    path('api/ai/', include('ai_generator.urls')),

    path('api/campaigns/', include('campaigns.urls')),
]

# MEDIA URLS
urlpatterns += static(
    settings.MEDIA_URL,
    document_root=settings.MEDIA_ROOT
)