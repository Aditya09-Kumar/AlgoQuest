import re

serializers_file = r"c:\ISSUES\AlgoQuest-LMS\backend\curriculum\serializers.py"
views_file = r"c:\ISSUES\AlgoQuest-LMS\backend\progress\views.py"

# Fix serializers.py
with open(serializers_file, "r", encoding="utf-8") as f:
    ser = f.read()

# Fix LockedLessonSerializer double declaration
ser = ser.replace(
    "    estimatedDurationSeconds = serializers.IntegerField(source='estimated_duration_seconds')\n    estimatedDurationSeconds = serializers.IntegerField(source='estimated_duration_seconds')",
    "    estimatedDurationSeconds = serializers.IntegerField(source='estimated_duration_seconds')"
)
# Fix LessonSerializer duplicate field in Meta
ser = ser.replace(
    "'isFreePreview', 'estimatedDurationSeconds', 'estimatedDurationSeconds', 'completed'",
    "'isFreePreview', 'estimatedDurationSeconds', 'completed'"
)

with open(serializers_file, "w", encoding="utf-8") as f:
    f.write(ser)

# Fix views.py
with open(views_file, "r", encoding="utf-8") as f:
    views = f.read()

# Fix indentation of the cohort duration logic
bad_indent = """        cohort_completed_count = 0

            cohort_total_duration = 0
            cohort_completed_duration = 0

            for module in modules:"""
good_indent = """        cohort_completed_count = 0

        cohort_total_duration = 0
        cohort_completed_duration = 0

        for module in modules:"""

views = views.replace(bad_indent, good_indent)

bad_loop_indent = """                lessons = [l for l in module.lessons.all() if l.is_published]
                m_total = len(lessons)
                m_completed = sum(1 for l in lessons if l.id in completed_lesson_ids)
                
                m_total_duration = sum(l.estimated_duration_seconds for l in lessons)
                m_completed_duration = sum(l.estimated_duration_seconds for l in lessons if l.id in completed_lesson_ids)
                
                cohort_total += m_total
                cohort_completed_count += m_completed
                cohort_total_duration += m_total_duration
                cohort_completed_duration += m_completed_duration"""
good_loop_indent = """            lessons = [l for l in module.lessons.all() if l.is_published]
            m_total = len(lessons)
            m_completed = sum(1 for l in lessons if l.id in completed_lesson_ids)
            
            m_total_duration = sum(l.estimated_duration_seconds for l in lessons)
            m_completed_duration = sum(l.estimated_duration_seconds for l in lessons if l.id in completed_lesson_ids)
            
            cohort_total += m_total
            cohort_completed_count += m_completed
            cohort_total_duration += m_total_duration
            cohort_completed_duration += m_completed_duration"""
            
views = views.replace(bad_loop_indent, good_loop_indent)

with open(views_file, "w", encoding="utf-8") as f:
    f.write(views)

print("Fixed backend")
