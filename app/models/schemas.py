from pydantic import BaseModel

class Transaction(BaseModel):
    id: str
    user_id: str
    amount: float
    location: str
    device: str
