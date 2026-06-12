from django.urls import path
from . import views

urlpatterns = [
    path('/<slug:cohort_slug>', views.curriculum_detail, name='curriculum-detail'),
    path('/<slug:cohort_slug>/lesson/<int:lesson_id>', views.lesson_detail, name='lesson-detail'),
    path('/<slug:cohort_slug>/calendar', views.calendar_events, name='calendar-events'),
    path('/<slug:cohort_slug>/notes', views.notes_diary, name='notes-diary'),
    path('/<slug:cohort_slug>/lesson/<int:lesson_id>/notes', views.lesson_notes, name='lesson-notes'),
    path('/<slug:cohort_slug>/lesson/<int:lesson_id>/notes/<int:note_id>', views.delete_lesson_note, name='delete-lesson-note'),
]
