from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("progress", "0002_lessonprogress_assignment_completed_and_more"),
    ]

    operations = [
        migrations.AddField(
            model_name="userstreak",
            name="week_unlocked_at",
            field=models.DateTimeField(blank=True, null=True),
        ),
        migrations.AddField(
            model_name="userstreak",
            name="month_unlocked_at",
            field=models.DateTimeField(blank=True, null=True),
        ),
    ]
