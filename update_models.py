import re

models_path = r"c:\ISSUES\AlgoQuest-LMS\backend\curriculum\models.py"

with open(models_path, "r", encoding="utf-8") as f:
    content = f.read()

# Make sure to import mutagen and yt_dlp
import_block = """from django.core.exceptions import ValidationError
import mutagen
import yt_dlp
"""

content = content.replace("from django.core.exceptions import ValidationError", import_block)

old_save = """    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        # Sync duration back to the lesson
        if self.lesson and self.lesson.estimated_duration_seconds != self.duration_seconds:
            self.lesson.estimated_duration_seconds = self.duration_seconds
            self.lesson.save(update_fields=['estimated_duration_seconds'])"""

new_save = """    def save(self, *args, **kwargs):
        # Extract duration before saving if it is 0
        if not self.duration_seconds or self.duration_seconds == 0:
            try:
                # 1. Check local file upload
                if self.video_file:
                    self.video_file.open()
                    audio_info = mutagen.File(self.video_file, easy=True)
                    if audio_info and audio_info.info:
                        self.duration_seconds = int(audio_info.info.length)
                # 2. Check YouTube URL
                elif self.video_url and ('youtube.com' in self.video_url or 'youtu.be' in self.video_url):
                    ydl_opts = {'quiet': True, 'no_warnings': True}
                    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
                        info_dict = ydl.extract_info(self.video_url, download=False)
                        if info_dict and 'duration' in info_dict:
                            self.duration_seconds = int(info_dict['duration'])
            except Exception as e:
                pass # Fail silently and keep it at 0 if extraction fails

        super().save(*args, **kwargs)
        # Sync duration back to the lesson
        if self.lesson and self.lesson.estimated_duration_seconds != self.duration_seconds:
            self.lesson.estimated_duration_seconds = self.duration_seconds
            self.lesson.save(update_fields=['estimated_duration_seconds'])"""

content = content.replace(old_save, new_save)

with open(models_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Updated models.py")
