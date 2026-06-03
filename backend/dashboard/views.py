from django.shortcuts import render

from rest_framework.decorators import api_view
from rest_framework.response import Response

from database.db import (
    campaigns_collection,
    leads_collection,
    posts_collection,
    conversions_collection
)


@api_view(['GET'])
def dashboard_stats(request):

    total_campaigns = campaigns_collection.count_documents({})

    total_leads = leads_collection.count_documents({})

    total_posts = posts_collection.count_documents({})

    total_conversions = conversions_collection.count_documents({})

    return Response({

        "campaigns": total_campaigns,

        "leads": total_leads,

        "conversions": total_conversions,

        "posts": total_posts,

    })
