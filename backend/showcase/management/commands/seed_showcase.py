from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from showcase.models import ProjectSubmission, ProjectFeedback

User = get_user_model()

PROJECTS = [
    {
        "name": "Arjun Sharma",
        "github_id": "arjunsharma",
        "project_github_url": "https://github.com/arjunsharma/devconnect",
        "tech_stack": ["React", "Node.js", "WebSocket", "Redis", "Docker"],
        "project_title": "DevConnect",
        "short_description": "A real-time collaborative coding environment where multiple developers can write code simultaneously in the same room. Built with CRDTs for conflict-free synchronization and Monaco Editor for a VS Code-like experience.",
        "demo_video_link": "https://youtu.be/dQw4w9WgXcQ",
    },
    {
        "name": "Priya Kakkar",
        "github_id": "priyakakkar",
        "project_github_url": "https://github.com/priyakakkar/algoviz",
        "tech_stack": ["TypeScript", "Canvas API", "React"],
        "project_title": "AlgoViz",
        "short_description": "Interactive algorithm visualizer that animates sorting, searching, and graph traversal algorithms step by step. Supports BFS, DFS, Dijkstra, and 8 sorting algorithms.",
        "demo_video_link": "",
    },
    {
        "name": "Rahul Mehta",
        "github_id": "rahulmehta",
        "project_github_url": "https://github.com/rahulmehta/codereviewai",
        "tech_stack": ["Python", "GPT-4", "FastAPI", "PostgreSQL"],
        "project_title": "CodeReview AI",
        "short_description": "AI-powered code review tool that analyses pull requests, flags potential bugs, security vulnerabilities, and suggests improvements using GPT-4.",
        "demo_video_link": "https://youtu.be/dQw4w9WgXcQ",
    },
    {
        "name": "Sneha Patel",
        "github_id": "snehapatel",
        "project_github_url": "https://github.com/snehapatel/shopsphere",
        "tech_stack": ["Next.js", "Stripe", "Prisma", "PostgreSQL", "Tailwind CSS"],
        "project_title": "ShopSphere",
        "short_description": "Full-stack e-commerce platform with real-time inventory management, Stripe payments, and an admin dashboard for order tracking.",
        "demo_video_link": "https://youtu.be/dQw4w9WgXcQ",
    },
    {
        "name": "Vikram Nair",
        "github_id": "vikramnair",
        "project_github_url": "https://github.com/vikramnair/logpulse",
        "tech_stack": ["Go", "Kafka", "ClickHouse", "Grafana", "Docker"],
        "project_title": "LogPulse",
        "short_description": "High-throughput distributed log aggregation system capable of ingesting 1M+ events per second. Built to understand the internals of systems like Datadog.",
        "demo_video_link": "",
    },
    {
        "name": "Ananya Singh",
        "github_id": "ananyasingh",
        "project_github_url": "https://github.com/ananyasingh/peerlearn",
        "tech_stack": ["React Native", "Firebase", "Expo", "WebRTC"],
        "project_title": "PeerLearn",
        "short_description": "Mobile app that matches students for peer-to-peer study sessions using skill-based pairing. Includes in-app video calls, shared whiteboards, and session ratings.",
        "demo_video_link": "",
    },
    {
        "name": "Karan Joshi",
        "github_id": "karanjoshi",
        "project_github_url": "https://github.com/karanjoshi/taskflow",
        "tech_stack": ["Vue 3", "Pinia", "Node.js", "MongoDB", "Socket.io"],
        "project_title": "TaskFlow",
        "short_description": "Kanban-style project management tool with real-time collaboration, drag-and-drop task cards, and team analytics dashboards.",
        "demo_video_link": "https://youtu.be/dQw4w9WgXcQ",
    },
    {
        "name": "Deepika Rao",
        "github_id": "deepikarao",
        "project_github_url": "https://github.com/deepikarao/mlpipeline",
        "tech_stack": ["Python", "PyTorch", "FastAPI", "Docker", "MLflow"],
        "project_title": "ML Pipeline Builder",
        "short_description": "Drag-and-drop interface for building and deploying ML pipelines. Supports data preprocessing, model training, evaluation, and one-click deployment to REST endpoints.",
        "demo_video_link": "",
    },
    {
        "name": "Rohan Gupta",
        "github_id": "rohangupta",
        "project_github_url": "https://github.com/rohangupta/cryptotrack",
        "tech_stack": ["React", "TypeScript", "WebSocket", "Chart.js", "CoinGecko API"],
        "project_title": "CryptoTrack",
        "short_description": "Live cryptocurrency dashboard with real-time price feeds, portfolio tracker, and price alert notifications via WebSocket.",
        "demo_video_link": "https://youtu.be/dQw4w9WgXcQ",
    },
    {
        "name": "Meera Krishnan",
        "github_id": "meerakrishnan",
        "project_github_url": "https://github.com/meerakrishnan/resumeparser",
        "tech_stack": ["Python", "spaCy", "Flask", "React", "PDF.js"],
        "project_title": "ResumeParser",
        "short_description": "NLP-powered resume parser that extracts skills, experience, and education from PDF resumes and matches candidates to job descriptions with a compatibility score.",
        "demo_video_link": "",
    },
]

FEEDBACK = [
    "Excellent use of CRDTs! The real-time sync is buttery smooth. Suggest adding cursor presence indicators for better UX.",
    "Great project! The algorithm animations are clear and well-paced. Could add time complexity annotations.",
    "Impressive use of GPT-4 for code review. The security vulnerability detection is particularly strong.",
    "Clean architecture and solid Stripe integration. Consider adding wishlist and product recommendations.",
    "Outstanding systems engineering. The Kafka consumer group design shows deep understanding of distributed systems.",
]


class Command(BaseCommand):
    help = 'Seed 10 mock approved projects into the showcase wall'

    def handle(self, *args, **kwargs):
        staff_user = User.objects.filter(is_staff=True).first()
        if not staff_user:
            self.stdout.write(self.style.ERROR('No staff user found. Create one first.'))
            return

        created = 0
        for i, data in enumerate(PROJECTS):
            # Use staff user as submitter for seeded data
            sub, new = ProjectSubmission.objects.get_or_create(
                github_id=data['github_id'],
                defaults={
                    'user': staff_user,
                    'name': data['name'],
                    'email': '',
                    'project_github_url': data['project_github_url'],
                    'tech_stack': data['tech_stack'],
                    'project_title': data['project_title'],
                    'short_description': data['short_description'],
                    'demo_video_link': data['demo_video_link'],
                    'status': ProjectSubmission.STATUS_APPROVED,
                    'reviewed_by': staff_user,
                }
            )
            if new:
                created += 1
                # Add mentor feedback to first 5 projects
                if i < len(FEEDBACK):
                    ProjectFeedback.objects.create(
                        project=sub,
                        author=staff_user,
                        content=FEEDBACK[i],
                    )

        self.stdout.write(self.style.SUCCESS(f'Seeded {created} new projects ({len(PROJECTS) - created} already existed).'))
