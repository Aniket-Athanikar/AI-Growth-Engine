from pymongo import MongoClient
from dotenv import load_dotenv
import certifi
import os

# Load environment variables
load_dotenv()

# Mongo URI
MONGO_URI = os.getenv("MONGO_URI")

# Connect MongoDB Atlas
client = MongoClient(
    MONGO_URI,
    tls=True,
    tlsCAFile=certifi.where()
)

# Database Name
db = client["ai_growth_engine"]

# Collections
users_collection = db["users"]
posts_collection = db["posts"]
leads_collection = db["leads"]
conversions_collection = db["conversions"]
campaigns_collection = db["campaigns"]
campaign_posts_collection = db["campaign_posts"]

# Test Connection
try:
    client.admin.command("ping")
    print("MongoDB Connected Successfully")
except Exception as e:
    print("MongoDB Connection Error:", e)