# StatMind

FastAPI-based MVP prediction system for basketball players using weighted statistical features and z-score normalization.

## Features

- **CSV Data Ingestion**: Upload player statistics via CSV files
- **MVP Prediction**: Calculate MVP scores using customizable weighted features:
  - Production (points, assists, rebounds)
  - Efficiency (field goal percentage)
  - Defense (steals + blocks)
  - Turnovers (penalized)
- **Z-Score Normalization**: Statistical normalization for fair comparison across players
- **Leaderboard Generation**: Get ranked lists of top players

## API Endpoints

- `GET /health` - Health check endpoint
- `POST /ingest` - Upload CSV file with player statistics
- `POST /predict` - Get MVP predictions with customizable weights

## Setup

1. Create a virtual environment:
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install fastapi uvicorn python-multipart
```

3. Run the server:
```bash
uvicorn backend.app.main:app --reload
```

## Usage

1. Upload player data via `/ingest` endpoint with a CSV file
2. Request predictions via `/predict` endpoint with custom weights:
```json
{
  "w_prod": 50,
  "w_eff": 20,
  "w_def": 20,
  "w_tov": 10
}
```

## CSV Format

Required columns: `player`, `team`, `pts`, `reb`, `ast`, `tov`, `stl`, `blk`, `stl_blk`, `min`, `ft_pct`, `fg_pct`, `season`

