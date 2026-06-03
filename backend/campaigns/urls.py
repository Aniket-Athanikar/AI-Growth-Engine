from django.urls import path

from .views import (
    create_campaign,
    get_campaigns,
    get_campaign,
    update_campaign_status,
    delete_campaign,
)

urlpatterns = [

    path("create/", create_campaign),

    path("all/", get_campaigns),

    path("<str:campaign_id>/", get_campaign),

    path("status/<str:campaign_id>/", update_campaign_status),

    path("delete/<str:campaign_id>/", delete_campaign),
]