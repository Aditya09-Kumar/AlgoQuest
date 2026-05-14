from django.urls import path
from . import views

urlpatterns = [
    path('/my', views.my_batches, name='my-batches'),
    path('/<int:batch_id>', views.batch_detail, name='batch-detail'),
]
