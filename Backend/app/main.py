from fastapi import FastAPI
from app.routers.auth import auth_router
from app.routers.wishlist import wishlist_router
from fastapi.middleware.cors import CORSMiddleware

app=FastAPI()

app.include_router(auth_router)
app.include_router(wishlist_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"]
)