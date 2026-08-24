from pymongo import MongoClient
from app.config import MONGODB_URI

client = MongoClient(MONGODB_URI)

db = client["MovieSeriesTracker"]

users_coll = db["users"]
wishlist_coll = db["wishlist"]

# client.admin.command("ping")
# print("MongoDB connected successfully!")