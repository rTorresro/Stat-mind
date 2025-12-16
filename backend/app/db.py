cached_data = None

def store_data(data):
    global cached_data
    cached_data = data

def get_data():
    return cached_data