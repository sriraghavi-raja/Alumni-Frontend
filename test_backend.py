#!/usr/bin/env python3
"""
Simple Test Backend Server
This is a minimal FastAPI server to test mobile connectivity
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import uvicorn

# Create FastAPI app
app = FastAPI(title="Alumni Management API", version="1.0.0")

# Add CORS middleware to allow mobile connections
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your app's origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models
class LoginRequest(BaseModel):
    email: str
    password: str

class LoginResponse(BaseModel):
    access_token: str
    refresh_token: str
    user: dict

class User(BaseModel):
    email: str
    full_name: str
    role: str

# Mock user data for testing
MOCK_USERS = {
    "test@example.com": {
        "email": "test@example.com",
        "password": "password123",
        "full_name": "Test User",
        "role": "admin"
    },
    "alumni@example.com": {
        "email": "alumni@example.com", 
        "password": "alumni123",
        "full_name": "John Alumni",
        "role": "alumni"
    }
}

@app.get("/")
async def root():
    return {"message": "Alumni Management API is running!", "status": "success"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "message": "Server is running"}

@app.post("/users/login", response_model=LoginResponse)
async def login(login_data: LoginRequest):
    """Login endpoint for testing"""
    email = login_data.email
    password = login_data.password
    
    # Check if user exists
    if email not in MOCK_USERS:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    user_data = MOCK_USERS[email]
    
    # Check password (in real app, this would be hashed)
    if user_data["password"] != password:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    # Generate mock tokens
    access_token = f"mock_access_token_{email}"
    refresh_token = f"mock_refresh_token_{email}"
    
    return LoginResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        user={
            "email": user_data["email"],
            "full_name": user_data["full_name"],
            "role": user_data["role"]
        }
    )

@app.get("/users/me")
async def get_current_user():
    """Get current user info"""
    return {
        "email": "test@example.com",
        "full_name": "Test User",
        "role": "admin"
    }

@app.get("/events/")
async def list_events():
    """List events endpoint"""
    return [
        {
            "id": "1",
            "title": "Test Event",
            "description": "This is a test event",
            "event_type": "webinar",
            "is_active": True
        }
    ]

if __name__ == "__main__":
    print("🚀 Starting Test Backend Server...")
    print("=" * 50)
    print("🌐 Server will be accessible at:")
    print("   • http://localhost:8000 (from this computer)")
    print("   • http://192.168.5.113:8000 (from mobile devices)")
    print()
    print("📱 Test with these credentials:")
    print("   Email: test@example.com")
    print("   Password: password123")
    print()
    print("🔧 Starting server...")
    print("=" * 50)
    
    uvicorn.run(
        "test_backend:app",
        host="0.0.0.0",  # This allows connections from any IP
        port=8000,
        reload=True,
        log_level="info"
    )
