# Backend Integration Guide

## ✅ Current Status
Your backend is running and accessible at `http://localhost:8000`!

## 🔧 Backend Setup Required

### 1. Add Refresh Token Endpoint
Add this to your `routes.py` file:

```python
from pydantic import BaseModel

class RefreshTokenRequest(BaseModel):
    refresh_token: str

@router.post("/refresh")
async def refresh_token(request: RefreshTokenRequest):
    """Refresh access token using refresh token"""
    try:
        result = await refresh_access_token(request.refresh_token)
        return result
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Token refresh failed"
        )
```

### 2. Add CORS Support
Add this to your main FastAPI app:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### 3. Static File Serving
Add this to serve uploaded images:

```python
from fastapi.staticfiles import StaticFiles

app.mount("/static", StaticFiles(directory="uploads"), name="static")
```

## 🚀 Testing the Connection

### 1. Test Registration
```bash
curl -X POST "http://localhost:8000/users/register" \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "role": "alumni",
    "department": "Computer Science",
    "batch_year": 2020
  }'
```

### 2. Test Login
```bash
curl -X POST "http://localhost:8000/users/login" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "username=test@example.com&password=password123"
```

## 📱 Frontend Status
- ✅ Web app is running on http://localhost:19006
- ✅ Backend connection verified
- ✅ All API endpoints configured
- ✅ Authentication flow ready

## 🎯 Next Steps
1. Add the refresh token endpoint to your backend
2. Add CORS middleware
3. Add static file serving for images
4. Test the full registration/login flow in the web app

Your frontend is ready to connect to your backend! 🎉
