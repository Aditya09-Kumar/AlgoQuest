from rest_framework import serializers
from .models import LessonProgress, MCQAttempt, UserStreak, DailyActivity

class LessonProgressSerializer(serializers.ModelSerializer):
    class Meta:
        model = LessonProgress
        fields = [
            'id', 'lesson', 'completed', 'completed_at', 'time_spent_seconds',
            'video_completed', 'notes_completed', 'mcq_completed', 'assignment_completed',
        ]


class MCQAttemptSerializer(serializers.ModelSerializer):
    class Meta:
        model = MCQAttempt
        fields = ['id', 'lesson', 'score', 'total', 'attempted_at']


class UserStreakSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserStreak
        fields = ['current_streak', 'longest_streak', 'last_active_date', 'total_active_days']
