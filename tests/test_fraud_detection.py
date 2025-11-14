from app.core import fraud_detection

def test_fraud():
    tx = {"amount": 20000}
    assert fraud_detection.analyze(tx) == True
