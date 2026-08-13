import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from rest_framework.test import APIClient
from django.contrib.auth import get_user_model
import re

User = get_user_model()
c = APIClient(SERVER_NAME='localhost')
user = User.objects.get(email='student@algoquest.com')
c.force_authenticate(user=user)

response = c.post('/api/curriculum/lessons/1/generate-flashcards')
content = response.content.decode('utf-8')
match = re.search(r'<textarea id="traceback_area".*?>(.*?)</textarea>', content, re.DOTALL)
if match:
    print(match.group(1))
else:
    print("No traceback found, status code:", response.status_code)
    print(content[:500])
