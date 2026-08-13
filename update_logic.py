import re
models_path = r"c:\ISSUES\AlgoQuest-LMS\backend\curriculum\models.py"
with open(models_path, "r", encoding="utf-8") as f:
    content = f.read()

# I will define a property/method on Lesson to calculate total estimated duration
# and call it whenever Lesson, Video, or MCQ saves.

# Let's replace the whole save method on Lesson
old_lesson_save = """    def save(self, *args, **kwargs):
        # Initialize default duration if not set
        if not self.estimated_duration_seconds:
            if self.lesson_type == 'notes':
                self.estimated_duration_seconds = 300  # 5 mins
        super().save(*args, **kwargs)"""

new_lesson_save = """    def update_estimated_duration(self, save=True):
        total = 0
        # 1. Video duration
        if hasattr(self, 'video') and self.video.duration_seconds:
            total += self.video.duration_seconds
            
        # 2. MCQ duration (120s per question)
        if self.pk:
            mcq_count = self.mcqs.count()
            total += mcq_count * 120
            
        # 3. Notes duration (if no video and no mcq but it has notes, or if it is purely a notes lesson)
        if self.lesson_type == 'notes' and total == 0:
            total = 300
            
        if self.estimated_duration_seconds != total:
            self.estimated_duration_seconds = total
            if save and self.pk:
                self.save(update_fields=['estimated_duration_seconds'])

    def save(self, *args, **kwargs):
        is_new = self.pk is None
        super().save(*args, **kwargs)
        if is_new:
            self.update_estimated_duration(save=True)"""

content = content.replace(old_lesson_save, new_lesson_save)

# Let's replace MCQ save
old_mcq_save = """    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        if self.lesson and self.lesson.lesson_type == 'mcq':
            self.lesson.estimated_duration_seconds = self.lesson.mcqs.count() * 120
            self.lesson.save(update_fields=['estimated_duration_seconds'])

    def delete(self, *args, **kwargs):
        lesson = self.lesson
        super().delete(*args, **kwargs)
        if lesson and lesson.lesson_type == 'mcq':
            lesson.estimated_duration_seconds = lesson.mcqs.count() * 120
            lesson.save(update_fields=['estimated_duration_seconds'])"""

new_mcq_save = """    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        if self.lesson:
            self.lesson.update_estimated_duration(save=True)

    def delete(self, *args, **kwargs):
        lesson = self.lesson
        super().delete(*args, **kwargs)
        if lesson:
            lesson.update_estimated_duration(save=True)"""

content = content.replace(old_mcq_save, new_mcq_save)

# Update video save
old_video_save_tail = """        # Sync duration back to the lesson
        if self.lesson and self.lesson.estimated_duration_seconds != self.duration_seconds:
            self.lesson.estimated_duration_seconds = self.duration_seconds
            self.lesson.save(update_fields=['estimated_duration_seconds'])"""

new_video_save_tail = """        # Sync duration back to the lesson
        if self.lesson:
            self.lesson.update_estimated_duration(save=True)"""

content = content.replace(old_video_save_tail, new_video_save_tail)


with open(models_path, "w", encoding="utf-8") as f:
    f.write(content)
