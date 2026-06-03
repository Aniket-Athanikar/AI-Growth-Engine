from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from django.contrib.auth.hashers import make_password, check_password

from database.db import users_collection

from django.conf import settings

import jwt
import datetime


# =====================================================
# REGISTER USER
# =====================================================

@api_view(['POST'])
def register_user(request):

    try:

        data = request.data

        name = data.get("name")
        email = data.get("email")
        password = data.get("password")

        # Validate Fields
        if not name or not email or not password:

            return Response(
                {
                    "message": "All fields are required"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # Check Existing User
        existing_user = users_collection.find_one({
            "email": email
        })

        if existing_user:

            return Response(
                {
                    "message": "User already exists"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # Hash Password
        hashed_password = make_password(password)

        # Create User Object
        user_data = {

            "name": name,

            "email": email,

            "password": hashed_password,

            "created_at": datetime.datetime.utcnow()
        }

        # Insert User
        users_collection.insert_one(user_data)

        return Response(
            {
                "message": "User registered successfully"
            },
            status=status.HTTP_201_CREATED
        )

    except Exception as e:

        return Response(
            {
                "error": str(e)
            },
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


# =====================================================
# LOGIN USER
# =====================================================

@api_view(['POST'])
def login_user(request):

    try:

        data = request.data

        email = data.get("email")
        password = data.get("password")

        # Validate Fields
        if not email or not password:

            return Response(
                {
                    "message": "Email and password are required"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # Find User
        user = users_collection.find_one({
            "email": email
        })

        # User Not Found
        if not user:

            return Response(
                {
                    "message": "Invalid email"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # Check Password
        password_correct = check_password(
            password,
            user["password"]
        )

        if not password_correct:

            return Response(
                {
                    "message": "Invalid password"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        # Generate JWT Token
        token = jwt.encode(

            {
                "email": user["email"],

                "exp": datetime.datetime.utcnow() + datetime.timedelta(days=1)
            },

            settings.SECRET_KEY,

            algorithm="HS256"
        )

        return Response(

            {
                "message": "Login successful",

                "token": token,

                "user": {

                    "name": user["name"],

                    "email": user["email"]
                }
            },

            status=status.HTTP_200_OK
        )

    except Exception as e:

        return Response(
            {
                "error": str(e)
            },
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )