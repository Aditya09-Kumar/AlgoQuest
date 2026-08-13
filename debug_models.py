import re
models_path = r"c:\ISSUES\AlgoQuest-LMS\backend\curriculum\models.py"

with open(models_path, "r", encoding="utf-8") as f:
    content = f.read()

content = content.replace("except Exception as e:\n                pass # Fail silently", "except Exception as e:\n                import traceback; traceback.print_exc()\n                pass # Fail silently")

with open(models_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Added traceback to models.py")
