from app.features import (
    calculate_prod, calculate_eff, calculate_def, calculate_tov,
    calculate_z_scores, normalize_weights
)


def calculate_mvp_scores(cached_data, weights):
    """
    Calculate MVP scores for all players using weighted features and z-scores.
    
    Args:
        cached_data: List of player dictionaries from ingest
        weights: List of weights [w_prod, w_eff, w_def, w_tov]
    
    Returns:
        List of player dictionaries with scores and z-scores
    """
    if not cached_data:
        return []
    
    # Normalize weights to sum to 1
    normalized_weights = normalize_weights(weights)
    w_prod, w_eff, w_def, w_tov = normalized_weights
    
    # Calculate features for all players
    player_features = []
    for player in cached_data:
        features = {
            'player': player['player'],
            'team': player['team'],
            'prod': calculate_prod(player),
            'eff': calculate_eff(player),
            'def': calculate_def(player),
            'tov': calculate_tov(player)
        }
        player_features.append(features)
    
    # Extract feature values for z-score calculation
    prod_values = [p['prod'] for p in player_features]
    eff_values = [p['eff'] for p in player_features]
    def_values = [p['def'] for p in player_features]
    tov_values = [p['tov'] for p in player_features]
    
    # Calculate z-scores for each feature
    prod_z_scores = calculate_z_scores(prod_values)
    eff_z_scores = calculate_z_scores(eff_values)
    def_z_scores = calculate_z_scores(def_values)
    tov_z_scores = calculate_z_scores(tov_values)
    
    # Calculate final scores and add z-scores to each player
    scored_players = []
    for i, player in enumerate(player_features):
        # Calculate weighted score (subtract turnovers since they're bad)
        score = (
            w_prod * prod_z_scores[i] +
            w_eff * eff_z_scores[i] +
            w_def * def_z_scores[i] -
            w_tov * tov_z_scores[i]  # Subtract turnovers
        )
        
        scored_player = {
            'player': player['player'],
            'team': player['team'],
            'score': round(score, 2),
            'features': {
                'prod': round(prod_z_scores[i], 2),
                'eff': round(eff_z_scores[i], 2),
                'def': round(def_z_scores[i], 2),
                'tov': round(tov_z_scores[i], 2)
            }
        }
        scored_players.append(scored_player)
    
    return scored_players


def create_leaderboard(cached_data, weights, top_n=25):
    """
    Create a sorted leaderboard of top players.
    
    Args:
        cached_data: List of player dictionaries from ingest
        weights: List of weights [w_prod, w_eff, w_def, w_tov]
        top_n: Number of top players to return
    
    Returns:
        Dictionary with season and leaderboard
    """
    if not cached_data:
        return {
            "season": None,
            "leaderboard": [],
            "message": "No data available. Please upload CSV data first."
        }
    
    # Calculate scores for all players
    scored_players = calculate_mvp_scores(cached_data, weights)
    
    # Sort by score (highest first)
    sorted_players = sorted(scored_players, key=lambda x: x['score'], reverse=True)
    
    # Get top N players
    top_players = sorted_players[:top_n]
    
    # Extract season from first player (assuming all players are from same season)
    season = cached_data[0]['season'] if cached_data else None
    
    return {
        "season": season,
        "leaderboard": top_players,
        "total_players": len(scored_players),
        "weights_used": {
            "prod": weights[0],
            "eff": weights[1], 
            "def": weights[2],
            "tov": weights[3]
        }
    }
