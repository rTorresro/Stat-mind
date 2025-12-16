from fastapi import APIRouter, UploadFile, File, HTTPException
import sys
import os

# Add the backend directory to Python path
backend_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, backend_dir)

from app.ingest import load_csv_data
from app.db import store_data

# Create router for ingest endpoints
router = APIRouter()


@router.post("/ingest")
async def ingest_csv(file: UploadFile = File(...)):
    """
    Upload and process a CSV file containing player statistics.
    Returns information about the processed data.
    """
    # Check if the uploaded file is a CSV
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="File must be a CSV")
    
    try:
        # Read the uploaded file content
        content = await file.read()
        
        # Create a temporary file path (you could also process in memory)
        import tempfile
        import os
        
        with tempfile.NamedTemporaryFile(mode='wb', suffix='.csv', delete=False) as temp_file:
            temp_file.write(content)
            temp_file_path = temp_file.name
        
        try:
            # Process the CSV file
            clean_data, season = load_csv_data(temp_file_path)
            
            # Store the data in cache
            store_data(clean_data)
            
            # Return success response
            return {
                "ok": True,
                "players_loaded": len(clean_data),
                "season": season,
                "message": f"Successfully loaded {len(clean_data)} players for season {season}"
            }
            
        finally:
            # Clean up temporary file
            os.unlink(temp_file_path)
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing CSV: {str(e)}")
