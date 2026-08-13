import os
import django
import sys

# Setup django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from curriculum.models import Video

videos = Video.objects.all()
updated_count = 0

print(f"Checking {videos.count()} videos...")

for video in videos:
    # Set to 0 to force extraction logic we just wrote
    original_duration = video.duration_seconds
    video.duration_seconds = 0
    video.save()
    
    if video.duration_seconds > 0 and video.duration_seconds != original_duration:
        updated_count += 1
        print(f"Updated '{video.title}' to {video.duration_seconds}s")

print(f"Successfully backfilled {updated_count} videos.")
