import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\backend\curriculum\migrations\0012_lesson_estimated_duration_seconds.py"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

backfill_func = """
def backfill_estimated_duration(apps, schema_editor):
    Lesson = apps.get_model('curriculum', 'Lesson')
    Video = apps.get_model('curriculum', 'Video')
    
    # Backfill videos
    for video in Video.objects.select_related('lesson').all():
        if video.lesson and video.duration_seconds > 0:
            video.lesson.estimated_duration_seconds = video.duration_seconds
            video.lesson.save(update_fields=['estimated_duration_seconds'])
            
    # Backfill notes and MCQs
    for lesson in Lesson.objects.filter(estimated_duration_seconds=0):
        if lesson.lesson_type == 'notes':
            lesson.estimated_duration_seconds = 300
        elif lesson.lesson_type == 'mcq':
            lesson.estimated_duration_seconds = 600
        lesson.save(update_fields=['estimated_duration_seconds'])

def reverse_backfill(apps, schema_editor):
    pass
"""

# Insert functions before the class Migration
content = content.replace("class Migration(migrations.Migration):", backfill_func + "\nclass Migration(migrations.Migration):")

# Add the RunPython operation to the operations list
operations_idx = content.find("operations = [")
bracket_idx = content.find("]", operations_idx)
run_python_op = ",\n        migrations.RunPython(backfill_estimated_duration, reverse_backfill)"
content = content[:bracket_idx] + run_python_op + content[bracket_idx:]

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Updated migration")
