from pydantic import BaseModel, EmailStr


class register_post_model(BaseModel):
    name: str
    email: EmailStr
    password: str


class login_post_model(BaseModel):
    email: EmailStr
    password: str


class login_response_jwt(BaseModel):
    access_token: str
    token_type: str