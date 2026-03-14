import os
import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise Exception("SUPABASE_URL and SUPABASE_KEY must be set in .env file")

app = FastAPI(title="MangaLearn API")

# Setup CORS to allow the frontend to access API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Can restrict to specific domains in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AuthUser(BaseModel):
    email: str
    password: str

@app.post("/api/signup")
async def signup(user: AuthUser):
    # Supabase GoTrue endpoint for signup
    url = f"{SUPABASE_URL}/auth/v1/signup"
    headers = {
        "apikey": SUPABASE_KEY,
        "Authorization": f"Bearer {SUPABASE_KEY}",
        "Content-Type": "application/json"
    }
    payload = {
        "email": user.email,
        "password": user.password
    }
    
    async with httpx.AsyncClient() as client:
        response = await client.post(url, headers=headers, json=payload)
        
    if response.status_code != 200:
        error_msg = response.json().get("msg", "Signup failed")
        raise HTTPException(status_code=400, detail=error_msg)
        
    return {"message": "User created successfully", "user": response.json()}

@app.post("/api/signin")
async def signin(user: AuthUser):
    # Supabase GoTrue endpoint for signin (password grant)
    url = f"{SUPABASE_URL}/auth/v1/token?grant_type=password"
    headers = {
        "apikey": SUPABASE_KEY,
        "Authorization": f"Bearer {SUPABASE_KEY}",
        "Content-Type": "application/json"
    }
    payload = {
        "email": user.email,
        "password": user.password
    }
    
    async with httpx.AsyncClient() as client:
        response = await client.post(url, headers=headers, json=payload)
        
    if response.status_code != 200:
        error_msg = response.json().get("error_description", "Invalid credentials.")
        raise HTTPException(status_code=401, detail=error_msg)
        
    data = response.json()
    return {
        "message": "Signed in successfully", 
        "access_token": data.get("access_token"),
        "user": data.get("user")
    }

@app.get("/")
def read_root():
    return {"message": "MangaLearn API is running!"}
