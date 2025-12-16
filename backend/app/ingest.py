import csv
from pathlib import Path


def load_csv_data(file_path=None):
    """
    Load and clean CSV data from a file path.
    If no file_path is provided, uses the default datasheet.csv
    Returns a tuple of (clean_data, season)
    """
    # Use provided file path or default to datasheet.csv
    if file_path:
        csv_path = Path(file_path)
    else:
        csv_path = Path(__file__).parent.parent.parent / "data" / "datasheet.csv"

    # List of all required columns 
    column_checker = [
        'player',
        'team',
        'pts',
        'reb',
        'ast',
        'tov',
        'stl',
        'blk',
        'stl_blk',
        'min',
        'ft_pct',
        'fg_pct',
        'season'
    ]

    # Open and process CSV file
    with open(csv_path, newline='') as file:
        reader = csv.reader(file)
        first_line = next(reader)
    
        # Check if CSV has all required columns 
        if first_line != column_checker:
            raise ValueError("CSV does not have all required columns.")

        # Define which columns should be converted to numbers
        numeric_columns = ['pts', 'reb', 'ast', 'tov', 'stl', 'blk', 'stl_blk', 'min', 'ft_pct', 'fg_pct', 'season']
    
        # Convert string values to appropriate number types
        clean_data = []
    
        for line in reader:
            row_dict = {}
            # Loop through each column and value together
            for column_name, value in zip(first_line, line):
                if column_name in numeric_columns:
                    # Convert to float for most numeric columns, int for season
                    if column_name == 'season':
                        row_dict[column_name] = int(value) if value else None
                    else:
                        row_dict[column_name] = float(value) if value else None
                else:
                    # Keep as string for non-numeric columns
                    row_dict[column_name] = value
        
            clean_data.append(row_dict)
    
    # Extract season from the first row (assuming all rows have the same season)
    season = clean_data[0]['season'] if clean_data else None
    
    return clean_data, season


# Test the function when running this file directly
if __name__ == "__main__":
    data, season = load_csv_data()
    print(f"Successfully loaded {len(data)} rows for season {season}")
    print(f"First row example: {data[0]}")


        



    

    

    

    








