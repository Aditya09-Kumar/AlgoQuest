import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth import get_user_model
User = get_user_model()

# Create Admin/Mentor
admin_email = 'admin@algoquest.com'
admin_user = User.objects.filter(email=admin_email).first()
if not admin_user:
    User.objects.create_superuser(
        username='admin',
        email=admin_email,
        password='password123',
        first_name='Admin',
        last_name='User'
    )
    print("Admin user created: admin@algoquest.com / password123")
else:
    admin_user.set_password('password123')
    admin_user.is_staff = True
    admin_user.is_superuser = True
    admin_user.save()
    print("Admin user updated: admin@algoquest.com / password123")

# Create Student
student_email = 'student@algoquest.com'
student_user = User.objects.filter(email=student_email).first()
if not student_user:
    User.objects.create_user(
        username='student',
        email=student_email,
        password='password123',
        first_name='Student',
        last_name='User'
    )
    print("Student user created: student@algoquest.com / password123")
else:
    student_user.set_password('password123')
    student_user.save()
    print("Student user updated: student@algoquest.com / password123")
