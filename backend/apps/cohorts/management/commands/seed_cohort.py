"""
Management command to seed sample cohort data.

Usage:
    python manage.py seed_cohort
    python manage.py seed_cohort --clear  # Clear existing data first
"""

from datetime import date, timedelta

from django.core.management.base import BaseCommand

from apps.cohorts.models import (
    Cohort,
    CurriculumModule,
    FAQ,
    HeroStat,
    Inclusion,
    Instructor,
    LandingPageContent,
    PainPoint,
    PricingTier,
    Transformation,
)


class Command(BaseCommand):
    help = "Seed sample cohorts with pricing tiers for development"

    def add_arguments(self, parser):
        parser.add_argument(
            "--clear",
            action="store_true",
            help="Clear existing cohorts before seeding",
        )

    def handle(self, *args, **options):
        if options["clear"]:
            self.stdout.write("Clearing existing cohorts...")
            Cohort.objects.all().delete()
            self.stdout.write(self.style.WARNING("All cohorts deleted."))

        self.stdout.write("Creating sample cohorts...")

        # Define multiple cohorts
        cohorts_data = [
            {
                "name": "AI Foundations - February 2026",
                "slug": "ai-foundations-feb-2026",
                "description": (
                    "Perfect for beginners. Learn the fundamentals of AI/ML with hands-on projects. "
                    "No prior experience required - just curiosity and dedication."
                ),
                "start_date": date(2026, 2, 1),
                "end_date": date(2026, 3, 15),
                "max_enrollments": 100,
                "current_enrollments": 72,
                "is_active": True,
                "is_featured": True,
                "pricing": [
                    {
                        "name": "7-Day Trial",
                        "slug": "trial",
                        "description": "Try the first week free",
                        "price": 0,
                        "original_price": None,
                        "features": [
                            "Access to Week 1 content",
                            "Community Discord access",
                            "Live Q&A session",
                        ],
                        "duration_days": 7,
                        "display_order": 1,
                    },
                    {
                        "name": "Full Course",
                        "slug": "upfront",
                        "description": "One-time payment - Best value",
                        "price": 1500000,  # Rs. 15,000
                        "original_price": 2500000,  # Rs. 25,000
                        "features": [
                            "Complete 6-week curriculum",
                            "Live sessions (2x/week)",
                            "Doubt clearing support",
                            "3 mini projects",
                            "Certificate of completion",
                            "Community access",
                        ],
                        "duration_days": None,
                        "display_order": 2,
                    },
                    {
                        "name": "Monthly Plan",
                        "slug": "emi",
                        "description": "2 easy installments",
                        "price": 900000,  # Rs. 9,000/month
                        "original_price": 1250000,  # Rs. 12,500/month
                        "features": [
                            "Complete 6-week curriculum",
                            "Live sessions (2x/week)",
                            "Doubt clearing support",
                            "3 mini projects",
                            "Certificate of completion",
                        ],
                        "duration_days": None,
                        "display_order": 3,
                    },
                ],
            },
            {
                "name": "AI Mastery Program - February 2026",
                "slug": "ai-mastery-feb-2026",
                "description": (
                    "Our flagship intensive program. Master AI/ML in 10 weeks with live mentorship "
                    "from FAANG engineers. Build production-ready projects and get placed at top tech companies."
                ),
                "start_date": date(2026, 2, 15),
                "end_date": date(2026, 4, 26),
                "max_enrollments": 50,
                "current_enrollments": 38,
                "is_active": True,
                "is_featured": True,
                "pricing": [
                    {
                        "name": "14-Day Trial",
                        "slug": "trial",
                        "description": "Try before you commit",
                        "price": 500000,  # Rs. 5,000
                        "original_price": None,
                        "features": [
                            "Access to Week 1-2 content",
                            "Live class recordings",
                            "Community Discord access",
                            "Upgrade anytime to full program",
                        ],
                        "duration_days": 14,
                        "display_order": 1,
                    },
                    {
                        "name": "Full Program",
                        "slug": "upfront",
                        "description": "Best value - Save 50%",
                        "price": 3000000,  # Rs. 30,000
                        "original_price": 6000000,  # Rs. 60,000
                        "features": [
                            "Complete 10-week curriculum",
                            "Live mentorship sessions (2x/week)",
                            "1:1 doubt clearing calls",
                            "Project reviews by FAANG engineers",
                            "Placement support & mock interviews",
                            "Lifetime community access",
                            "Certificate of completion",
                            "LinkedIn recommendation",
                        ],
                        "duration_days": None,
                        "display_order": 2,
                    },
                    {
                        "name": "Monthly EMI",
                        "slug": "emi",
                        "description": "3 monthly installments",
                        "price": 1500000,  # Rs. 15,000/month
                        "original_price": 2000000,  # Rs. 20,000/month
                        "features": [
                            "Complete 10-week curriculum",
                            "Live mentorship sessions (2x/week)",
                            "1:1 doubt clearing calls",
                            "Project reviews",
                            "Placement support",
                            "Community access during program",
                            "Certificate of completion",
                        ],
                        "duration_days": None,
                        "display_order": 3,
                    },
                ],
            },
            {
                "name": "GenAI & LLMs Bootcamp - March 2026",
                "slug": "genai-llms-march-2026",
                "description": (
                    "Deep dive into Generative AI and Large Language Models. Learn to build "
                    "RAG systems, fine-tune models, and deploy AI applications at scale."
                ),
                "start_date": date(2026, 3, 1),
                "end_date": date(2026, 4, 15),
                "max_enrollments": 40,
                "current_enrollments": 12,
                "is_active": True,
                "is_featured": True,
                "pricing": [
                    {
                        "name": "Full Bootcamp",
                        "slug": "upfront",
                        "description": "Complete access - Save 40%",
                        "price": 3500000,  # Rs. 35,000
                        "original_price": 5500000,  # Rs. 55,000
                        "features": [
                            "6-week intensive curriculum",
                            "Hands-on RAG project",
                            "LLM fine-tuning workshop",
                            "Vector database deep dive",
                            "Production deployment guide",
                            "1:1 mentorship sessions",
                            "Certificate + GitHub portfolio",
                        ],
                        "duration_days": None,
                        "display_order": 1,
                    },
                    {
                        "name": "2-Part Payment",
                        "slug": "emi",
                        "description": "Split into 2 payments",
                        "price": 2000000,  # Rs. 20,000 x 2
                        "original_price": 2750000,  # Rs. 27,500 x 2
                        "features": [
                            "6-week intensive curriculum",
                            "Hands-on RAG project",
                            "LLM fine-tuning workshop",
                            "Vector database deep dive",
                            "Production deployment guide",
                            "Group mentorship sessions",
                            "Certificate",
                        ],
                        "duration_days": None,
                        "display_order": 2,
                    },
                ],
            },
            {
                "name": "MLOps & Deployment - April 2026",
                "slug": "mlops-april-2026",
                "description": (
                    "Learn to deploy, monitor, and scale ML models in production. "
                    "Master Docker, Kubernetes, ML pipelines, and cloud deployment."
                ),
                "start_date": date(2026, 4, 1),
                "end_date": date(2026, 5, 15),
                "max_enrollments": 35,
                "current_enrollments": 5,
                "is_active": True,
                "is_featured": False,  # Not featured - upcoming
                "pricing": [
                    {
                        "name": "Early Bird",
                        "slug": "upfront",
                        "description": "Limited time - 50% off",
                        "price": 2000000,  # Rs. 20,000
                        "original_price": 4000000,  # Rs. 40,000
                        "features": [
                            "6-week hands-on curriculum",
                            "Docker & Kubernetes labs",
                            "CI/CD pipeline projects",
                            "Cloud deployment (AWS/GCP)",
                            "ML monitoring & observability",
                            "Industry mentorship",
                            "Certificate of completion",
                        ],
                        "duration_days": None,
                        "display_order": 1,
                    },
                ],
            },
            {
                "name": "AI Foundations - January 2026 (Completed)",
                "slug": "ai-foundations-jan-2026",
                "description": (
                    "Our introductory AI program. This cohort has completed."
                ),
                "start_date": date(2026, 1, 5),
                "end_date": date(2026, 2, 15),
                "max_enrollments": 80,
                "current_enrollments": 80,
                "is_active": False,  # Completed cohort
                "is_featured": False,
                "pricing": [],  # No pricing for completed cohorts
            },
        ]

        created_count = 0
        for cohort_data in cohorts_data:
            pricing_data = cohort_data.pop("pricing")

            # Skip if already exists
            if Cohort.objects.filter(slug=cohort_data["slug"]).exists():
                self.stdout.write(
                    self.style.WARNING(f"  Skipped (exists): {cohort_data['name']}")
                )
                continue

            cohort = Cohort.objects.create(**cohort_data)
            created_count += 1
            self.stdout.write(f"  Created: {cohort.name}")

            for tier_data in pricing_data:
                tier = PricingTier.objects.create(cohort=cohort, **tier_data)
                self.stdout.write(
                    f"    - {tier.name}: Rs. {tier.price_inr:,.0f}"
                )

            # Create landing page content for active cohorts
            if cohort.is_active:
                self._create_landing_content(cohort)
                self.stdout.write(f"    - Landing page content created")

        if created_count > 0:
            self.stdout.write(
                self.style.SUCCESS(f"\nCreated {created_count} new cohort(s)!")
            )
        else:
            self.stdout.write(
                self.style.WARNING("\nNo new cohorts created (all already exist).")
            )

        # Summary
        total = Cohort.objects.count()
        active = Cohort.objects.filter(is_active=True).count()
        featured = Cohort.objects.filter(is_featured=True, is_active=True).count()

        self.stdout.write(f"\nCohort summary:")
        self.stdout.write(f"  Total: {total}")
        self.stdout.write(f"  Active: {active}")
        self.stdout.write(f"  Featured: {featured}")
        self.stdout.write(f"\nAdmin: http://localhost:8000/admin/cohorts/cohort/")
        self.stdout.write(f"API: http://localhost:8000/api/cohorts/")

    def _create_landing_content(self, cohort):
        """Create landing page content for a cohort based on its type."""

        # Determine cohort type from slug/name
        slug = cohort.slug.lower()

        if "mastery" in slug:
            self._create_mastery_content(cohort)
        elif "genai" in slug or "llm" in slug:
            self._create_genai_content(cohort)
        elif "mlops" in slug:
            self._create_mlops_content(cohort)
        else:
            self._create_foundations_content(cohort)

    def _create_mastery_content(self, cohort):
        """Create landing content for AI Mastery Program."""
        landing = LandingPageContent.objects.create(
            cohort=cohort,
            hero_headline="Master AI/ML in 10 Weeks with FAANG Engineers",
            hero_subheadline="Join 500+ successful graduates who landed roles at top tech companies. Learn by building real production-grade AI systems.",
            video_url="https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            video_thumbnail="",
            refund_policy="7-day money-back guarantee, no questions asked",
        )

        # Hero stats
        stats = [
            {"value": "10+", "label": "Weeks Intensive", "display_order": 1},
            {"value": "50+", "label": "Hours of Content", "display_order": 2},
            {"value": "500+", "label": "Graduates Placed", "display_order": 3},
            {"value": "4.9", "label": "Student Rating", "display_order": 4},
        ]
        for stat in stats:
            HeroStat.objects.create(landing_content=landing, **stat)

        # Pain points
        pain_points = [
            {
                "title": "Stuck in Tutorial Hell?",
                "description": "Watching endless YouTube videos but can't build anything real? You're not alone. Most self-learners never bridge the gap between tutorials and production code.",
                "display_order": 1,
            },
            {
                "title": "No Clear Roadmap?",
                "description": "AI/ML is overwhelming. New frameworks every week, conflicting advice, and no idea what to learn first. You need a structured path from zero to job-ready.",
                "display_order": 2,
            },
            {
                "title": "Building Alone is Hard",
                "description": "No code reviews, no feedback, no one to ask questions. Learning in isolation makes everything 10x harder and leads to burnout.",
                "display_order": 3,
            },
            {
                "title": "Portfolio Projects That Don't Land Jobs",
                "description": "Titanic prediction and MNIST classifiers won't impress anyone. You need production-grade projects that showcase real engineering skills.",
                "display_order": 4,
            },
        ]
        for pp in pain_points:
            PainPoint.objects.create(landing_content=landing, **pp)

        # Transformations
        transformations = [
            {"before": "Confused about where to start", "after": "Clear 10-week roadmap to mastery", "display_order": 1},
            {"before": "Building toy projects in isolation", "after": "Production systems reviewed by FAANG engineers", "display_order": 2},
            {"before": "No industry connections", "after": "Direct access to hiring managers", "display_order": 3},
            {"before": "Imposter syndrome", "after": "Confidence to ace any ML interview", "display_order": 4},
        ]
        for t in transformations:
            Transformation.objects.create(landing_content=landing, **t)

        # Inclusions
        inclusions = [
            {"title": "Live Mentorship Sessions", "description": "2x weekly live classes with senior engineers. Ask questions, get feedback, and learn in real-time.", "icon": "video", "display_order": 1},
            {"title": "1:1 Code Reviews", "description": "Personal feedback on your projects from FAANG engineers. No generic comments—real mentorship.", "icon": "code", "display_order": 2},
            {"title": "Community Access", "description": "Join 2000+ AI practitioners. Network, collaborate, and grow together.", "icon": "users", "display_order": 3},
            {"title": "Placement Support", "description": "Resume reviews, mock interviews, and direct referrals to top tech companies.", "icon": "briefcase", "display_order": 4},
            {"title": "Lifetime Updates", "description": "All future course updates and new modules included. Stay current as AI evolves.", "icon": "refresh-cw", "display_order": 5},
            {"title": "Certificate of Completion", "description": "Shareable certificate with verification. Add to LinkedIn and resume.", "icon": "award", "display_order": 6},
        ]
        for i in inclusions:
            Inclusion.objects.create(landing_content=landing, **i)

        # Curriculum modules
        curriculum = [
            {
                "week": "Week 1-2",
                "title": "Python & ML Foundations",
                "topics": ["Python for ML", "NumPy & Pandas mastery", "Data visualization", "Statistical foundations"],
                "project": "Exploratory Data Analysis on real-world dataset",
                "display_order": 1,
            },
            {
                "week": "Week 3-4",
                "title": "Classical Machine Learning",
                "topics": ["Supervised learning algorithms", "Feature engineering", "Model evaluation", "Hyperparameter tuning"],
                "project": "End-to-end ML pipeline with production data",
                "display_order": 2,
            },
            {
                "week": "Week 5-6",
                "title": "Deep Learning Fundamentals",
                "topics": ["Neural network architecture", "PyTorch deep dive", "CNNs and RNNs", "Transfer learning"],
                "project": "Custom image classifier deployed to cloud",
                "display_order": 3,
            },
            {
                "week": "Week 7-8",
                "title": "NLP & Transformers",
                "topics": ["Text processing pipeline", "Word embeddings", "Attention mechanism", "Fine-tuning BERT"],
                "project": "Sentiment analysis system with custom model",
                "display_order": 4,
            },
            {
                "week": "Week 9-10",
                "title": "Production & Interview Prep",
                "topics": ["MLOps basics", "Model deployment", "System design for ML", "Interview preparation"],
                "project": "Full-stack ML application portfolio project",
                "display_order": 5,
            },
        ]
        for c in curriculum:
            CurriculumModule.objects.create(landing_content=landing, **c)

        # FAQs
        faqs = [
            {
                "question": "Do I need prior programming experience?",
                "answer": "Basic Python knowledge is recommended. If you can write loops and functions, you're ready. We'll cover everything else from scratch.",
                "display_order": 1,
            },
            {
                "question": "How much time should I dedicate weekly?",
                "answer": "Plan for 15-20 hours per week. This includes live sessions (4 hours), video content (5-6 hours), and hands-on practice (6-10 hours).",
                "display_order": 2,
            },
            {
                "question": "What if I can't attend live sessions?",
                "answer": "All sessions are recorded and available within 24 hours. You can catch up asynchronously and ask questions in the community.",
                "display_order": 3,
            },
            {
                "question": "Is there a refund policy?",
                "answer": "Yes! We offer a 7-day money-back guarantee. If the program isn't right for you, we'll refund 100% with no questions asked.",
                "display_order": 4,
            },
            {
                "question": "Will this help me get a job?",
                "answer": "We've helped 500+ students land roles at companies like Google, Amazon, Microsoft, and fast-growing startups. We provide resume reviews, mock interviews, and direct referrals.",
                "display_order": 5,
            },
            {
                "question": "What makes this different from free resources?",
                "answer": "Structure, accountability, and mentorship. You get a proven curriculum, personal feedback from FAANG engineers, and a community of motivated peers. That's what separates learners from professionals.",
                "display_order": 6,
            },
        ]
        for f in faqs:
            FAQ.objects.create(landing_content=landing, **f)

        # Instructor
        Instructor.objects.create(
            landing_content=landing,
            name="Rahul Sharma",
            title="Senior ML Engineer at Google",
            bio="Rahul has 8+ years of experience building ML systems at scale. Previously at Amazon and Microsoft, he's led teams shipping models to millions of users. He's passionate about making AI accessible and has mentored 500+ students.",
            photo_url="",
            linkedin_url="https://linkedin.com/in/rahul-sharma-ml",
            credentials=["8+ years at FAANG companies", "500+ students mentored", "10+ published papers", "Stanford AI Certificate"],
        )

    def _create_genai_content(self, cohort):
        """Create landing content for GenAI/LLM programs."""
        landing = LandingPageContent.objects.create(
            cohort=cohort,
            hero_headline="Build Production-Ready GenAI Applications",
            hero_subheadline="Master RAG systems, LLM fine-tuning, and AI agents. The practical skills companies are hiring for right now.",
            video_url="",
            video_thumbnail="",
            refund_policy="7-day money-back guarantee",
        )

        stats = [
            {"value": "6", "label": "Weeks Intensive", "display_order": 1},
            {"value": "40+", "label": "Hours of Content", "display_order": 2},
            {"value": "5", "label": "Real Projects", "display_order": 3},
        ]
        for stat in stats:
            HeroStat.objects.create(landing_content=landing, **stat)

        pain_points = [
            {
                "title": "Lost in the GenAI Hype?",
                "description": "New models every week. LangChain vs LlamaIndex debates. You need clarity on what actually works in production.",
                "display_order": 1,
            },
            {
                "title": "Prompt Engineering Isn't Enough",
                "description": "ChatGPT wrappers won't land you a job. Companies want engineers who can build reliable, scalable AI systems.",
                "display_order": 2,
            },
            {
                "title": "RAG Systems That Actually Work",
                "description": "Everyone talks about RAG. Few can build one that handles real-world data at scale. We'll teach you how.",
                "display_order": 3,
            },
        ]
        for pp in pain_points:
            PainPoint.objects.create(landing_content=landing, **pp)

        transformations = [
            {"before": "Prompt engineering hobbyist", "after": "GenAI systems engineer", "display_order": 1},
            {"before": "Basic OpenAI API calls", "after": "Production RAG pipelines", "display_order": 2},
            {"before": "Following tutorials", "after": "Building AI agents from scratch", "display_order": 3},
        ]
        for t in transformations:
            Transformation.objects.create(landing_content=landing, **t)

        inclusions = [
            {"title": "RAG Deep Dive", "description": "Build production RAG systems with vector databases, chunking strategies, and retrieval optimization.", "icon": "database", "display_order": 1},
            {"title": "LLM Fine-Tuning Workshop", "description": "Hands-on fine-tuning with LoRA, PEFT, and custom datasets. Make models work for your use case.", "icon": "settings", "display_order": 2},
            {"title": "AI Agent Development", "description": "Build autonomous agents with tool use, planning, and memory. The future of AI applications.", "icon": "bot", "display_order": 3},
            {"title": "Production Deployment", "description": "Deploy to cloud with monitoring, caching, and cost optimization. Real-world engineering.", "icon": "cloud", "display_order": 4},
        ]
        for i in inclusions:
            Inclusion.objects.create(landing_content=landing, **i)

        curriculum = [
            {"week": "Week 1", "title": "GenAI Foundations", "topics": ["LLM architecture", "API patterns", "Prompt engineering at scale"], "project": "Multi-provider LLM gateway", "display_order": 1},
            {"week": "Week 2-3", "title": "RAG Systems", "topics": ["Vector databases", "Chunking strategies", "Retrieval optimization", "Hybrid search"], "project": "Document QA system with evaluation", "display_order": 2},
            {"week": "Week 4", "title": "LLM Fine-Tuning", "topics": ["LoRA and PEFT", "Dataset preparation", "Evaluation metrics", "Deployment"], "project": "Custom fine-tuned model", "display_order": 3},
            {"week": "Week 5-6", "title": "AI Agents", "topics": ["Agent frameworks", "Tool use", "Planning", "Memory systems"], "project": "Autonomous AI agent with tools", "display_order": 4},
        ]
        for c in curriculum:
            CurriculumModule.objects.create(landing_content=landing, **c)

        faqs = [
            {"question": "What LLM experience do I need?", "answer": "Basic familiarity with ChatGPT/OpenAI API is helpful. We start from fundamentals and build up.", "display_order": 1},
            {"question": "What tools/frameworks will we use?", "answer": "LangChain, LlamaIndex, OpenAI, Anthropic, Pinecone, ChromaDB, and more. You'll be comfortable with the entire ecosystem.", "display_order": 2},
            {"question": "Is GPU required?", "answer": "For fine-tuning modules, we'll use cloud GPUs (Google Colab Pro or similar). Basic modules work on any laptop.", "display_order": 3},
        ]
        for f in faqs:
            FAQ.objects.create(landing_content=landing, **f)

    def _create_mlops_content(self, cohort):
        """Create landing content for MLOps programs."""
        landing = LandingPageContent.objects.create(
            cohort=cohort,
            hero_headline="Deploy ML Models Like a Senior Engineer",
            hero_subheadline="Master Docker, Kubernetes, CI/CD, and cloud deployment. The skills that turn ML researchers into ML engineers.",
            video_url="",
            video_thumbnail="",
            refund_policy="7-day money-back guarantee",
        )

        stats = [
            {"value": "6", "label": "Weeks", "display_order": 1},
            {"value": "4", "label": "Production Projects", "display_order": 2},
            {"value": "100%", "label": "Hands-on", "display_order": 3},
        ]
        for stat in stats:
            HeroStat.objects.create(landing_content=landing, **stat)

        pain_points = [
            {"title": "Models Stuck in Notebooks?", "description": "You can train models, but deployment is a mystery. 87% of ML projects never make it to production.", "display_order": 1},
            {"title": "DevOps for ML is Different", "description": "Traditional DevOps doesn't cover model versioning, data drift, or GPU orchestration. You need specialized skills.", "display_order": 2},
        ]
        for pp in pain_points:
            PainPoint.objects.create(landing_content=landing, **pp)

        inclusions = [
            {"title": "Docker for ML", "description": "Containerize any ML workload. Handle dependencies, GPU access, and reproducibility.", "icon": "box", "display_order": 1},
            {"title": "Kubernetes Deployment", "description": "Scale ML services with K8s. Auto-scaling, rolling updates, and resource management.", "icon": "server", "display_order": 2},
            {"title": "CI/CD Pipelines", "description": "Automated testing, training, and deployment. GitHub Actions, MLflow, and more.", "icon": "git-branch", "display_order": 3},
            {"title": "Cloud Platforms", "description": "Deploy to AWS, GCP, or Azure. Serverless inference and managed services.", "icon": "cloud", "display_order": 4},
        ]
        for i in inclusions:
            Inclusion.objects.create(landing_content=landing, **i)

        curriculum = [
            {"week": "Week 1-2", "title": "Containerization", "topics": ["Docker fundamentals", "Multi-stage builds", "GPU containers", "Docker Compose"], "project": "Containerized ML API", "display_order": 1},
            {"week": "Week 3-4", "title": "Orchestration", "topics": ["Kubernetes basics", "Deployments & services", "Helm charts", "Auto-scaling"], "project": "K8s ML deployment", "display_order": 2},
            {"week": "Week 5-6", "title": "CI/CD & Monitoring", "topics": ["GitHub Actions", "MLflow tracking", "Model monitoring", "Data drift detection"], "project": "Full MLOps pipeline", "display_order": 3},
        ]
        for c in curriculum:
            CurriculumModule.objects.create(landing_content=landing, **c)

    def _create_foundations_content(self, cohort):
        """Create landing content for AI Foundations programs."""
        landing = LandingPageContent.objects.create(
            cohort=cohort,
            hero_headline="Start Your AI/ML Journey the Right Way",
            hero_subheadline="No fluff, no overwhelm. A structured 6-week program designed for complete beginners who want real skills.",
            video_url="",
            video_thumbnail="",
            refund_policy="7-day money-back guarantee",
        )

        stats = [
            {"value": "6", "label": "Weeks", "display_order": 1},
            {"value": "30+", "label": "Hours Content", "display_order": 2},
            {"value": "3", "label": "Projects", "display_order": 3},
            {"value": "0", "label": "Prerequisites", "display_order": 4},
        ]
        for stat in stats:
            HeroStat.objects.create(landing_content=landing, **stat)

        pain_points = [
            {"title": "Information Overload?", "description": "There's too much to learn. ML, DL, LLMs, MLOps... You need a clear starting point, not another 50-hour course.", "display_order": 1},
            {"title": "Math Anxiety?", "description": "You've heard ML requires a PhD in math. The truth? You need less math than you think, and we'll teach what you need.", "display_order": 2},
            {"title": "No Coding Background?", "description": "That's okay. We start from Python basics and build up gradually. Many of our best students started from zero.", "display_order": 3},
        ]
        for pp in pain_points:
            PainPoint.objects.create(landing_content=landing, **pp)

        transformations = [
            {"before": "Complete beginner", "after": "Building ML models", "display_order": 1},
            {"before": "Math-phobic", "after": "Confident with ML math", "display_order": 2},
            {"before": "Tutorial watcher", "after": "Project builder", "display_order": 3},
        ]
        for t in transformations:
            Transformation.objects.create(landing_content=landing, **t)

        inclusions = [
            {"title": "Live Classes", "description": "2x weekly live sessions. Learn together, ask questions in real-time.", "icon": "video", "display_order": 1},
            {"title": "Beginner-Friendly", "description": "No prerequisites. We start from Python basics and build up.", "icon": "graduation-cap", "display_order": 2},
            {"title": "Mini Projects", "description": "3 hands-on projects to build your portfolio. Learn by doing.", "icon": "code", "display_order": 3},
            {"title": "Community Support", "description": "Active Discord community. Never feel stuck or alone.", "icon": "users", "display_order": 4},
        ]
        for i in inclusions:
            Inclusion.objects.create(landing_content=landing, **i)

        curriculum = [
            {"week": "Week 1-2", "title": "Python Essentials", "topics": ["Python syntax", "Data structures", "Functions", "Working with files"], "project": "Data processing script", "display_order": 1},
            {"week": "Week 3-4", "title": "Data & Visualization", "topics": ["NumPy arrays", "Pandas DataFrames", "Matplotlib & Seaborn", "Exploratory analysis"], "project": "Data analysis report", "display_order": 2},
            {"week": "Week 5-6", "title": "Intro to ML", "topics": ["What is ML?", "Supervised learning", "scikit-learn basics", "Model evaluation"], "project": "Prediction model", "display_order": 3},
        ]
        for c in curriculum:
            CurriculumModule.objects.create(landing_content=landing, **c)

        faqs = [
            {"question": "Is this really for complete beginners?", "answer": "Yes! We've designed this program for people with zero coding or ML experience. Many students start with no background and finish ready for advanced programs.", "display_order": 1},
            {"question": "How is this different from free YouTube courses?", "answer": "Structure, accountability, and community. Free resources are scattered. We give you a clear path, live support, and peers to learn with.", "display_order": 2},
            {"question": "What if I fall behind?", "answer": "All sessions are recorded. Take your time, ask questions in the community, and reach out if you need extra help. We're here for you.", "display_order": 3},
        ]
        for f in faqs:
            FAQ.objects.create(landing_content=landing, **f)
