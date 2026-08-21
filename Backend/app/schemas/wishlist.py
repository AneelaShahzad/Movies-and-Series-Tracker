from pydantic import BaseModel, Field
from typing import Literal

class post_new_wish_model(BaseModel):
    title: str = Field(min_length=1)
    type: Literal["movie","series"]
    status: Literal[
        "want_to_watch",
        "watching",
        "completed",
        "dropped"
        ]
    rating: float = Field(ge=0, le=10)
    notes: str | None = None

class get_wishlist(BaseModel):
    _id: str
    title: str
    type: Literal["movie", "series"]
    status: Literal[
        "want_to_watch",
        "watching",
        "completed",
        "dropped"
    ]
    rating: float
    notes: str | None = None

class edit_wishlist(BaseModel):
    title: str | None = None
    type: Literal["movie", "series"] | None=None
    status: Literal[
        "want_to_watch",
        "watching",
        "completed",
        "dropped"
    ] | None=None
    rating: float | None =Field(default=None, ge=0, le=10) 
    notes: str | None = None