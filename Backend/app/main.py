from fastapi import FastAPI
from app.routers.auth import auth_router
from app.routers.wishlist import wishlist_router
from app.routers.temp import temp_router

app=FastAPI()

app.include_router(auth_router)
app.include_router(wishlist_router)
app.include_router(temp_router)