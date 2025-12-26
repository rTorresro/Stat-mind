import { useState, useEffect } from 'react';
import FileUpload from './components/FileUpload';
import WeightControls from './components/WeightControls';
import Leaderboard from './components/Leaderboard';
import { api } from './services/api';
import type { PredictionRequest, PredictionResponse, IngestResponse } from './services/api';

function App() {
  const [predictionData, setPredictionData] = useState<PredictionResponse | null>(null);
  const [weights, setWeights] = useState<PredictionRequest>({
    w_prod: 50,
    w_eff: 20,
    w_def: 20,
    w_tov: 10,
  });
  const [isPredicting, setIsPredicting] = useState(false);
  const [uploadData, setUploadData] = useState<IngestResponse | null>(null);
  const [healthStatus, setHealthStatus] = useState<{ ok: boolean; season?: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkHealth();
  }, []);

  const checkHealth = async () => {
    try {
      const health = await api.checkHealth();
      setHealthStatus(health);
    } catch (err) {
      console.error('Health check failed:', err);
    }
  };

  const handleUploadSuccess = (data: IngestResponse) => {
    setUploadData(data);
    setError(null);
    // Optionally auto-predict after upload
    // handlePredict();
  };

  const handlePredict = async () => {
    setIsPredicting(true);
    setError(null);

    try {
      const result = await api.predictMVP(weights);
      setPredictionData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get predictions');
      setPredictionData(null);
    } finally {
      setIsPredicting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                StatMind
              </h1>
              <p className="text-gray-600 mt-1">Basketball MVP Prediction System</p>
            </div>
            {healthStatus && (
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${healthStatus.ok ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className="text-sm text-gray-600">
                  {healthStatus.ok ? 'Connected' : 'Disconnected'}
                </span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-red-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-800">{error}</p>
              </div>
            </div>
          </div>
        )}

        {uploadData && (
          <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-green-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-green-800 font-semibold">{uploadData.message}</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Upload & Controls */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Upload Data</h2>
              <FileUpload onUploadSuccess={handleUploadSuccess} />
            </div>

            <WeightControls
              weights={weights}
              onChange={setWeights}
              onPredict={handlePredict}
              isPredicting={isPredicting}
            />
          </div>

          {/* Right Column - Leaderboard */}
          <div className="lg:col-span-2">
            <Leaderboard data={predictionData} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            StatMind MVP Prediction System - Powered by FastAPI & React
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
