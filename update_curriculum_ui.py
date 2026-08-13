# -*- coding: utf-8 -*-
import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\routes\cohort.$slug.curriculum.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Update module header
old_module_header = """                <div className="flex items-center gap-2 mt-1">
                  <p className="text-xs text-muted">
                    {completedCount} / {module.lessons.length}
                  </p>"""
new_module_header = """                <div className="flex items-center gap-2 mt-1">
                  <p className="text-xs text-muted">
                    {completedCount} / {module.lessons.length}
                  </p>
                  {module.durationSeconds > 0 && (
                    <>
                      <span className="text-xs text-muted">&#8226;</span>
                      <p className="text-xs text-muted">{formatDuration(module.durationSeconds)}</p>
                    </>
                  )}"""
content = content.replace(old_module_header, new_module_header)

# Update lesson item
old_lesson_meta = """                          <p className="flex items-center gap-1 text-xs text-muted mt-0.5">
                            <LessonIcon type={lesson.lessonType} className="w-3 h-3" />
                            <span className="capitalize">{lesson.lessonType}</span>
                          </p>"""
new_lesson_meta = """                          <p className="flex items-center gap-1 text-xs text-muted mt-0.5">
                            <LessonIcon type={lesson.lessonType} className="w-3 h-3" />
                            <span className="capitalize">{lesson.lessonType}</span>
                            {lesson.estimatedDurationSeconds > 0 && (
                              <>
                                <span className="mx-1">&#8226;</span>
                                <span>{formatDuration(lesson.estimatedDurationSeconds)}</span>
                              </>
                            )}
                          </p>"""
content = content.replace(old_lesson_meta, new_lesson_meta)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Updated curriculum.tsx")
