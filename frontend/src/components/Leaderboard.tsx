import type { PredictionResponse, LeaderboardPlayer } from '../services/api';

interface LeaderboardProps {
  data: PredictionResponse | null;
}

export default function Leaderboard({ data }: LeaderboardProps) {
  if (!data) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <p className="text-gray-500 text-lg">
          Upload CSV data and configure weights to see MVP predictions
        </p>
      </div>
    );
  }

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'bg-yellow-100 border-yellow-400 text-yellow-900';
    if (rank === 2) return 'bg-gray-100 border-gray-300 text-gray-700';
    if (rank === 3) return 'bg-orange-100 border-orange-400 text-orange-900';
    return 'bg-white border-gray-200 text-gray-800';
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  const formatZScore = (score: number) => {
    return score >= 0 ? `+${score.toFixed(2)}` : score.toFixed(2);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-3xl font-bold text-gray-800">MVP Leaderboard</h2>
          <div className="text-right">
            <p className="text-sm text-gray-600">Season {data.season}</p>
            <p className="text-xs text-gray-500">
              {data.leaderboard.length} of {data.total_players} players
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Rank</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Player</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Team</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">Score</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">Production</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">Efficiency</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">Defense</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">Turnovers</th>
            </tr>
          </thead>
          <tbody>
            {data.leaderboard.map((player: LeaderboardPlayer, index: number) => {
              const rank = index + 1;
              return (
                <tr
                  key={`${player.player}-${rank}`}
                  className={`
                    border-b border-gray-100 hover:bg-gray-50 transition-colors
                    ${getRankColor(rank)}
                  `}
                >
                  <td className="py-4 px-4">
                    <span className="font-bold text-lg">{getRankBadge(rank)}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-semibold text-gray-900">{player.player}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-gray-600">{player.team}</span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="font-bold text-lg text-primary-600">
                      {player.score.toFixed(2)}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span
                      className={`font-medium ${
                        player.features.prod >= 0 ? 'text-blue-600' : 'text-blue-400'
                      }`}
                    >
                      {formatZScore(player.features.prod)}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span
                      className={`font-medium ${
                        player.features.eff >= 0 ? 'text-green-600' : 'text-green-400'
                      }`}
                    >
                      {formatZScore(player.features.eff)}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span
                      className={`font-medium ${
                        player.features.def >= 0 ? 'text-purple-600' : 'text-purple-400'
                      }`}
                    >
                      {formatZScore(player.features.def)}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span
                      className={`font-medium ${
                        player.features.tov >= 0 ? 'text-red-600' : 'text-green-600'
                      }`}
                    >
                      {formatZScore(player.features.tov)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          <div>
            <span className="font-semibold">Weights Used:</span>
            <span className="ml-2">
              Prod: {data.weights_used.prod}%, Eff: {data.weights_used.eff}%, Def: {data.weights_used.def}%, TOV: {data.weights_used.tov}%
            </span>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          * Z-scores show how many standard deviations above/below the mean each player is for that metric
        </p>
      </div>
    </div>
  );
}

