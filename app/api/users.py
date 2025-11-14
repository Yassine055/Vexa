from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def list_users():
    return {"users": ["client1", "client2"]}
