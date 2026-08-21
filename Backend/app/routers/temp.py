from fastapi import APIRouter, Depends
from app.dependencies.auth import get_current_user

temp_router=APIRouter(prefix="/temp")

@temp_router.get("/")
def get_me(current_user=Depends(get_current_user)):

    return {
        "name": current_user["name"],
        "email": current_user["email"]
    }