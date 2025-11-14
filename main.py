from fastapi import FastAPI
from app.api import transactions, auth, users
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(title="AI-SAFE Bank", version="0.1")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],      # permet toutes origines (ok pour dev)
    allow_credentials=True,
    allow_methods=["*"],      # important pour accepter OPTIONS et POST
    allow_headers=["*"],
)
app.mount("/frontend", StaticFiles(directory="frontend", html=True), name="frontend")

app.include_router(transactions.router, prefix="/transactions", tags=["Transactions"])
app.include_router(auth.router, prefix="/auth", tags=["Auth"])
app.include_router(users.router, prefix="/users", tags=["Users"])

@app.get("/api-home")
def home():
    return {"message": "Bienvenue dans AI-SAFE Bank 🚀"}