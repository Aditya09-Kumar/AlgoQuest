from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """Extended user model with additional fields."""
    phone = models.CharField(max_length=15, blank=True)
    avatar = models.URLField(blank=True)

    class Meta:
        db_table = 'users'

    def __str__(self):
        return self.email or self.username
