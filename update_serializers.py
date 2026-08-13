import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\backend\curriculum\serializers.py"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Add estimatedDurationSeconds to LessonSerializer
content = content.replace("lessonType = serializers.CharField(source='lesson_type')", "lessonType = serializers.CharField(source='lesson_type')\n    estimatedDurationSeconds = serializers.IntegerField(source='estimated_duration_seconds')")

content = content.replace("'order', 'lessonType', 'isFreePreview', 'completed', 'video', 'notes', 'mcqs', 'embeds'", "'order', 'lessonType', 'isFreePreview', 'estimatedDurationSeconds', 'completed', 'video', 'notes', 'mcqs', 'embeds'")

# Add estimatedDurationSeconds to LockedLessonSerializer
content = content.replace("class LockedLessonSerializer(serializers.ModelSerializer):\n    lessonType = serializers.CharField(source='lesson_type')", "class LockedLessonSerializer(serializers.ModelSerializer):\n    lessonType = serializers.CharField(source='lesson_type')\n    estimatedDurationSeconds = serializers.IntegerField(source='estimated_duration_seconds')")

content = content.replace("'order', 'lessonType', 'isFreePreview'", "'order', 'lessonType', 'isFreePreview', 'estimatedDurationSeconds'")

# Add durationSeconds to ModuleSerializer
# For module, durationSeconds could be calculated by summing lesson durations
# Let's add a SerializerMethodField for durationSeconds

mod_ser = """class ModuleSerializer(serializers.ModelSerializer):
    isPublished = serializers.BooleanField(source='is_published')
    durationSeconds = serializers.SerializerMethodField()
    batches = serializers.SerializerMethodField()
    lessons = serializers.SerializerMethodField()

    class Meta:
        model = Module
        fields = ('id', 'title', 'description', 'order', 'isPublished', 'durationSeconds', 'batches', 'lessons')

    def get_durationSeconds(self, obj):
        return sum(l.estimated_duration_seconds for l in obj.lessons.all() if l.is_published)"""

# We'll replace the first part of ModuleSerializer
start_mod = content.find("class ModuleSerializer(serializers.ModelSerializer):")
end_meta = content.find("def get_batches(self, obj):", start_mod)
content = content[:start_mod] + mod_ser + "\n\n    " + content[end_meta:]


with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Updated serializers")
