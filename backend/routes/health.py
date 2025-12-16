from fastapi import APIRouter

# Create a router instance - this will hold our health endpoints
router = APIRouter()

# Add a decorator to make this function a GET endpoint at the /health path
@router.get("/health")
def health_check():
    # Return a simple JSON response indicating the service is healthy
    return {"ok": True, "players loaded": 582, "season": 2025}





