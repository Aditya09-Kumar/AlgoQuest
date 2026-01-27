from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from cohorts.models import Cohort, PricingPlan

User = get_user_model()


class Command(BaseCommand):
    help = 'Seed the database with initial data'

    def handle(self, *args, **options):
        self.stdout.write('Seeding database...')

        # Create cohorts
        self.create_cohorts()

        # Create pricing plans
        self.create_pricing_plans()

        # Create demo users
        self.create_demo_users()

        self.stdout.write(self.style.SUCCESS('Successfully seeded database!'))

    def create_cohorts(self):
        cohorts_data = [
            {
                'name': 'AI Engineer Cohort',
                'slug': 'ai-engineer',
                'description': 'Master the skills to build and deploy production-ready AI systems',
                'long_description': 'Become a skilled AI Engineer capable of designing, building, and deploying production-ready AI systems. Learn from industry experts and work on real-world projects.',
                'icon': '',
                'color': 'from-purple-500 to-indigo-600',
                'image': 'https://placehold.co/600x400/4c1d95/e9d5ff.png?text=AI%0AEngineering&font=roboto',
                'duration': '12 weeks',
                'level': 'Intermediate',
                'enrolled_count': 2847,
                'start_date': 'Feb 1, 2025',
                'price': 35400,
                'original_price': 60000,
                'features': [
                    '12-week intensive program',
                    'Live sessions with industry experts',
                    'Hands-on projects',
                    '1:1 mentorship',
                    'Career support',
                    'Certificate of completion'
                ],
                'curriculum': [
                    {
                        'title': 'Foundation',
                        'topics': ['Python for AI', 'Mathematics for ML', 'Data Processing']
                    },
                    {
                        'title': 'Machine Learning',
                        'topics': ['Supervised Learning', 'Unsupervised Learning', 'Model Evaluation']
                    },
                    {
                        'title': 'Deep Learning',
                        'topics': ['Neural Networks', 'CNNs', 'RNNs & Transformers']
                    },
                    {
                        'title': 'Production AI',
                        'topics': ['MLOps', 'Model Deployment', 'Monitoring & Scaling']
                    }
                ]
            },
            {
                'name': 'System Design Cohort',
                'slug': 'system-design',
                'description': 'Learn to design scalable, reliable, and maintainable systems',
                'long_description': 'Master the art of designing large-scale distributed systems. Learn the principles and patterns used by top tech companies to build systems that serve millions of users.',
                'icon': '',
                'color': 'from-emerald-500 to-teal-600',
                'image': 'https://placehold.co/600x400/064e3b/a7f3d0.png?text=System%0ADesign&font=roboto',
                'duration': '10 weeks',
                'level': 'Advanced',
                'enrolled_count': 1923,
                'start_date': 'Feb 1, 2025',
                'price': 35400,
                'original_price': 60000,
                'features': [
                    '10-week comprehensive program',
                    'Real case studies',
                    'Architecture reviews',
                    'Mock interviews',
                    'Industry mentors',
                    'Interview preparation'
                ],
                'curriculum': [
                    {
                        'title': 'Fundamentals',
                        'topics': ['Scalability', 'Load Balancing', 'Caching']
                    },
                    {
                        'title': 'Data Systems',
                        'topics': ['Databases', 'Data Partitioning', 'Replication']
                    },
                    {
                        'title': 'Distributed Systems',
                        'topics': ['CAP Theorem', 'Consensus', 'Message Queues']
                    },
                    {
                        'title': 'Case Studies',
                        'topics': ['URL Shortener', 'Twitter', 'Netflix']
                    }
                ]
            },
            {
                'name': 'AI Development Cohort',
                'slug': 'ai-development',
                'description': 'Build intelligent applications using cutting-edge AI technologies',
                'long_description': 'Learn to integrate AI capabilities into applications. Master LLMs, prompt engineering, RAG, and build AI-powered products that users love.',
                'icon': '',
                'color': 'from-orange-500 to-red-600',
                'image': 'https://placehold.co/600x400/7c2d12/fed7aa.png?text=AI%0ADevelopment&font=roboto',
                'duration': '8 weeks',
                'level': 'Beginner',
                'enrolled_count': 3156,
                'start_date': 'Feb 1, 2025',
                'price': 35400,
                'original_price': 60000,
                'features': [
                    '8-week practical program',
                    'Project-based learning',
                    'AI tools & frameworks',
                    'Community access',
                    'Portfolio projects',
                    'Job referrals'
                ],
                'curriculum': [
                    {
                        'title': 'AI Fundamentals',
                        'topics': ['LLM Basics', 'Prompt Engineering', 'API Integration']
                    },
                    {
                        'title': 'Building with AI',
                        'topics': ['RAG Systems', 'Vector Databases', 'Embeddings']
                    },
                    {
                        'title': 'Advanced Techniques',
                        'topics': ['Fine-tuning', 'Agents', 'Function Calling']
                    },
                    {
                        'title': 'Production',
                        'topics': ['Cost Optimization', 'Safety & Guardrails', 'Deployment']
                    }
                ]
            }
        ]

        for cohort_data in cohorts_data:
            cohort, created = Cohort.objects.update_or_create(
                slug=cohort_data['slug'],
                defaults=cohort_data
            )
            status = 'Created' if created else 'Updated'
            self.stdout.write(f'  {status} cohort: {cohort.name}')

    def create_pricing_plans(self):
        # Default pricing plan template (same for all cohorts initially)
        pricing_plans_template = [
            {
                'plan_id': 'upfront',
                'name': 'Pay Upfront',
                'badge': 'SAVE 50%',
                'original_price': 60000,
                'price': 30000,
                'price_per_month': None,
                'gst_rate': 0.18,
                'total': 35400,
                'description': 'One-time payment',
                'highlight': True,
                'display_order': 1
            },
            {
                'plan_id': 'monthly',
                'name': 'Monthly EMI',
                'badge': 'SAVE 25%',
                'original_price': 60000,
                'price': None,
                'price_per_month': 15000,
                'gst_rate': 0.18,
                'total': 17700,
                'description': 'First Payment',
                'highlight': False,
                'display_order': 2
            },
            {
                'plan_id': 'trial',
                'name': 'Starter Access',
                'badge': '2-WEEK TRIAL',
                'original_price': None,
                'price': 5000,
                'price_per_month': None,
                'gst_rate': 0.18,
                'total': 5900,
                'description': 'Limited access, non-refundable',
                'highlight': False,
                'display_order': 3
            }
        ]

        # Create pricing plans for each active cohort
        cohorts = Cohort.objects.filter(is_active=True)
        for cohort in cohorts:
            for plan_data in pricing_plans_template:
                plan, created = PricingPlan.objects.update_or_create(
                    cohort=cohort,
                    plan_id=plan_data['plan_id'],
                    defaults=plan_data
                )
                status = 'Created' if created else 'Updated'
                self.stdout.write(f'  {status} pricing plan: {cohort.name} - {plan.name}')

    def create_demo_users(self):
        demo_users = [
            {
                'username': 'demo@algoquest.com',
                'email': 'demo@algoquest.com',
                'first_name': 'Demo User',
                'phone': '9876543210',
                'password': 'demo123',
            },
            {
                'username': 'test@example.com',
                'email': 'test@example.com',
                'first_name': 'Test User',
                'phone': '9123456789',
                'password': 'test123',
            }
        ]

        for user_data in demo_users:
            password = user_data.pop('password')
            user, created = User.objects.get_or_create(
                email=user_data['email'],
                defaults=user_data
            )
            if created:
                user.set_password(password)
                user.save()
                self.stdout.write(f'  Created user: {user.email}')
            else:
                self.stdout.write(f'  User already exists: {user.email}')
