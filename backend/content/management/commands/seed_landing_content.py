"""
Management command to seed landing page content from vsl.ts data.
This seeds the initial data into the content models.
"""
from datetime import timedelta
from django.core.management.base import BaseCommand
from django.utils import timezone
from content.models import (
    LandingPageConfig,
    CompanyLogo,
    Instructor,
    Testimonial,
    SalaryReveal,
    Bonus,
    FAQ,
    PainPoint,
    Transformation,
    Achievement,
    WhyDifferentCard,
    MentorInsight,
)


class Command(BaseCommand):
    help = 'Seeds landing page content with initial data from vsl.ts'

    def add_arguments(self, parser):
        parser.add_argument(
            '--clear',
            action='store_true',
            help='Clear existing data before seeding',
        )

    def handle(self, *args, **options):
        if options['clear']:
            self.stdout.write('Clearing existing content...')
            LandingPageConfig.objects.all().delete()
            CompanyLogo.objects.all().delete()
            Instructor.objects.all().delete()
            Testimonial.objects.all().delete()
            SalaryReveal.objects.all().delete()
            Bonus.objects.all().delete()
            FAQ.objects.all().delete()
            PainPoint.objects.all().delete()
            Transformation.objects.all().delete()
            Achievement.objects.all().delete()
            WhyDifferentCard.objects.all().delete()
            MentorInsight.objects.all().delete()
            self.stdout.write(self.style.SUCCESS('Cleared all existing content.'))

        self.seed_companies()
        self.seed_instructors()
        self.seed_testimonials()
        self.seed_salary_reveals()
        self.seed_bonuses()
        self.seed_faqs()
        self.seed_pain_points()
        self.seed_transformations()
        self.seed_achievements()
        self.seed_why_different_cards()
        self.seed_mentor_insights()
        # Seed landing config last so we can link ManyToMany
        self.seed_landing_config()

        self.stdout.write(self.style.SUCCESS('Successfully seeded all landing page content!'))

    def seed_landing_config(self):
        """Seed the landing page configuration."""
        if LandingPageConfig.objects.filter(is_active=True).exists():
            self.stdout.write('Landing page config already exists, skipping...')
            return

        config = LandingPageConfig.objects.create(
            hero_headline="Elevate Your Skills, Elevate Your Career",
            hero_subheadline="Learn From FAANG Mentors in Live Cohorts & Self-Paced Courses!",
            hero_video_url="https://www.youtube.com/embed/shdZxDCQffU",
            hero_poster_url="https://img.youtube.com/vi/shdZxDCQffU/maxresdefault.jpg",
            hero_cta_text="Explore Cohorts - Limited Seats",
            hero_cta_href="#cohorts",
            hero_urgency_text="",
            hero_stats=[
                {"value": "27+", "label": "GSoC Selections"},
                {"value": "₹1.5Cr", "label": "Highest Package"},
                {"value": "20000+", "label": "Placements"},
                {"value": "4.7/5", "label": "Rating"},
            ],
            enrollment_deadline=timezone.now() + timedelta(days=7),
            seats_left=23,
            cohort_name="System Design Engineer Cohort",
            cohort_start_date="February 1st, 2026",
            total_enrolled=20000,
            completion_rate=92,
            companies_hiring=50,
            average_rating=4.7,
            guarantee_days=7,
            contact_email="contact@algoelevate.ai",
            contact_phone="+91 8790191552",
            footer_tagline="20,000+ engineers trained. 95%+ placement rate.",
            # Why Different section
            why_different_video_url="https://www.youtube.com/embed/mCGEOYzRalQ",
            why_different_video_thumbnail="https://img.youtube.com/vi/mCGEOYzRalQ/maxresdefault.jpg",
            why_different_presenter_name="Swapnil Daga",
            why_different_presenter_title="Ex-Apple, Google London • IIIT Hyderabad Alumni",
            is_active=True,
        )

        # Link all transformations and why_different_cards
        config.transformations.set(Transformation.objects.filter(is_active=True))
        config.why_different_cards.set(WhyDifferentCard.objects.filter(is_active=True))

        self.stdout.write(f'Created landing page config: {config}')

    def seed_companies(self):
        """Seed company logos."""
        if CompanyLogo.objects.exists():
            self.stdout.write('Company logos already exist, skipping...')
            return

        companies = [
            {"name": "Netflix", "logo_url": "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"},
            {"name": "Google", "logo_url": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"},
            {"name": "Amazon", "logo_url": "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"},
            {"name": "Microsoft", "logo_url": "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"},
            {"name": "Uber", "logo_url": "https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"},
            {"name": "Adobe", "logo_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Adobe_Corporate_logo.svg/2560px-Adobe_Corporate_logo.svg.png"},
            {"name": "LinkedIn", "logo_url": "https://www.logo.wine/a/logo/LinkedIn/LinkedIn-Logo.wine.svg"},
            {"name": "PayPal", "logo_url": "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"},
            {"name": "Meta", "logo_url": "https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png"},
            {"name": "Atlassian", "logo_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Atlassian-logo.svg/1280px-Atlassian-logo.svg.png"},
            {"name": "Qualcomm", "logo_url": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Qualcomm-Logo.svg"},
            {"name": "IBM", "logo_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/960px-IBM_logo.svg.png"},
            {"name": "Walmart", "logo_url": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Walmart_logo_%282008%29.svg"},
            {"name": "Dream11", "logo_url": "https://upload.wikimedia.org/wikipedia/commons/e/e9/Dream11_Logo_2023.png"},
            {"name": "Groww", "logo_url": "https://groww.in/groww-logo-270.png"},
        ]

        for i, company in enumerate(companies):
            CompanyLogo.objects.create(
                name=company["name"],
                logo_url=company["logo_url"],
                display_order=i,
                is_active=True,
            )
        self.stdout.write(f'Created {len(companies)} company logos')

    def seed_instructors(self):
        """Seed instructors/mentors."""
        if Instructor.objects.exists():
            self.stdout.write('Instructors already exist, skipping...')
            return

        instructors = [
            {
                "name": "Manas Kumar Verma",
                "role": "Founder & CEO",
                "bio": "Envisioned AlgoUniversity and brought some of the most talented folks under one roof.",
                "image_url": "/mentors/manas.png",
                "achievement_badges": [
                    {"icon": "BarChart", "text": "Yellow @ Codeforces"},
                    {"icon": "GraduationCap", "text": "IIIT Hyderabad"}
                ],
                "experience_logos": [
                    {"name": "Directi", "url": "https://d1lrk9cp1c3gxw.cloudfront.net/static/leap/companies/directi.png"},
                    {"name": "AlphaGrep", "url": "https://d1lrk9cp1c3gxw.cloudfront.net/static/leap/companies/alphagrep.png"}
                ],
                "linkedin_url": "https://www.linkedin.com/in/thenextmkv/",
            },
            {
                "name": "Swapnil Daga",
                "role": "Co-Founder & COO",
                "bio": "3 years as Interview coach for Tech. The man behind Teaching Infrastructure.",
                "image_url": "/mentors/swapnil.png",
                "achievement_badges": [
                    {"icon": "Star", "text": "6★ on CodeChef"},
                    {"icon": "GraduationCap", "text": "IIIT Hyderabad"}
                ],
                "experience_logos": [
                    {"name": "Google", "url": "https://d1lrk9cp1c3gxw.cloudfront.net/static/leap/companies/google.png"},
                    {"name": "Apple", "url": "https://d1lrk9cp1c3gxw.cloudfront.net/static/leap/companies/apple.png"}
                ],
                "linkedin_url": "https://www.linkedin.com/in/swapnil-daga1/",
            },
            {
                "name": "Nipun Goyal",
                "role": "AI Engineer at Microsoft R&D",
                "bio": "Guided 1000+ students in Software & AI. Experienced AI Engineer at Microsoft R&D.",
                "image_url": "/mentors/nipun.png",
                "achievement_badges": [
                    {"icon": "GraduationCap", "text": "IIITH Alumni"},
                    {"icon": "Sparkles", "text": "AI/ML A* Publications"}
                ],
                "experience_logos": [
                    {"name": "Microsoft", "url": "https://uhf.microsoft.com/images/microsoft/RE1Mu3b.png"}
                ],
                "linkedin_url": "https://www.linkedin.com/in/nipun-goyal-770117216/",
            },
            {
                "name": "Nikita Agarwal",
                "role": "Head of AI at AlgoUniversity",
                "bio": "World #1 at Facebook AI HackerCup. Ex-Microsoft AI Researcher. Creator of breakthrough code-gen & reasoning AI.",
                "image_url": "/mentors/nikita.png",
                "achievement_badges": [
                    {"icon": "Trophy", "text": "Meta HackerCup Winner"},
                    {"icon": "GraduationCap", "text": "IIITH CS"}
                ],
                "experience_logos": [
                    {"name": "Microsoft", "url": "https://uhf.microsoft.com/images/microsoft/RE1Mu3b.png"},
                    {"name": "Indeed", "url": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Indeed_logo.png"}
                ],
                "linkedin_url": "https://www.linkedin.com/in/nikita-agawal-iiith/",
            },
        ]

        for i, instructor in enumerate(instructors):
            Instructor.objects.create(
                name=instructor["name"],
                role=instructor["role"],
                bio=instructor["bio"],
                image_url=instructor["image_url"],
                achievement_badges=instructor["achievement_badges"],
                experience_logos=instructor["experience_logos"],
                linkedin_url=instructor["linkedin_url"],
                display_order=i,
                is_active=True,
            )
        self.stdout.write(f'Created {len(instructors)} instructors')

    def seed_testimonials(self):
        """Seed testimonials."""
        if Testimonial.objects.exists():
            self.stdout.write('Testimonials already exist, skipping...')
            return

        testimonials = [
            {
                "name": "Rahul Sharma",
                "role": "SDE-2",
                "company": "Google",
                "previous_role": "Fresher (BCA Graduate)",
                "image_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=rahul",
                "content": "I went from a complete fresher to landing a ₹45 LPA package at Google. The system design sessions and mock interviews were game-changers. The 1:1 mentorship helped me understand exactly what FAANG companies are looking for.",
                "rating": 5,
                "salary_before": "₹0",
                "salary_after": "₹45 LPA",
                "category": "fresher",
                "testimonial_type": "salary",
                "is_featured": True,
            },
            {
                "name": "Priya Patel",
                "role": "Senior Engineer",
                "company": "Stripe",
                "previous_role": "TCS (₹4 LPA)",
                "image_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=priya",
                "content": "Left my ₹4 LPA TCS job, joined the cohort, and within 6 months I was at Stripe. The hands-on projects and mentor guidance made all the difference. Building a real payment system during the cohort directly helped in my Stripe interview.",
                "rating": 5,
                "salary_before": "₹4 LPA",
                "salary_after": "₹65 LPA",
                "category": "career-switch",
                "testimonial_type": "salary",
                "is_featured": True,
            },
            {
                "name": "Amit Kumar",
                "role": "Tech Lead",
                "company": "Amazon",
                "previous_role": "SDE-1 at startup",
                "image_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=amit",
                "content": "The curriculum is incredibly well-structured. I went from a mid-level developer to Tech Lead at Amazon. The peer learning environment pushed me to achieve more. The system design deep-dives were exactly what I needed.",
                "rating": 5,
                "salary_before": "₹18 LPA",
                "salary_after": "₹52 LPA",
                "category": "experienced",
                "testimonial_type": "salary",
                "is_featured": False,
            },
            {
                "name": "Sneha Reddy",
                "role": "ML Engineer",
                "company": "Meta",
                "previous_role": "Fresher (Tier-3 college)",
                "image_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=sneha",
                "content": "Coming from a tier-3 college, I never thought I'd work at a FAANG. This program gave me the skills, confidence, and network to make it happen. The mock interviews with actual FAANG engineers were invaluable.",
                "rating": 5,
                "salary_before": "₹0",
                "salary_after": "₹58 LPA",
                "category": "fresher",
                "testimonial_type": "salary",
                "is_featured": True,
            },
            {
                "name": "Vikram Singh",
                "role": "Staff Engineer",
                "company": "Microsoft",
                "previous_role": "SDE-1 at Infosys",
                "image_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=vikram",
                "content": "Best investment in my career. The deep-dive into system design and distributed systems helped me crack the Staff Engineer interview at Microsoft. The alumni network referrals fast-tracked my application.",
                "rating": 5,
                "salary_before": "₹8 LPA",
                "salary_after": "₹72 LPA",
                "category": "career-switch",
                "testimonial_type": "salary",
                "is_featured": False,
            },
            {
                "name": "Ananya Gupta",
                "role": "Founding Engineer",
                "company": "YC Startup",
                "previous_role": "Freelancer",
                "image_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=ananya",
                "content": "The portfolio projects I built during the cohort helped me land a founding engineer role at a YC-backed startup. Now I have equity and a great salary! The real-world projects set me apart from other candidates.",
                "rating": 5,
                "salary_before": "₹6 LPA",
                "salary_after": "₹40 LPA + Equity",
                "category": "career-switch",
                "testimonial_type": "text",
                "is_featured": False,
            },
            {
                "name": "Karthik Menon",
                "role": "Backend Engineer",
                "company": "Netflix",
                "previous_role": "Fresher (NIT Graduate)",
                "image_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=karthik",
                "content": "The video streaming project we built was basically Netflix lite. When I walked into the interview explaining how I handled video transcoding and CDN distribution, the interviewers were impressed. Got the offer the same week!",
                "rating": 5,
                "salary_before": "₹0",
                "salary_after": "₹62 LPA",
                "category": "fresher",
                "testimonial_type": "salary",
                "is_featured": False,
            },
            {
                "name": "Deepika Nair",
                "role": "SDE-2",
                "company": "Uber",
                "previous_role": "TCS (₹5 LPA)",
                "image_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=deepika",
                "content": "Service-based to product-based transition was my dream. The cohort not only taught me the skills but also gave me confidence. The mock interviews helped me understand exactly what top companies look for.",
                "rating": 5,
                "salary_before": "₹5 LPA",
                "salary_after": "₹48 LPA",
                "category": "career-switch",
                "testimonial_type": "salary",
                "is_featured": False,
            },
            {
                "name": "Arjun Mehta",
                "role": "Senior SDE",
                "company": "Coinbase",
                "previous_role": "SDE at Infosys (₹7 LPA)",
                "image_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=arjun",
                "content": "From Infosys to Coinbase in 8 months. The blockchain module was exactly what I needed. Building a crypto exchange simulator during the cohort directly helped in my interviews.",
                "rating": 5,
                "salary_before": "₹7 LPA",
                "salary_after": "₹55 LPA",
                "category": "career-switch",
                "testimonial_type": "salary",
                "is_featured": False,
            },
            {
                "name": "Meera Joshi",
                "role": "Platform Engineer",
                "company": "Shopify",
                "previous_role": "Fresher (BITS Pilani)",
                "image_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=meera",
                "content": "As a fresher, I was lost in tutorial hell. The structured curriculum and project-based learning changed everything. The payment gateway project impressed Shopify interviewers so much they fast-tracked my offer.",
                "rating": 5,
                "salary_before": "₹0",
                "salary_after": "₹42 LPA",
                "category": "fresher",
                "testimonial_type": "text",
                "is_featured": True,
            },
        ]

        for i, t in enumerate(testimonials):
            Testimonial.objects.create(
                name=t["name"],
                role=t["role"],
                company=t["company"],
                previous_role=t["previous_role"],
                image_url=t["image_url"],
                content=t["content"],
                rating=t["rating"],
                salary_before=t["salary_before"],
                salary_after=t["salary_after"],
                category=t["category"],
                testimonial_type=t["testimonial_type"],
                is_featured=t["is_featured"],
                display_order=i,
                is_active=True,
            )
        self.stdout.write(f'Created {len(testimonials)} testimonials')

    def seed_salary_reveals(self):
        """Seed salary reveals."""
        if SalaryReveal.objects.exists():
            self.stdout.write('Salary reveals already exist, skipping...')
            return

        reveals = [
            {
                "name": "Rahul S.",
                "image_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=rahul",
                "previous_company": "Fresher",
                "current_company": "Google",
                "salary_before": "₹0",
                "salary_after": "₹45 LPA",
                "percent_increase": 100,
                "timeline": "6 months",
            },
            {
                "name": "Priya P.",
                "image_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=priya",
                "previous_company": "TCS",
                "current_company": "Stripe",
                "salary_before": "₹4 LPA",
                "salary_after": "₹65 LPA",
                "percent_increase": 1525,
                "timeline": "6 months",
            },
            {
                "name": "Vikram S.",
                "image_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=vikram",
                "previous_company": "Infosys",
                "current_company": "Microsoft",
                "salary_before": "₹8 LPA",
                "salary_after": "₹72 LPA",
                "percent_increase": 800,
                "timeline": "8 months",
            },
            {
                "name": "Sneha R.",
                "image_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=sneha",
                "previous_company": "Tier-3 College",
                "current_company": "Meta",
                "salary_before": "₹0",
                "salary_after": "₹58 LPA",
                "percent_increase": 100,
                "timeline": "7 months",
            },
            {
                "name": "Karthik M.",
                "image_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=karthik",
                "previous_company": "NIT Graduate",
                "current_company": "Netflix",
                "salary_before": "₹0",
                "salary_after": "₹62 LPA",
                "percent_increase": 100,
                "timeline": "5 months",
            },
            {
                "name": "Deepika N.",
                "image_url": "https://api.dicebear.com/7.x/avataaars/svg?seed=deepika",
                "previous_company": "TCS",
                "current_company": "Uber",
                "salary_before": "₹5 LPA",
                "salary_after": "₹48 LPA",
                "percent_increase": 860,
                "timeline": "6 months",
            },
        ]

        for i, r in enumerate(reveals):
            SalaryReveal.objects.create(
                name=r["name"],
                image_url=r["image_url"],
                previous_company=r["previous_company"],
                current_company=r["current_company"],
                salary_before=r["salary_before"],
                salary_after=r["salary_after"],
                percent_increase=r["percent_increase"],
                timeline=r["timeline"],
                display_order=i,
                is_active=True,
            )
        self.stdout.write(f'Created {len(reveals)} salary reveals')

    def seed_bonuses(self):
        """Seed bonuses."""
        if Bonus.objects.exists():
            self.stdout.write('Bonuses already exist, skipping...')
            return

        bonuses = [
            {
                "title": "DSA Interview Crash Course",
                "description": "50+ hours of Data Structures & Algorithms content with 200+ practice problems solved step-by-step.",
                "value": "₹15,000",
                "features": ["200+ problems", "Video solutions", "Company-specific prep", "Pattern recognition"],
                "icon_name": "FileText",
                "is_active": False,  # Disabled in current DB
            },
            {
                "title": "System Design Interview Guide",
                "description": "Complete system design interview preparation with 20+ real company case studies.",
                "value": "₹10,000",
                "features": ["20+ case studies", "FAANG patterns", "Template frameworks", "Mock sessions"],
                "icon_name": "Video",
                "is_active": True,
            },
            {
                "title": "Resume & LinkedIn Optimization",
                "description": "Get your resume and LinkedIn profile reviewed and optimized by industry experts.",
                "value": "₹5,000",
                "features": ["Personal review", "ATS optimization", "LinkedIn makeover", "Cover letter templates"],
                "icon_name": "Users",
                "is_active": True,
            },
            {
                "title": "Lifetime Community Access",
                "description": "Join our private Discord community with 5000+ engineers for networking and job referrals.",
                "value": "₹10,000",
                "features": ["Job referrals", "Study groups", "Mentor access", "Alumni network"],
                "icon_name": "MessageCircle",
                "is_active": False,  # Disabled in current DB
            },
            {
                "title": "Mock Interview Sessions",
                "description": "3 mock interview sessions with engineers from FAANG companies with detailed feedback.",
                "value": "₹9,000",
                "features": ["3 sessions", "FAANG interviewers", "Detailed feedback", "Recording included"],
                "icon_name": "Gift",
                "is_active": False,  # Disabled in current DB
            },
        ]

        for i, b in enumerate(bonuses):
            Bonus.objects.create(
                title=b["title"],
                description=b["description"],
                value=b["value"],
                features=b["features"],
                icon_name=b["icon_name"],
                display_order=i,
                is_active=b["is_active"],
            )
        self.stdout.write(f'Created {len(bonuses)} bonuses')

    def seed_faqs(self):
        """Seed FAQs."""
        if FAQ.objects.exists():
            self.stdout.write('FAQs already exist, skipping...')
            return

        faqs = [
            {
                "question": "What if I can't attend live sessions?",
                "answer": "All live sessions are recorded and available within 24 hours. You'll have lifetime access to recordings, plus you can catch up during office hours or through our async Discord community.",
            },
            {
                "question": "Is this worth it for experienced developers?",
                "answer": "Our cohorts have SDE-2 and SDE-3 level engineers who wanted to level up their system design skills. The advanced modules on distributed systems, scalability, and architecture are specifically designed for experienced developers aiming for senior/staff roles.",
            },
            {
                "question": "What's the refund policy?",
                "answer": "We offer a 7-day no-questions-asked refund policy. If you're not satisfied within the first week, you'll get a full refund. We're confident you'll love the program.",
            },
            {
                "question": "How is this different from YouTube tutorials?",
                "answer": "Three key differences: 1) Structured curriculum with accountability and deadlines, 2) Live mentorship and code reviews from industry experts, 3) A peer community for networking and job referrals. Our placement rate speaks for itself.",
            },
            {
                "question": "What kind of projects will I build?",
                "answer": "You'll build production-grade systems: a real-time chat app (like Discord), a payment gateway (like Razorpay), a video streaming platform (like Netflix), and an AI-powered search engine. These projects go directly into your portfolio.",
            },
            {
                "question": "Do you provide job placement assistance?",
                "answer": "Yes! We provide resume reviews, mock interviews, and direct referrals to our hiring partners (which include Google, Amazon, Microsoft, Stripe, and 50+ other companies). Our alumni network is also very active in referring candidates.",
            },
        ]

        for i, f in enumerate(faqs):
            FAQ.objects.create(
                question=f["question"],
                answer=f["answer"],
                display_order=i,
                is_active=True,
            )
        self.stdout.write(f'Created {len(faqs)} FAQs')

    def seed_pain_points(self):
        """Seed pain points for problem/agitation sections."""
        if PainPoint.objects.exists():
            self.stdout.write('Pain points already exist, skipping...')
            return

        pain_points = [
            # General pain points (for landing page / default)
            {
                "icon_name": "Frown",
                "title": "Stuck in tutorial hell",
                "description": "Watching 100+ hours of tutorials but can't build anything real on your own",
            },
            {
                "icon_name": "XCircle",
                "title": "Rejected in interviews",
                "description": "Applied to 50+ companies, rejected from all. No idea what went wrong",
            },
            {
                "icon_name": "RefreshCw",
                "title": "Building CRUD apps forever",
                "description": "While others are building systems that serve millions of users",
            },
            {
                "icon_name": "Compass",
                "title": "No mentor or guidance",
                "description": "Learning alone without feedback, code reviews, or clear direction",
            },
            # AI/ML specific pain points
            {
                "icon_name": "Frown",
                "title": "Drowning in ML theory",
                "description": "Reading papers and watching lectures but can't build real AI systems",
            },
            {
                "icon_name": "XCircle",
                "title": "LLM knowledge gap",
                "description": "ChatGPT changed everything but you're still learning outdated ML techniques",
            },
            {
                "icon_name": "RefreshCw",
                "title": "Toy projects only",
                "description": "Your portfolio has MNIST and Titanic, not production ML systems",
            },
            {
                "icon_name": "Compass",
                "title": "No clear AI career path",
                "description": "ML Engineer? AI Engineer? Data Scientist? Confused about direction",
            },
            # System Design specific pain points
            {
                "icon_name": "Frown",
                "title": "Failing system design rounds",
                "description": "Technical skills are strong but can't design scalable systems in interviews",
            },
            {
                "icon_name": "XCircle",
                "title": "No large-scale experience",
                "description": "Your apps handle 100 users, interviewers ask about 100 million",
            },
            {
                "icon_name": "RefreshCw",
                "title": "Memorizing not understanding",
                "description": "You've read the blog posts but can't adapt designs on the fly",
            },
            {
                "icon_name": "Compass",
                "title": "Stuck at mid-level",
                "description": "System design is the barrier between SDE2 and senior/staff roles",
            },
        ]

        for i, pp in enumerate(pain_points):
            PainPoint.objects.create(
                icon_name=pp["icon_name"],
                title=pp["title"],
                description=pp["description"],
                display_order=i,
                is_active=True,
            )
        self.stdout.write(f'Created {len(pain_points)} pain points')

    def seed_transformations(self):
        """Seed before/after transformations."""
        if Transformation.objects.exists():
            self.stdout.write('Transformations already exist, skipping...')
            return

        transformations = [
            # General transformations (for landing page / default)
            {"before": "Watching tutorials endlessly", "after": "Building production systems"},
            {"before": "Applying to 100 jobs blindly", "after": "Getting referrals from Top Engineers"},
            {"before": "₹6-12 LPA salary ceiling", "after": "₹25-50+ LPA at top companies"},
            {"before": "Imposter syndrome daily", "after": "Confident senior engineer"},
            {"before": "Rejected in interviews", "after": "Multiple competing offers"},
            # AI/ML specific transformations
            {"before": "Reading ML papers confused", "after": "Building production AI systems"},
            {"before": "Using ChatGPT as a user", "after": "Fine-tuning and deploying LLMs"},
            {"before": "MNIST and toy datasets", "after": "ML pipelines handling real data at scale"},
            {"before": "₹8-15 LPA salary", "after": "₹30-50+ LPA at AI companies"},
            {"before": "Imposter syndrome in AI", "after": "Confident AI/ML Engineer"},
            # System Design specific transformations
            {"before": "Failing design interviews", "after": "Cracking FAANG system design rounds"},
            {"before": "Apps for 100 users", "after": "Designing systems for 100M+ users"},
            {"before": "Monolithic thinking only", "after": "Distributed systems expert"},
            {"before": "Stuck at SDE2 level", "after": "Senior/Staff engineer roles"},
            {"before": "₹15-25 LPA ceiling", "after": "₹50-80+ LPA offers"},
        ]

        for i, t in enumerate(transformations):
            Transformation.objects.create(
                before=t["before"],
                after=t["after"],
                display_order=i,
                is_active=True,
            )
        self.stdout.write(f'Created {len(transformations)} transformations')

    def seed_achievements(self):
        """Seed achievement/success story showcase items."""
        if Achievement.objects.exists():
            self.stdout.write('Achievements already exist, skipping...')
            return

        achievements = [
            {
                "badge_text": "GLOBAL RANK #1",
                "title": "History Made at NeurIPS.",
                "subtitle": "The first Indian team to win a gold medal at the NeurIPS 2024 LLM Efficiency Challenge",
                "description": "Our AI cohort students achieved what no Indian team has done before - winning the prestigious NeurIPS LLM Efficiency Challenge. They built a highly optimized language model that outperformed teams from Google, Meta, and top universities worldwide.",
                "highlights": [
                    {"icon": "Trophy", "text": "1st Indian Team"},
                    {"icon": "MapPin", "text": "NeurIPS 2024"},
                    {"icon": "Crown", "text": "Global Rank #1"},
                ],
                "video_url": "https://www.youtube.com/embed/dQw4w9WgXcQ",
                "video_thumbnail": "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
            },
            {
                "badge_text": "OPEN SOURCE SUCCESS",
                "title": "20+ GSoC Selections in 2024",
                "subtitle": "More selections than any other program in India",
                "description": "Our students secured 20+ Google Summer of Code selections in 2024, contributing to major open source projects like Kubernetes, TensorFlow, and React. Our structured open source contribution track prepares students for real-world collaboration.",
                "highlights": [
                    {"icon": "Star", "text": "20+ Selections"},
                    {"icon": "Award", "text": "GSoC 2024"},
                    {"icon": "Trophy", "text": "#1 in India"},
                ],
                "video_url": "",
                "video_thumbnail": "",
            },
            {
                "badge_text": "HACKATHON WINNERS",
                "title": "Dominated 50+ Hackathons in 2024",
                "subtitle": "Our students won prizes at ETHIndia, Smart India Hackathon, and more",
                "description": "From blockchain to AI, our students consistently win top prizes at major hackathons. The hands-on project experience from our cohorts translates directly to hackathon success.",
                "highlights": [
                    {"icon": "Trophy", "text": "50+ Wins"},
                    {"icon": "Star", "text": "ETHIndia Winner"},
                    {"icon": "Award", "text": "SIH Finalist"},
                ],
                "video_url": "",
                "video_thumbnail": "",
            },
        ]

        for i, a in enumerate(achievements):
            Achievement.objects.create(
                badge_text=a["badge_text"],
                title=a["title"],
                subtitle=a["subtitle"],
                description=a["description"],
                highlights=a["highlights"],
                video_url=a.get("video_url", ""),
                video_thumbnail=a.get("video_thumbnail", ""),
                display_order=i,
                is_active=True,
            )
        self.stdout.write(f'Created {len(achievements)} achievements')

    def seed_why_different_cards(self):
        """Seed Why Different cards."""
        if WhyDifferentCard.objects.exists():
            self.stdout.write('Why Different cards already exist, skipping...')
            return

        cards = [
            {
                "icon_name": "Rocket",
                "title": "1. Learn AI from 2025, Not 2020",
                "description": "No outdated pandas tutorials. Learn Transformers, RAG, LLM Agents, and Fine-tuning - the tech stack companies are hiring for right now.",
            },
            {
                "icon_name": "Zap",
                "title": "2. Fail Forward, Learn Faster",
                "description": "Build broken systems, fix them, understand why. This is how senior engineers learned - through real experience, not perfect tutorials.",
            },
            {
                "icon_name": "Package",
                "title": "3. Ship, Don't Just Code",
                "description": "Every project goes live. Learn Docker, FastAPI, AWS, and MLOps - the production skills that separate engineers from students.",
            },
            {
                "icon_name": "Briefcase",
                "title": "4. Portfolio That Gets Interviews",
                "description": "Not another MNIST classifier. Build: RAG systems for real documents, Fine-tuned models for business use, Production APIs that scale.",
            },
            {
                "icon_name": "Users",
                "title": "5. Apprenticeship, Not Lectures",
                "description": "Live mentorship from FAANG engineers who built production AI systems. Code reviews, architecture decisions, career guidance.",
            },
        ]

        for i, card in enumerate(cards):
            WhyDifferentCard.objects.create(
                icon_name=card["icon_name"],
                title=card["title"],
                description=card["description"],
                display_order=i,
                is_active=True,
            )
        self.stdout.write(f'Created {len(cards)} Why Different cards')

    def seed_mentor_insights(self):
        """Seed mentor insight videos."""
        if MentorInsight.objects.exists():
            self.stdout.write('Mentor insights already exist, skipping...')
            return

        insights = [
            {
                "title": "The Engineering Mindset",
                "category": "Leadership",
                "description": "How top engineering leaders approach problem-solving at scale.",
                "video_url": "https://www.youtube.com/shorts/JvrPpHAls4c",
                "thumbnail_url": "https://img.youtube.com/vi/JvrPpHAls4c/maxresdefault.jpg",
            },
            {
                "title": "Learning First, Hype Last",
                "category": "Career Strategy",
                "description": "Why mastering fundamentals is the only shortcut in tech.",
                "video_url": "https://www.youtube.com/shorts/AwSAr-y39J8",
                "thumbnail_url": "https://img.youtube.com/vi/AwSAr-y39J8/maxresdefault.jpg",
            },
            {
                "title": "The Future of AI",
                "category": "Industry Vision",
                "description": "Where the landscape is heading: from research to reality.",
                "video_url": "https://www.youtube.com/shorts/5plIqzO2fEY",
                "thumbnail_url": "https://img.youtube.com/vi/5plIqzO2fEY/maxresdefault.jpg",
            },
            {
                "title": "The Highest Paying Role",
                "category": "Market Trends",
                "description": "Why AI Engineering is rapidly becoming the most valuable skill set.",
                "video_url": "https://www.youtube.com/shorts/BP1NQTvheDA",
                "thumbnail_url": "https://img.youtube.com/vi/BP1NQTvheDA/maxresdefault.jpg",
            },
            {
                "title": "The Shift to Agentic AI",
                "category": "Tech Evolution",
                "description": "How agents are replacing traditional workflows in the next era.",
                "video_url": "https://www.youtube.com/shorts/Cv4WzmyBPCc",
                "thumbnail_url": "https://img.youtube.com/vi/Cv4WzmyBPCc/maxresdefault.jpg",
            },
        ]

        for i, insight in enumerate(insights):
            MentorInsight.objects.create(
                title=insight["title"],
                category=insight["category"],
                description=insight["description"],
                video_url=insight["video_url"],
                thumbnail_url=insight["thumbnail_url"],
                display_order=i + 1,
                is_active=True,
            )
        self.stdout.write(f'Created {len(insights)} mentor insights')
