from fastapi import APIRouter, Depends, HTTPException
from app.schemas.wishlist import post_new_wish_model, get_wishlist, edit_wishlist
from app.database.connection import wishlist_coll
from app.dependencies.auth import get_current_user
from bson import ObjectId

wishlist_router=APIRouter(prefix="/movies")

@wishlist_router.get("/",response_model=list[get_wishlist])
def get_all_movies(current_user=Depends(get_current_user)):
    li = list(
    wishlist_coll.find({
        "owner_id": current_user["_id"]
    })
    )
    if not li:
        raise HTTPException(
            status_code=404,
            detail="wishlist is empty!"
        )
    for movie in li:
        movie["_id"] = str(movie["_id"])

    return li


@wishlist_router.post("/")
def enter_movie(m:post_new_wish_model,current_user=Depends(get_current_user)):
    doc=m.model_dump()
    doc["owner_id"]=current_user["_id"]
    res=wishlist_coll.insert_one(doc)
    if res.inserted_id:
        return{
            "msg":f'new {m.type} entered!'
        }


@wishlist_router.get("/{id}",response_model=get_wishlist)
def get_movie_byID(id:str,current_user=Depends(get_current_user)):
    if not ObjectId.is_valid(id):
            raise HTTPException(
            status_code=400,
            detail="Invalid movie ID"
        )
    res=wishlist_coll.find_one({"_id":ObjectId(id)})
    if not res:
        raise HTTPException(
            status_code=404,
            detail="movie/series not found"
        )
    if res["owner_id"]!=current_user["_id"]:
        raise HTTPException(
            status_code=403,
            detail="unauthorized access!"
        )
    res["_id"]=str(res["_id"])
    return res
    

@wishlist_router.put("/{id}")
def edit_movie(id:str, updated:edit_wishlist,current_user=Depends(get_current_user)):
    if not ObjectId.is_valid(id):
            raise HTTPException(
            status_code=400,
            detail="Invalid movie ID"
        )
    res=wishlist_coll.find_one({"_id":ObjectId(id)})
    if not res:
            raise HTTPException(
                status_code=404,
                detail="movie/series not found"
            )
    if res["owner_id"]!=current_user["_id"]:
            raise HTTPException(
                status_code=403,
                detail="unauthorized access!"
            )
    res=wishlist_coll.update_one({"_id":ObjectId(id)},{"$set":updated.model_dump(exclude_unset=True)})
    if res.modified_count:
        return{
        "msg":"updated successfully!"}
    return {
    "msg": "no changes made"
    }

@wishlist_router.delete("/{id}")
def delete_a_movie(id:str,current_user=Depends(get_current_user)):
    if not ObjectId.is_valid(id):
        raise HTTPException(
        status_code=400,
        detail="Invalid movie ID"
    )
    res=wishlist_coll.find_one({"_id":ObjectId(id)})
    if not res:
        raise HTTPException(
            status_code=404,
            detail="movie/series not found")
    if res["owner_id"]!=current_user["_id"]:
        raise HTTPException(
            status_code=403,
            detail="unauthorized access!"
                )
    res=wishlist_coll.delete_one({"_id":ObjectId(id)})
    if res.deleted_count:
        return{
              "msg":"deleted successfully!"
        }
    