from datetime import date, timedelta

from django.db.models import Q
from django.utils import timezone
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from curriculum.models import Lesson, Module

from batches.models import BatchEnrollment

from enrollments.models import Enrollment

from .models import DailyActivity, LessonProgress, MCQAttempt, UserStreak

VALID_CHECKLIST_TYPES = {
    'video',
    'notes',
    'mcq',
    'assignment',
}


def _modules_for_user(cohort, user):
    """Returns visible published modules for a user in a given cohort."""
    batch_enrollment = BatchEnrollment.objects.filter(
        user=user, batch__cohort=cohort
    ).select_related('batch').first()
    batch = batch_enrollment.batch if batch_enrollment else None

    q = Q(cohort=cohort, is_published=True, batches__isnull=True)
    if batch is not None:
        q |= Q(cohort=cohort, is_published=True, batches=batch)
    return (
        Module.objects.filter(q)
        .distinct()
        .prefetch_related('lessons')
        .order_by('order')
    )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def mark_lesson_complete(request, lesson_id):
    try:
        lesson = Lesson.objects.select_related('module__cohort').get(
            id=lesson_id, is_published=True
        )
    except Lesson.DoesNotExist:
        return Response({'error': 'Lesson not found'}, status=status.HTTP_404_NOT_FOUND)

    cohort = lesson.module.cohort
    if not Enrollment.objects.filter(user=request.user, cohort=cohort, status='active').exists():
        return Response({'error': 'Not enrolled in this course'}, status=status.HTTP_403_FORBIDDEN)

    progress, _ = LessonProgress.objects.get_or_create(
        user=request.user,
        lesson=lesson,
        defaults={'completed': False}
    )

    today = timezone.now().date()

    if not progress.completed:
        progress.completed = True
        progress.completed_at = timezone.now()
        progress.save()

        daily, _ = DailyActivity.objects.get_or_create(
            user=request.user, date=today, defaults={'lessons_completed': 0}
        )
        daily.lessons_completed += 1
        daily.save()

        streak, _ = UserStreak.objects.get_or_create(user=request.user)
        if streak.last_active_date != today:
            if streak.last_active_date == today - timedelta(days=1):
                streak.current_streak += 1
            else:
                streak.current_streak = 1
            streak.longest_streak = max(streak.longest_streak, streak.current_streak)
            streak.last_active_date = today
            streak.total_active_days += 1
            streak.save()

    try:
        current_streak = UserStreak.objects.get(user=request.user).current_streak
    except UserStreak.DoesNotExist:
        current_streak = 0

    return Response({'completed': True, 'streakDay': current_streak})


@api_view(['GET', 'PATCH'])
@permission_classes([IsAuthenticated])
def profile_view(request):
    if request.method == 'GET':
        return _get_profile(request)
    return _update_profile(request)


def _get_profile(request):
    user = request.user
    enrollments = list(Enrollment.objects.filter(user=user).select_related('cohort'))

    try:
        streak = UserStreak.objects.get(user=user)
    except UserStreak.DoesNotExist:
        streak = UserStreak(current_streak=0, longest_streak=0, total_active_days=0)

    completed_progress = list(
        LessonProgress.objects.filter(user=user, completed=True)
        .select_related('lesson__module__cohort')
    )
    completed_lesson_ids = {lp.lesson_id for lp in completed_progress}

    mcq_attempts = list(MCQAttempt.objects.filter(user=user))
    total_score = sum(a.score for a in mcq_attempts)
    total_questions = sum(a.total for a in mcq_attempts)
    mcq_accuracy = round(total_score / total_questions * 100, 1) if total_questions > 0 else 0.0

    enrollment_data = []
    for enrollment in enrollments:
        cohort = enrollment.cohort
        batch_enrollment = BatchEnrollment.objects.filter(
            user=user, batch__cohort=cohort
        ).select_related('batch').first()

        modules = _modules_for_user(cohort, user)

        modules_data = []
        cohort_total = 0
        cohort_completed_count = 0

        for module in modules:
            lessons = [l for l in module.lessons.all() if l.is_published]
            m_total = len(lessons)
            m_completed = sum(1 for l in lessons if l.id in completed_lesson_ids)
            cohort_total += m_total
            cohort_completed_count += m_completed

            modules_data.append({
                'id': module.id,
                'title': module.title,
                'order': module.order,
                'lessonsCompleted': m_completed,
                'totalLessons': m_total,
                'lessons': [
                    {
                        'id': l.id,
                        'title': l.title,
                        'lessonType': l.lesson_type,
                        'completed': l.id in completed_lesson_ids,
                        'completedAt': next(
                            (
                                lp.completed_at.isoformat()
                                for lp in completed_progress
                                if lp.lesson_id == l.id and lp.completed_at
                            ),
                            None,
                        ),
                    }
                    for l in lessons
                ],
            })

        progress_pct = (
            round(cohort_completed_count / cohort_total * 100, 1) if cohort_total > 0 else 0.0
        )

        enrollment_data.append({
            'cohortSlug': cohort.slug,
            'cohortName': cohort.name,
            'cohortIcon': cohort.icon,
            'cohortColor': cohort.color,
            'status': enrollment.status,
            'enrolledAt': enrollment.enrolled_at.isoformat(),
            'batchName': batch_enrollment.batch.name if batch_enrollment else None,
            'batchStartDate': (
                batch_enrollment.batch.start_date.isoformat()
                if batch_enrollment and batch_enrollment.batch.start_date
                else None
            ),
            'lessonsCompleted': cohort_completed_count,
            'totalLessons': cohort_total,
            'progressPercent': progress_pct,
            'modules': modules_data,
        })

    # Activity heatmap — last 180 days
    today = date.today()
    start_date = today - timedelta(days=179)
    daily_activities = DailyActivity.objects.filter(
        user=user, date__gte=start_date
    ).order_by('date')
    activity_map = {da.date: da.lessons_completed for da in daily_activities}
    heatmap = [
        {
            'date': (start_date + timedelta(days=i)).isoformat(),
            'count': activity_map.get(start_date + timedelta(days=i), 0),
        }
        for i in range(180)
    ]

    # Recent activity — last 10 completed lessons
    recent_progress = sorted(
        [lp for lp in completed_progress if lp.completed_at],
        key=lambda lp: lp.completed_at,
        reverse=True,
    )[:10]
    recent_activity = [
        {
            'lessonTitle': lp.lesson.title,
            'cohortName': lp.lesson.module.cohort.name,
            'completedAt': lp.completed_at.isoformat(),
        }
        for lp in recent_progress
    ]

    # First ever completion for "First Step" badge
    first_lp = next(
        (
            lp for lp in sorted(
                [lp for lp in completed_progress if lp.completed_at],
                key=lambda x: x.completed_at,
            )
        ),
        None,
    )

    half_way = any(ed['progressPercent'] >= 50 for ed in enrollment_data)
    course_complete = any(ed['progressPercent'] >= 100 for ed in enrollment_data)
    quiz_master = len(mcq_attempts) >= 10 and mcq_accuracy >= 90.0

    early_bird = False
    early_bird_at = None
    for enrollment in enrollments:
        batch_e = BatchEnrollment.objects.filter(
            user=user, batch__cohort=enrollment.cohort
        ).select_related('batch').first()
        if batch_e and batch_e.batch.start_date:
            delta = abs((enrollment.enrolled_at.date() - batch_e.batch.start_date).days)
            if delta <= 7:
                early_bird = True
                early_bird_at = enrollment.enrolled_at.isoformat()
                break

    badges = [
        {
            'id': 'first_step',
            'name': 'First Step',
            'description': 'Completed your first lesson',
            'icon': '🎯',
            'unlocked': bool(completed_lesson_ids),
            'unlockedAt': first_lp.completed_at.isoformat() if first_lp else None,
        },
        {
            'id': 'week_warrior',
            'name': 'Week Warrior',
            'description': 'Maintained a 7-day learning streak',
            'icon': '🔥',
            'unlocked': streak.longest_streak >= 7,
            'unlockedAt': None,
        },
        {
            'id': 'month_champion',
            'name': 'Month Champion',
            'description': 'Maintained a 30-day learning streak',
            'icon': '🏆',
            'unlocked': streak.longest_streak >= 30,
            'unlockedAt': None,
        },
        {
            'id': 'quiz_master',
            'name': 'Quiz Master',
            'description': 'Achieved 90%+ MCQ accuracy with 10+ attempts',
            'icon': '🧠',
            'unlocked': quiz_master,
            'unlockedAt': None,
        },
        {
            'id': 'half_way',
            'name': 'Half Way There',
            'description': '50% progress in any course',
            'icon': '⭐',
            'unlocked': half_way,
            'unlockedAt': None,
        },
        {
            'id': 'course_complete',
            'name': 'Course Complete',
            'description': 'Completed 100% of a course',
            'icon': '🎓',
            'unlocked': course_complete,
            'unlockedAt': None,
        },
        {
            'id': 'early_bird',
            'name': 'Early Bird',
            'description': 'Enrolled within the first week of cohort start',
            'icon': '🌅',
            'unlocked': early_bird,
            'unlockedAt': early_bird_at,
        },
        {
            'id': 'dedicated_learner',
            'name': 'Dedicated Learner',
            'description': '50+ total active learning days',
            'icon': '💪',
            'unlocked': streak.total_active_days >= 50,
            'unlockedAt': None,
        },
    ]

    return Response({
        'user': {
            'id': str(user.id),
            'name': user.first_name or user.username,
            'email': user.email,
            'phone': user.phone or '',
            'avatar': user.avatar or '',
            'bio': getattr(user, 'bio', '') or '',
            'linkedinUrl': getattr(user, 'linkedin_url', '') or '',
            'githubUrl': getattr(user, 'github_url', '') or '',
            'location': getattr(user, 'location', '') or '',
            'websiteUrl': getattr(user, 'website_url', '') or '',
            'dateJoined': user.date_joined.isoformat(),
        },
        'stats': {
            'totalEnrollments': len(enrollments),
            'lessonsCompleted': len(completed_lesson_ids),
            'totalLessons': sum(ed['totalLessons'] for ed in enrollment_data),
            'currentStreak': streak.current_streak,
            'longestStreak': streak.longest_streak,
            'totalActiveDays': streak.total_active_days,
            'mcqAccuracy': mcq_accuracy,
            'totalMcqAttempts': len(mcq_attempts),
        },
        'enrollments': enrollment_data,
        'activityHeatmap': heatmap,
        'recentActivity': recent_activity,
        'badges': badges,
    })


def _update_profile(request):
    user = request.user
    data = request.data

    if 'name' in data:
        user.first_name = data['name']
    if 'phone' in data:
        user.phone = data['phone']
    if 'bio' in data:
        user.bio = data['bio']
    if 'linkedinUrl' in data:
        user.linkedin_url = data['linkedinUrl']
    if 'githubUrl' in data:
        user.github_url = data['githubUrl']
    if 'location' in data:
        user.location = data['location']
    if 'websiteUrl' in data:
        user.website_url = data['websiteUrl']

    user.save()

    return Response({
        'user': {
            'id': str(user.id),
            'name': user.first_name or user.username,
            'email': user.email,
            'phone': user.phone or '',
            'avatar': user.avatar or '',
            'bio': user.bio or '',
            'linkedinUrl': user.linkedin_url or '',
            'githubUrl': user.github_url or '',
            'location': user.location or '',
            'websiteUrl': user.website_url or '',
            'dateJoined': user.date_joined.isoformat(),
        }
    })
@api_view(['GET', 'PATCH'])
@permission_classes([IsAuthenticated])
def lesson_checklist(request, lesson_id):

    if request.method == 'GET':

        try:
            lesson = Lesson.objects.select_related(
                'module__cohort'
            ).prefetch_related(
                'notes',
                'mcqs'
            ).get(
                id=lesson_id,
                is_published=True
            )

        except Lesson.DoesNotExist:
            return Response(
                {'error': 'Lesson not found'},
                status=status.HTTP_404_NOT_FOUND
            )

        cohort = lesson.module.cohort

        if not Enrollment.objects.filter(
            user=request.user,
            cohort=cohort,
            status='active'
        ).exists():
            return Response(
                {'error': 'Not enrolled'},
                status=status.HTTP_403_FORBIDDEN
            )

        progress, _ = LessonProgress.objects.get_or_create(
            user=request.user,
            lesson=lesson,
            defaults={'completed': False}
        )

        has_video = hasattr(lesson, 'video') and lesson.video is not None
        has_notes = lesson.notes.exists()
        has_mcq = lesson.mcqs.exists()

        checklist = {
            'videoCompleted': progress.video_completed if has_video else None,
            'notesCompleted': progress.notes_completed if has_notes else None,
            'mcqCompleted': progress.mcq_completed if has_mcq else None,
            'assignmentCompleted': progress.assignment_completed,
        }

        completed_count = sum(
            1 for v in checklist.values() if v is True
        )

        total_count = sum(
            1 for v in checklist.values() if v is not None
        )

        return Response({
            'lessonId': lesson_id,
            'checklist': checklist,
            'completedCount': completed_count,
            'totalCount': total_count,
            'lessonComplete': (
                total_count > 0 and
                completed_count == total_count
            ),
        })

    elif request.method == 'PATCH':

        item_type = request.data.get('type')
        completed = request.data.get('completed')

        if item_type not in VALID_CHECKLIST_TYPES:
            return Response(
                {
                    'error': f'type must be one of {sorted(VALID_CHECKLIST_TYPES)}'
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        if not isinstance(completed, bool):
            return Response(
                {'error': 'completed must be a boolean'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            lesson = Lesson.objects.select_related(
                'module__cohort'
            ).prefetch_related(
                'notes',
                'mcqs'
            ).get(
                id=lesson_id,
                is_published=True
            )

        except Lesson.DoesNotExist:
            return Response(
                {'error': 'Lesson not found'},
                status=status.HTTP_404_NOT_FOUND
            )

        cohort = lesson.module.cohort

        if not Enrollment.objects.filter(
            user=request.user,
            cohort=cohort,
            status='active'
        ).exists():
            return Response(
                {'error': 'Not enrolled'},
                status=status.HTTP_403_FORBIDDEN
            )

        progress, _ = LessonProgress.objects.get_or_create(
            user=request.user,
            lesson=lesson,
            defaults={'completed': False}
        )

        field_map = {
            'video': 'video_completed',
            'notes': 'notes_completed',
            'mcq': 'mcq_completed',
            'assignment': 'assignment_completed',
        }

        setattr(
            progress,
            field_map[item_type],
            completed
        )

        progress.save()

        has_video = hasattr(lesson, 'video') and lesson.video is not None
        has_notes = lesson.notes.exists()
        has_mcq = lesson.mcqs.exists()

        checklist = {
        'videoCompleted': progress.video_completed if has_video else None,
        'notesCompleted': progress.notes_completed if has_notes else None,
        'mcqCompleted': progress.mcq_completed if has_mcq else None,
        'assignmentCompleted': progress.assignment_completed,
        }

        completed_count = sum(
            1 for v in checklist.values() if v is True
        )

        total_count = sum(
            1 for v in checklist.values() if v is not None
        )

        return Response({
            'lessonId': lesson_id,
            'checklist': checklist,
            'completedCount': completed_count,
            'totalCount': total_count,
            'lessonComplete': (
                total_count > 0 and
                completed_count == total_count
            ),
        })