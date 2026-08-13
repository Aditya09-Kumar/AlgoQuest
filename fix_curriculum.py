import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\routes\cohort.$slug.curriculum.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Replace activeLesson with currentLesson in the recently injected block
content = content.replace("activeLesson && curriculum && slug", "currentLesson && curriculum && slug")
content = content.replace("mod.lessons.some(l => l.id === activeLesson.id)", "mod.lessons.some(l => l.id === currentLesson.id)")
content = content.replace("lessonId: activeLesson.id", "lessonId: currentLesson.id")
content = content.replace("lessonTitle: activeLesson.title", "lessonTitle: currentLesson.title")
content = content.replace("lessonUrl: `/cohort/${slug}/curriculum?lesson=${activeLesson.id}`", "lessonUrl: `/cohort/${slug}/curriculum?lesson=${currentLesson.id}`")
content = content.replace('type: "video" in activeLesson ? "video" : "notes" in activeLesson ? "notes" : "mcqs" in activeLesson ? "mcq" : "unknown",', 'type: "video" in currentLesson ? "video" : "notes" in currentLesson ? "notes" : "mcqs" in currentLesson ? "mcq" : "unknown",')
content = content.replace("[activeLesson?.id]", "[currentLesson?.id]")

# Also move the hook below the state initialization so it has access to currentLesson, wait no, currentLesson is defined BELOW it because I injected it right after navigate!
# Let's remove the block and insert it AFTER currentLesson is defined.

# First, extract the block
block_match = re.search(r'(  const { addRecentLesson } = useRecentLessons\(\);\n\n  useEffect\(\(\) => \{.*?\n  \}, \[currentLesson\?\.id\]\);\n)', content, re.DOTALL)
if block_match:
    block = block_match.group(1)
    # Remove it from the current position
    content = content.replace(block, "")
    # Insert it after currentLesson definition
    content = re.sub(
        r'(const \[currentLesson, setCurrentLesson\] = useState<CurriculumLesson \| null>\(\n    null,\n  \);)',
        r'\1\n' + block,
        content
    )

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixed curriculum.tsx")
