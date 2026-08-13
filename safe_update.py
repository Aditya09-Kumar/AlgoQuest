import re

models_path = r"c:\ISSUES\AlgoQuest-LMS\backend\curriculum\models.py"
with open(models_path, "r", encoding="utf-8") as f:
    content = f.read()

lesson_old_save = """    def save(self, *args, **kwargs):
        # Initialize default duration if not set
        if not self.estimated_duration_seconds:
            if self.lesson_type == 'notes':
                self.estimated_duration_seconds = 300  # 5 mins
            elif self.lesson_type == 'mcq':
                self.estimated_duration_seconds = 600  # 10 mins (we can refine this based on question count later)
        super().save(*args, **kwargs)"""

lesson_new_save = """    def update_estimated_duration(self, save=True):
        total = 0
        if hasattr(self, 'video') and self.video.duration_seconds:
            total += self.video.duration_seconds
        if self.pk:
            total += self.mcqs.count() * 120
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

content = content.replace(lesson_old_save, lesson_new_save)

video_old_sync = """        # Sync duration back to the lesson
        if self.lesson and self.lesson.estimated_duration_seconds != self.duration_seconds:
            self.lesson.estimated_duration_seconds = self.duration_seconds
            self.lesson.save(update_fields=['estimated_duration_seconds'])"""

video_new_sync = """        # Sync duration back to the lesson
        if self.lesson:
            self.lesson.update_estimated_duration(save=True)"""

content = content.replace(video_old_sync, video_new_sync)

mcq_meta = """    class Meta:
        ordering = ['order']
        verbose_name = 'MCQ'
        verbose_name_plural = 'MCQs'"""

mcq_save_delete = """    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        if self.lesson:
            self.lesson.update_estimated_duration(save=True)

    def delete(self, *args, **kwargs):
        lesson = self.lesson
        super().delete(*args, **kwargs)
        if lesson:
            lesson.update_estimated_duration(save=True)
"""

content = content.replace(mcq_meta, mcq_save_delete + "\n" + mcq_meta)

with open(models_path, "w", encoding="utf-8") as f:
    f.write(content)
