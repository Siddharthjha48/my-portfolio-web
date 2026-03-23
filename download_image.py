import urllib.request
import certifi
import ssl

url = "https://files.oaiusercontent.com/file-K1kY7B4a8y2sQzE4VvX5Fj?se=2026-03-16T17%3A44%3A16Z&sp=r&sv=2024-08-04&sr=b&rscc=max-age%3D604800%2C%20immutable%2C%20private&rscd=attachment%3B%20filename%3Db68d067c-d6d1-4433-8bdc-3fb0b3df2ba1.webp&sig=v23QG8LwA9y7E1bY23VzK4FvX5FjH8LwC9x2m4D1sE%3D"
file_path = "public/assets/images/profile.jpeg"

try:
    context = ssl.create_default_context(cafile=certifi.where())
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, context=context) as response, open(file_path, 'wb') as out_file:
        data = response.read()
        out_file.write(data)
    print("Download successful")
except Exception as e:
    print(f"Download failed: {e}")
