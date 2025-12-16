import statistics


def calculate_prod(player_data):
    """
    Calculate production score: 0.6 × pts + 0.25 × ast + 0.15 × reb
    """
    pts = player_data['pts']
    ast = player_data['ast']
    reb = player_data['reb']
    return 0.6 * pts + 0.25 * ast + 0.15 * reb


def calculate_eff(player_data):
    """
    Calculate efficiency score using field goal percentage
    """
    return player_data['fg_pct']


def calculate_def(player_data):
    """
    Calculate defense score using steals + blocks
    """
    return player_data['stl_blk']


def calculate_tov(player_data):
    """
    Calculate turnover score (this is bad, so we'll subtract it later)
    """
    return player_data['tov']


def calculate_z_scores(values):
    """
    Calculate z-scores for a list of values
    Formula: z = (value - mean) / standard_deviation
    """
    if not values:
        return []
    
    # Calculate mean and standard deviation
    mean_val = statistics.mean(values)
    
    # Handle case where all values are the same (std_dev = 0)
    try:
        std_dev = statistics.stdev(values)
        if std_dev == 0:
            # If all values are the same, return 0 for all z-scores
            return [0.0] * len(values)
    except statistics.StatisticsError:
        # If we can't calculate std_dev, return 0 for all z-scores
        return [0.0] * len(values)
    
    # Calculate z-scores
    z_scores = [(value - mean_val) / std_dev for value in values]
    return z_scores


def normalize_weights(weights):
    """
    Convert weights from percentages to fractions that sum to 1
    Example: [50, 20, 20, 10] -> [0.5, 0.2, 0.2, 0.1]
    """
    total = sum(weights)
    if total == 0:
        # If total is 0, return equal weights
        return [0.25, 0.25, 0.25, 0.25]
    
    return [weight / total for weight in weights]