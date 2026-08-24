import logging
import yt_dlp
from django.core.management.base import BaseCommand
from curriculum.models import Video

logger = logging.getLogger(__name__)


class Command(BaseCommand):
    help = "Sync video durations from YouTube/external sources into the database"

    def handle(self, *args, **options):
        self.stdout.write("Syncing video durations...")
        videos = Video.objects.all()
        synced_count = 0

        for video in videos:
            if not video.video_url:
                continue
            if 'youtube.com' in video.video_url or 'youtu.be' in video.video_url:
                try:
                    ydl_opts = {'quiet': True, 'no_warnings': True}
                    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
                        info = ydl.extract_info(video.video_url, download=False)
                        dur = info.get('duration', 0)
                        if dur > 0 and video.duration_seconds != dur:
                            video.duration_seconds = int(dur)
                            video.save()
                            synced_count += 1
                            self.stdout.write(
                                self.style.SUCCESS(
                                    f"  Updated Video '{video.title}' (ID {video.id}): {dur}s"
                                )
                            )
                except Exception as e:
                    self.stdout.write(
                        self.style.WARNING(
                            f"  Failed to fetch duration for Video ID {video.id} ({video.video_url}): {e}"
                        )
                    )

        self.stdout.write(
            self.style.SUCCESS(f"Successfully synced {synced_count} video duration(s)!")
        )
