import re
models_path = r"c:\ISSUES\AlgoQuest-LMS\backend\curriculum\models.py"
with open(models_path, "r", encoding="utf-8") as f:
    content = f.read()

# Remove the old static mcq duration logic in Lesson.save
old_lesson_save = """            elif self.lesson_type == 'mcq':
                self.estimated_duration_seconds = 600  # 10 mins (we can refine this based on question count later)"""

content = content.replace(old_lesson_save, "")

# Add save and delete overrides to MCQ
mcq_save_delete = """    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        if self.lesson and self.lesson.lesson_type == 'mcq':
            self.lesson.estimated_duration_seconds = self.lesson.mcqs.count() * 120
            self.lesson.save(update_fields=['estimated_duration_seconds'])

    def delete(self, *args, **kwargs):
        lesson = self.lesson
        super().delete(*args, **kwargs)
        if lesson and lesson.lesson_type == 'mcq':
            lesson.estimated_duration_seconds = lesson.mcqs.count() * 120
            lesson.save(update_fields=['estimated_duration_seconds'])
"""

old_mcq_meta = """    class Meta:
        ordering = ['order']"""

content = content.replace(old_mcq_meta, mcq_save_delete + "\n" + old_mcq_meta)

with open(models_path, "w", encoding="utf-8") as f:
    f.write(content)
