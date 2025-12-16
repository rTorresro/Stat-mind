from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import health, ingest, predict

# Create the main FastAPI application instance
app = FastAPI()

# Add CORS middleware to allow cross-origin requests (needed for frontend to talk to backend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow requests from any origin
    allow_credentials=True,  # Allow cookies and authentication headers
    allow_methods=["*"],  # Allow all HTTP methods (GET, POST, etc.)
    allow_headers=["*"],  # Allow all headers
)

# Include the routers - this connects all routes to our main app
app.include_router(health.router)
app.include_router(ingest.router)
app.include_router(predict.router)



