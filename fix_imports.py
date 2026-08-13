import re
models_path = r"c:\ISSUES\AlgoQuest-LMS\backend\curriculum\models.py"

with open(models_path, "r", encoding="utf-8") as f:
    content = f.read()

import_block = """import mutagen
import yt_dlp
"""

content = import_block + content

with open(models_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Added imports to models.py")
