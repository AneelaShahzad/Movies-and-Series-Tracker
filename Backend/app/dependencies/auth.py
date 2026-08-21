from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from bson import ObjectId
import jwt

from app.database.connection import users_coll
from app.services.security import SECRET_KEY, ALGORITHM


security = HTTPBearer()

def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials

    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )
    except jwt.InvalidTokenError:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )

    user_id = payload.get("user_id")

    if not user_id:
        raise HTTPException(
            status_code=401,
            detail="Invalid token"
        )

    if not ObjectId.is_valid(user_id):
        raise HTTPException(
            status_code=401,
            detail="Invalid token"
        )

    user = users_coll.find_one({
        "_id": ObjectId(user_id)
    })

    if not user:
        raise HTTPException(
            status_code=401,
            detail="User not found"
        )

    return user


# def is_authorized(id:int,current_user=Depends(get_current_user)):
#     # if(current_user["_id"]==wish_doc["owner_id"]):
#     #     return True
#     if res["owner_id"]!=current_user["_id"]:
#             raise HTTPException(
#                 status_code=403,
#                 detail="unauthorized access!"
            # )
