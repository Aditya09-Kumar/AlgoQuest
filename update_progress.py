import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\backend\progress\views.py"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Update _get_profile to calculate durations
# Around line 330:
#             lessons = [l for l in module.lessons.all() if l.is_published]
#             m_total = len(lessons)
#             m_completed = sum(1 for l in lessons if l.id in completed_lesson_ids)

old_loop = """            for module in modules:
                lessons = [l for l in module.lessons.all() if l.is_published]
                m_total = len(lessons)
                m_completed = sum(1 for l in lessons if l.id in completed_lesson_ids)
                cohort_total += m_total
                cohort_completed_count += m_completed"""

new_loop = """            cohort_total_duration = 0
            cohort_completed_duration = 0

            for module in modules:
                lessons = [l for l in module.lessons.all() if l.is_published]
                m_total = len(lessons)
                m_completed = sum(1 for l in lessons if l.id in completed_lesson_ids)
                
                m_total_duration = sum(l.estimated_duration_seconds for l in lessons)
                m_completed_duration = sum(l.estimated_duration_seconds for l in lessons if l.id in completed_lesson_ids)
                
                cohort_total += m_total
                cohort_completed_count += m_completed
                cohort_total_duration += m_total_duration
                cohort_completed_duration += m_completed_duration"""

content = content.replace("        for module in modules:\n            lessons = [l for l in module.lessons.all() if l.is_published]\n            m_total = len(lessons)\n            m_completed = sum(1 for l in lessons if l.id in completed_lesson_ids)\n            cohort_total += m_total\n            cohort_completed_count += m_completed", new_loop)

# Append to modules_data.append({
old_module_dict = """                'id': module.id,
                'title': module.title,
                'order': module.order,
                'lessonsCompleted': m_completed,
                'totalLessons': m_total,"""
new_module_dict = """                'id': module.id,
                'title': module.title,
                'order': module.order,
                'lessonsCompleted': m_completed,
                'totalLessons': m_total,
                'totalDuration': m_total_duration,
                'completedDuration': m_completed_duration,
                'remainingDuration': m_total_duration - m_completed_duration,"""
content = content.replace(old_module_dict, new_module_dict)

# Append to enrollment_data.append({
old_enrollment_dict = """            'lessonsCompleted': cohort_completed_count,
            'totalLessons': cohort_total,
            'progressPercent': progress_pct,
            'modules': modules_data,"""
new_enrollment_dict = """            'lessonsCompleted': cohort_completed_count,
            'totalLessons': cohort_total,
            'progressPercent': progress_pct,
            'totalDuration': cohort_total_duration,
            'completedDuration': cohort_completed_duration,
            'remainingDuration': cohort_total_duration - cohort_completed_duration,
            'modules': modules_data,"""
content = content.replace(old_enrollment_dict, new_enrollment_dict)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Updated progress/views.py")
