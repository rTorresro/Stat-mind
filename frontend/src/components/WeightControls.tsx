import type { PredictionRequest } from '../services/api';

interface WeightControlsProps {
  weights: PredictionRequest;
  onChange: (weights: PredictionRequest) => void;
  onPredict: () => void;
  isPredicting: boolean;
}

export default function WeightControls({
  weights,
  onChange,
  onPredict,
  isPredicting,
}: WeightControlsProps) {
  const total = weights.w_prod + weights.w_eff + weights.w_def + weights.w_tov;

  const updateWeight = (key: keyof PredictionRequest, value: number) => {
    const newWeights = { ...weights, [key]: Math.max(0, Math.min(100, value)) };
    onChange(newWeights);
  };

  const weightConfigs = [
    {
      key: 'w_prod' as const,
      label: 'Production',
      description: 'Points, Assists, Rebounds',
      color: 'bg-blue-500',
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      key: 'w_eff' as const,
      label: 'Efficiency',
      description: 'Field Goal Percentage',
      color: 'bg-green-500',
      gradient: 'from-green-500 to-green-600',
    },
    {
      key: 'w_def' as const,
      label: 'Defense',
      description: 'Steals + Blocks',
      color: 'bg-purple-500',
      gradient: 'from-purple-500 to-purple-600',
    },
    {
      key: 'w_tov' as const,
      label: 'Turnovers',
      description: 'Penalty for Turnovers',
      color: 'bg-red-500',
      gradient: 'from-red-500 to-red-600',
    },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Configure MVP Weights
      </h2>

      <div className="space-y-6 mb-6">
        {weightConfigs.map((config) => (
          <div key={config.key}>
            <div className="flex justify-between items-center mb-2">
              <div>
                <label className="text-lg font-semibold text-gray-700">
                  {config.label}
                </label>
                <p className="text-sm text-gray-500">{config.description}</p>
              </div>
              <div className="flex items-center space-x-3">
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={weights[config.key]}
                  onChange={(e) =>
                    updateWeight(config.key, parseInt(e.target.value) || 0)
                  }
                  className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-center font-semibold focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <span className="text-gray-600 font-medium">%</span>
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={weights[config.key]}
              onChange={(e) =>
                updateWeight(config.key, parseInt(e.target.value))
              }
              className={`w-full h-3 rounded-lg appearance-none cursor-pointer bg-gradient-to-r ${config.gradient} opacity-80 hover:opacity-100 transition-opacity`}
              style={{
                background: `linear-gradient(to right, var(--tw-gradient-stops))`,
              }}
            />
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-medium text-gray-600">Total Weight:</span>
          <span
            className={`text-lg font-bold ${
              total === 0 ? 'text-red-600' : 'text-gray-800'
            }`}
          >
            {total}%
          </span>
        </div>

        <button
          onClick={onPredict}
          disabled={isPredicting || total === 0}
          className={`
            w-full py-3 px-6 rounded-lg font-semibold text-white
            transition-all duration-200 transform
            ${total === 0
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 hover:scale-105 shadow-lg hover:shadow-xl'
            }
            disabled:transform-none
          `}
        >
          {isPredicting ? (
            <span className="flex items-center justify-center">
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Calculating MVP...
            </span>
          ) : (
            'Predict MVP Rankings'
          )}
        </button>
      </div>
    </div>
  );
}

