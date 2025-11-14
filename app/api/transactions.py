from fastapi import APIRouter
from app.models.schemas import Transaction
from app.core import fraud_detection

router = APIRouter()

@router.post("/analyze")
def analyze_transaction(tx: Transaction):
    result = fraud_detection.analyze(tx.dict())
    return {"transaction": tx, "fraudulent": result}
