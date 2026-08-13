import os
import django
from django.utils import timezone
from datetime import timedelta

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth import get_user_model
from cohorts.models import Cohort
from curriculum.models import Module, Lesson, Assignment
from enrollments.models import Enrollment

User = get_user_model()

def seed_data():
    admin_user = User.objects.filter(email='admin@algoquest.com').first()
    student_user = User.objects.filter(email='student@algoquest.com').first()
    
    if not admin_user or not student_user:
        print("Test users not found! Please run create_test_users.py first.")
        return

    # Create a test cohort
    cohort, created = Cohort.objects.get_or_create(
        slug='test-cohort-1',
        defaults={
            'name': 'Full Stack Web Development (Test)',
            'description': 'A test cohort for checking assignments.',
            'price': 0,
            'original_price': 0,
        }
    )
    print(f"Cohort '{cohort.name}' ready.")

    # Enroll student
    Enrollment.objects.get_or_create(
        user=student_user, 
        cohort=cohort,
        defaults={'amount': 0, 'status': 'active'}
    )
    # Enroll admin so they can test student view too
    Enrollment.objects.get_or_create(
        user=admin_user, 
        cohort=cohort,
        defaults={'amount': 0, 'status': 'active'}
    )
    print(f"Users enrolled in '{cohort.name}'.")

    # Create a module
    module, created = Module.objects.get_or_create(
        cohort=cohort,
        title='Week 1: Introduction to React',
        defaults={
            'description': 'Basics of React and component state.',
            'order': 1
        }
    )
    print(f"Module '{module.title}' ready.")

    # Create an assignment
    due_date = timezone.now() + timedelta(days=7)
    assignment, created = Assignment.objects.get_or_create(
        module=module,
        title='Build a Todo App',
        defaults={
            'description': 'Create a simple Todo App using React state. You should be able to add, delete, and mark todos as complete.',
            'due_date': due_date,
            'max_marks': 100,
            'published_at': timezone.now(),
            'created_by': admin_user
        }
    )
    
    if created:
        print(f"Assignment '{assignment.title}' created with deadline {due_date}.")
    else:
        print(f"Assignment '{assignment.title}' already exists.")

if __name__ == '__main__':
    seed_data()
