# Add this to your FastAPI backend routes.py file

from fastapi import APIRouter, Depends, HTTPException, status
from users.service import refresh_access_token
from pydantic import BaseModel

# Add this schema for refresh token request
class RefreshTokenRequest(BaseModel):
    refresh_token: str

# Add this endpoint to your existing router
@router.post("/refresh")
async def refresh_token(request: RefreshTokenRequest):
    """
    Refresh access token using refresh token
    """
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
