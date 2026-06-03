# from rest_framework.decorators import api_view
# from rest_framework.response import Response
# from rest_framework import status

# from database.db import campaigns_collection

# import datetime


# # =====================================================
# # CREATE CAMPAIGN
# # =====================================================

# @api_view(['POST'])
# def create_campaign(request):

#     try:

#         data = request.data

#         campaign_data = {

#             "campaign_name": data.get("campaign_name"),

#             "platform": data.get("platform"),

#             "budget": data.get("budget"),

#             "status": "Active",

#             "created_at": datetime.datetime.utcnow()
#         }

#         campaigns_collection.insert_one(campaign_data)

#         return Response({

#             "success": True,

#             "message": "Campaign Created Successfully"

#         })

#     except Exception as e:

#         return Response({

#             "success": False,

#             "error": str(e)

#         })


# # =====================================================
# # GET ALL CAMPAIGNS
# # =====================================================

# @api_view(['GET'])
# def get_campaigns(request):

#     try:

#         campaigns = list(campaigns_collection.find({}, {"_id": 0}))

#         return Response({

#             "success": True,

#             "campaigns": campaigns

#         })

#     except Exception as e:

#         return Response({

#             "success": False,

#             "error": str(e)

#         })


from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from database.db import campaigns_collection

import uuid
import datetime

# =========================== CREATE CAMPAIGN ==========================================

@api_view(["POST"])
def create_campaign(request):

    try:

        data = request.data

        campaign_name = data.get("campaign_name")
        platform = data.get("platform")
        budget = data.get("budget")

        # -----------------------------
        # VALIDATION
        # -----------------------------

        if not campaign_name:

            return Response(
                {
                    "success": False,
                    "error": "Campaign name is required"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        if not platform:

            return Response(
                {
                    "success": False,
                    "error": "Platform is required"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        if not budget:

            return Response(
                {
                    "success": False,
                    "error": "Budget is required"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        budget = float(budget)

        campaign = {

            "campaign_id": str(uuid.uuid4()),

            "campaign_name": campaign_name,

            "platform": platform,

            "budget": budget,

            "spent": 0,

            "remaining": budget,

            "status": "draft",

            "reach": 0,

            "clicks": 0,

            "leads": 0,

            "conversions": 0,

            "created_at": datetime.datetime.utcnow(),

            "updated_at": datetime.datetime.utcnow()
        }

        campaigns_collection.insert_one(campaign)

        return Response(
            {
                "success": True,
                "message": "Campaign Created Successfully",
                "campaign_id": campaign["campaign_id"]
            },
            status=status.HTTP_201_CREATED
        )

    except Exception as e:

        return Response(
            {
                "success": False,
                "error": str(e)
            },
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


# =====================================================

# GET ALL CAMPAIGNS

# =====================================================

@api_view(["GET"])
def get_campaigns(request):

    try:

        campaigns = list(

            campaigns_collection.find(
                {},
                {"_id": 0}
            ).sort(
                "created_at",
                -1
            )
        )

        return Response(
            {
                "success": True,
                "count": len(campaigns),
                "campaigns": campaigns
            }
        )

    except Exception as e:

        return Response(
            {
                "success": False,
                "error": str(e)
            },
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


# =====================================================

# GET SINGLE CAMPAIGN

# =====================================================

@api_view(["GET"])
def get_campaign(request, campaign_id):

    try:

        campaign = campaigns_collection.find_one(
            {
                "campaign_id": campaign_id
            },
            {
                "_id": 0
            }
        )

        if not campaign:

            return Response(
                {
                    "success": False,
                    "error": "Campaign not found"
                },
                status=status.HTTP_404_NOT_FOUND
            )

        return Response(
            {
                "success": True,
                "campaign": campaign
            }
        )

    except Exception as e:

        return Response(
            {
                "success": False,
                "error": str(e)
            },
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


# =====================================================

# UPDATE CAMPAIGN STATUS

# =====================================================

@api_view(["PUT"])
def update_campaign_status(request, campaign_id):

    try:

        status_value = request.data.get("status")

        campaigns_collection.update_one(
            {
                "campaign_id": campaign_id
            },
            {
                "$set": {
                    "status": status_value,
                    "updated_at": datetime.datetime.utcnow()
                }
            }
        )

        return Response(
            {
                "success": True,
                "message": "Campaign status updated"
            }
        )

    except Exception as e:

        return Response(
            {
                "success": False,
                "error": str(e)
            }
        )


# =====================================================

# DELETE CAMPAIGN

# =====================================================

@api_view(["DELETE"])
def delete_campaign(request, campaign_id):

    try:

        campaigns_collection.delete_one(
            {
                "campaign_id": campaign_id
            }
        )

        return Response(
            {
                "success": True,
                "message": "Campaign deleted successfully"
            }
        )

    except Exception as e:

        return Response(
            {
                "success": False,
                "error": str(e)
            }
        )
