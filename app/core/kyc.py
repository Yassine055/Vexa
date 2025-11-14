def verify_identity(document_number: str) -> bool:
    return document_number.startswith("CIN")
