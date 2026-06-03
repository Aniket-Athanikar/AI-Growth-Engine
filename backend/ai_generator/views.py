from rest_framework.decorators import api_view
from rest_framework.response import Response

from django.conf import settings

from database.db import posts_collection

from openai import OpenAI
from huggingface_hub import InferenceClient

from PIL import Image, ImageDraw, ImageFont

import datetime
import os
import uuid


# =====================================================
# GROQ CLIENT
# =====================================================

client = OpenAI(

    api_key=settings.GROQ_API_KEY,

    base_url="https://api.groq.com/openai/v1"
)


# =====================================================
# HUGGING FACE CLIENT
# =====================================================

hf_client = InferenceClient(

    token=settings.HUGGINGFACE_API_KEY
)


# =====================================================
# GENERATE AI POST
# =====================================================

@api_view(['POST'])
def generate_post(request):

    try:

        # =====================================================
        # GET REQUEST DATA
        # =====================================================

        data = request.data

        business_type = data.get("business_type")
        topic = data.get("topic")
        platform = data.get("platform")

        # =====================================================
        # VALIDATION
        # =====================================================

        if not business_type or not topic or not platform:

            return Response({

                "success": False,
                "error": "All fields are required"

            })

        # =====================================================
        # TEXT PROMPT
        # =====================================================

        text_prompt = f"""
Create a professional social media marketing post.

Business Type: {business_type}

Topic: {topic}

Platform: {platform}

Requirements:
- catchy caption
- engaging tone
- professional marketing style
- strong call to action
- relevant hashtags
"""

        # =====================================================
        # GENERATE POST USING GROQ
        # =====================================================

        response = client.chat.completions.create(

            model="llama-3.3-70b-versatile",

            messages=[

                {
                    "role": "system",
                    "content": "You are an expert digital marketing specialist."
                },

                {
                    "role": "user",
                    "content": text_prompt
                }
            ],

            temperature=0.8,
            max_tokens=500
        )

        generated_post = (

            response
            .choices[0]
            .message
            .content
            .strip()
        )

        # =====================================================
        # IMAGE PROMPT
        # =====================================================

        image_prompt = f"""
Ultra realistic premium commercial advertisement for {business_type}.

Campaign Topic: {topic}

Style:
- cinematic lighting
- luxury branding
- professional photography
- realistic humans
- premium social media campaign
- instagram advertisement aesthetic
- highly detailed
- photorealistic
- vibrant colors
- modern composition
- 4k quality
"""

        # =====================================================
        # GENERATE IMAGE USING HUGGING FACE
        # =====================================================

        image = hf_client.text_to_image(

            prompt=image_prompt,

            model="stabilityai/stable-diffusion-xl-base-1.0"
        )

        # =====================================================
        # CREATE MEDIA FOLDER
        # =====================================================

        folder = os.path.join("media", "ai_posts")

        os.makedirs(folder, exist_ok=True)

        # =====================================================
        # SAVE IMAGE
        # =====================================================

        filename = f"{uuid.uuid4()}.png"

        filepath = os.path.join(folder, filename)

        image.save(filepath)

        # =====================================================
        # ADD TEXT ON IMAGE
        # =====================================================

        img = Image.open(filepath)

        draw = ImageDraw.Draw(img)

        # ---------- DARK OVERLAY ----------

        overlay_height = 260

        draw.rectangle(
            [(0, 0), (img.width, overlay_height)],
            fill=(0, 0, 0, 180)
        )

        # ---------- LOAD FONT ----------

        try:

            headline_font = ImageFont.truetype("arial.ttf", 55)

            sub_font = ImageFont.truetype("arial.ttf", 30)

        except:

            headline_font = ImageFont.load_default()

            sub_font = ImageFont.load_default()

        # ---------- HEADLINE ----------

        headline = topic.upper()

        draw.text(

            (60, 60),

            headline,

            fill="white",

            font=headline_font
        )

        # ---------- BUSINESS TYPE ----------

        business_text = f"{business_type} Advertisement"

        draw.text(

            (60, 140),

            business_text,

            fill="#FFD700",

            font=sub_font
        )

        # ---------- CTA BUTTON ----------

        button_x1 = 60
        button_y1 = 190

        button_x2 = 320
        button_y2 = 250

        draw.rounded_rectangle(

            [(button_x1, button_y1), (button_x2, button_y2)],

            radius=15,

            fill="#7C3AED"
        )

        draw.text(

            (110, 205),

            "SHOP NOW",

            fill="white",

            font=sub_font
        )

        # ---------- SAVE FINAL IMAGE ----------

        img.save(filepath)

        # =====================================================
        # IMAGE URL
        # =====================================================

        generated_image = request.build_absolute_uri(
            f"/media/ai_posts/{filename}"
        )

        # =====================================================
        # SAVE TO MONGODB
        # =====================================================

        posts_collection.insert_one({

            "business_type": business_type,
            "topic": topic,
            "platform": platform,

            "generated_post": generated_post,
            "generated_image": generated_image,

            "created_at": datetime.datetime.utcnow()
        })

        # =====================================================
        # SUCCESS RESPONSE
        # =====================================================

        return Response({

            "success": True,
            "post": generated_post,
            "image": generated_image
        })

    except Exception as e:

        print("ERROR:", str(e))

        return Response({

            "success": False,
            "error": str(e)
        })