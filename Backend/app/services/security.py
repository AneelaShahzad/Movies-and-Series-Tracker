from pwdlib import PasswordHash
import jwt
from datetime import datetime, timedelta, timezone

import os
from dotenv import load_dotenv
load_dotenv()

SECRET_KEY=os.getenv("SECRET_KEY")
ALGORITHM=os.getenv("ALGORITHM")

print("ALGORITHM:", ALGORITHM)
print("SECRET KEY EXISTS:", SECRET_KEY is not None)

password_hash = PasswordHash.recommended()

def hash_password(password:str):
    hashed=password_hash.hash(password)
    return hashed

def verify_password(password:str,hashed_password:str):
    return password_hash.verify(password,hashed_password)

def create_access_token(user_id:str):
    payload={
        "user_id":user_id,
        "exp": datetime.now(timezone.utc) + timedelta(minutes=30)
    }
    token=jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM
    )
    return token