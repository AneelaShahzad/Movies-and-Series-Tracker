from fastapi import APIRouter, HTTPException

from app.schemas.auth import (
    register_post_model,
    login_post_model,
    login_response_jwt
)

from app.database.connection import users_coll

from app.services.security import (
    hash_password,
    verify_password,
    create_access_token
)


auth_router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@auth_router.post("/register")
def register_user(u: register_post_model):

    email = u.email

    res = users_coll.find_one({"email": email})

    if res:
        raise HTTPException(
            status_code=400,
            detail="This email is already registered!"
        )

    hashed_password = hash_password(u.password)

    doc = {
        "name": u.name,
        "email": email,
        "password": hashed_password
    }

    users_coll.insert_one(doc)

    return {
        "msg": "User registered successfully!"
    }


@auth_router.post(
    "/login",
    response_model=login_response_jwt
)
def login_user(u: login_post_model):

    res = users_coll.find_one({
        "email": u.email
    })

    if not res:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not verify_password(
        u.password,
        res["password"]
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    user_id = str(res["_id"])

    token = create_access_token(user_id)

    return {
        "access_token": token,
        "token_type": "bearer"
    }