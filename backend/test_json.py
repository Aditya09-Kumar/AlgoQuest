import json
s = """{
  "back": "line1
line2"
}"""
try:
    print(json.loads(s, strict=False))
except Exception as e:
    print("Error:", e)
