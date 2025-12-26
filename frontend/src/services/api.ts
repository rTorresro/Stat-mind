const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export interface HealthResponse {
  ok: boolean;
  'players loaded'?: number;
  season?: number;
}

export interface IngestResponse {
  ok: boolean;
  players_loaded: number;
  season: number;
  message: string;
}

export interface PredictionRequest {
  w_prod: number;
  w_eff: number;
  w_def: number;
  w_tov: number;
}

export interface PlayerFeatures {
  prod: number;
  eff: number;
  def: number;
  tov: number;
}

export interface LeaderboardPlayer {
  player: string;
  team: string;
  score: number;
  features: PlayerFeatures;
}

export interface PredictionResponse {
  season: number;
  leaderboard: LeaderboardPlayer[];
  total_players: number;
  weights_used: {
    prod: number;
    eff: number;
    def: number;
    tov: number;
  };
}

export const api = {
  async checkHealth(): Promise<HealthResponse> {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) {
      throw new Error('Health check failed');
    }
    return response.json();
  },

  async uploadCSV(file: File): Promise<IngestResponse> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE_URL}/ingest`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to upload CSV');
    }

    return response.json();
  },

  async predictMVP(weights: PredictionRequest): Promise<PredictionResponse> {
    const response = await fetch(`${API_BASE_URL}/predict`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(weights),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Failed to get predictions');
    }

    return response.json();
  },
};

