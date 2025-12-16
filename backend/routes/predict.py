from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import sys
import os

# Add the backend directory to Python path
backend_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, backend_dir)

from app.db import get_data
from app.scoring import create_leaderboard

# Create router for predict endpoints
router = APIRouter()


class PredictionRequest(BaseModel):
    """Request model for prediction weights"""
    w_prod: int = 50
    w_eff: int = 20
    w_def: int = 20
    w_tov: int = 10


@router.post("/predict")
async def predict_mvp(request: PredictionRequest):
    """
    Predict MVP rankings based on weighted features.
    
    Request body should contain weights for each feature:
    - w_prod: Weight for production (0-100)
    - w_eff: Weight for efficiency (0-100) 
    - w_def: Weight for defense (0-100)
    - w_tov: Weight for turnovers (0-100)
    
    Returns a leaderboard of top 25 players with their scores and feature z-scores.
    """
    # Get cached data
    cached_data = get_data()
    
    if not cached_data:
        raise HTTPException(
            status_code=400, 
            detail="No data available. Please upload CSV data first using /ingest endpoint."
        )
    
    # Extract weights from request
    weights = [request.w_prod, request.w_eff, request.w_def, request.w_tov]
    
    # Validate weights
    if any(w < 0 or w > 100 for w in weights):
        raise HTTPException(
            status_code=400,
            detail="Weights must be between 0 and 100"
        )
    
    if sum(weights) == 0:
        raise HTTPException(
            status_code=400,
            detail="At least one weight must be greater than 0"
        )
    
    # Create leaderboard
    result = create_leaderboard(cached_data, weights)
    
    return result
