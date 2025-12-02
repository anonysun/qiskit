import urllib.request
import json

url = "http://localhost:5000/api/optimize"
data = {
    "tickers": ["AAPL", "PLTR", "TSLA", "GOOGL", "SCHG"],
    "risk_profile": 7
}
headers = {'Content-Type': 'application/json'}

try:
    req = urllib.request.Request(url, data=json.dumps(data).encode('utf-8'), headers=headers)
    with urllib.request.urlopen(req) as response:
        print(response.read().decode('utf-8'))
except urllib.error.HTTPError as e:
    print(f"HTTP Error: {e.code}")
    print(e.read().decode('utf-8'))
except Exception as e:
    print(f"Error: {e}")
