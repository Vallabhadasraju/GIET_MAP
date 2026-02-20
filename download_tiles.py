import os
import math
import requests

# GIET college bounding box (latitude, longitude)
min_lat, min_lon = 17.052805, 81.86344
max_lat, max_lon = 17.072413, 81.87285
zoom = 17

tile_dir = "tiles"

def deg2num(lat_deg, lon_deg, zoom):
    lat_rad = math.radians(lat_deg)
    n = 2.0 ** zoom
    xtile = int((lon_deg + 180.0) / 360.0 * n)
    ytile = int((1.0 - math.log(math.tan(lat_rad) + (1 / math.cos(lat_rad))) / math.pi) / 2.0 * n)
    return (xtile, ytile)

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/115.0"
}

x_start, y_start = deg2num(max_lat, min_lon, zoom)
x_end, y_end = deg2num(min_lat, max_lon, zoom)

os.makedirs(tile_dir, exist_ok=True)

for x in range(x_start, x_end + 1):
    for y in range(y_start, y_end + 1):
        url = f"https://tile.openstreetmap.org/{zoom}/{x}/{y}.png"
        path = os.path.join(tile_dir, f"{zoom}_{x}_{y}.png")

        if os.path.exists(path):
            print(f"Skipped (already exists): {url}")
            continue

        try:
            response = requests.get(url, headers=headers)
            if response.status_code == 200:
                with open(path, "wb") as f:
                    f.write(response.content)
                print(f"Downloaded: {url}")
            else:
                print(f"Failed ({response.status_code}): {url}")
        except Exception as e:
            print(f"Error downloading {url}: {e}")
