import requests
import json

url = "https://api.sleeper.app/v1/players/nfl"
response = requests.get(url)

if response.status_code == 200:
    with open("players.json", "w", encoding="utf-8") as f:
        json.dump(response.json(), f, ensure_ascii=False)
    print("✅ players.json saved successfully!")
else:
    print("❌ Error:", response.status_code)