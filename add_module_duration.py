# -*- coding: utf-8 -*-
import re

curr_file = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\routes\cohort.$slug.curriculum.tsx"

with open(curr_file, "r", encoding="utf-8") as f:
    curr = f.read()

old_block = """                  <span className="text-sm font-semibold text-foreground line-clamp-2">
                    {mod.title}
                  </span>"""
new_block = """                  <span className="text-sm font-semibold text-foreground line-clamp-2">
                    {mod.title}
                  </span>
                  {mod.durationSeconds > 0 && (
                    <span className="block text-xs text-muted mt-1">
                      {formatDuration(mod.durationSeconds)}
                    </span>
                  )}"""

curr = curr.replace(old_block, new_block)

with open(curr_file, "w", encoding="utf-8") as f:
    f.write(curr)

print("Added module duration")
