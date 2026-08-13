import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\routes\cohort.$slug.curriculum.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Inject hook usage in CurriculumPage component
hook_decl = """
  const { addRecentLesson } = useRecentLessons();

  useEffect(() => {
    if (activeLesson && curriculum && slug) {
      // Find the module containing this lesson to get its ID
      let moduleId = 0;
      for (const mod of curriculum.modules) {
        if (mod.lessons.some(l => l.id === activeLesson.id)) {
          moduleId = mod.id;
          break;
        }
      }

      addRecentLesson({
        lessonId: activeLesson.id,
        lessonTitle: activeLesson.title,
        lessonUrl: `/cohort/${slug}/curriculum?lesson=${activeLesson.id}`,
        cohortSlug: slug,
        cohortName: curriculum.cohortName || "Course",
        type: "video" in activeLesson ? "video" : "notes" in activeLesson ? "notes" : "mcqs" in activeLesson ? "mcq" : "unknown",
        moduleId,
      });
    }
  }, [activeLesson?.id]);
"""

# We need to insert this into export default function CurriculumPage() {
content = re.sub(
    r'(export default function CurriculumPage\(\) \{[\s\S]*?const navigate = useNavigate\(\);)',
    r'\1' + hook_decl,
    content
)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Updated curriculum.tsx again")
