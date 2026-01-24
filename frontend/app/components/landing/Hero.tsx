import { Play, ArrowRight } from "lucide-react";

interface HeroProps {
  spotsRemaining?: number;
  cohortName?: string;
}

export function Hero({ spotsRemaining, cohortName }: HeroProps) {
  return (
    <section className="relative pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-bg opacity-5" />

      <div className="container-custom relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full text-primary-700 text-sm font-medium mb-6 animate-fade-in">
            <span className="w-2 h-2 bg-primary-500 rounded-full mr-2 animate-pulse" />
            {spotsRemaining !== undefined && spotsRemaining <= 20
              ? `Only ${spotsRemaining} spots left!`
              : "Limited Spots Available"}{" "}
            {cohortName ? `for ${cohortName.split(" - ")[1] || cohortName}` : ""}
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 animate-slide-up">
            Master AI.{" "}
            <span className="gradient-text">Build Real Projects.</span>{" "}
            Get Hired.
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto animate-slide-up">
            Join our intensive 10-week program. Learn from FAANG mentors, build
            production-ready AI systems, and land your dream job in AI/ML.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-slide-up">
            <a
              href="#pricing"
              className="btn-primary btn-lg w-full sm:w-auto group"
            >
              Apply Now
              <ArrowRight
                size={20}
                className="ml-2 group-hover:translate-x-1 transition-transform"
              />
            </a>
            <button
              type="button"
              className="btn-outline btn-lg w-full sm:w-auto group"
              onClick={() => {
                // TODO: Open video modal
                console.log("Open VSL video");
              }}
            >
              <Play size={20} className="mr-2" />
              Watch Video
            </button>
          </div>

          {/* Video Section */}
          <div className="relative max-w-3xl mx-auto animate-fade-in">
            {/*
              PLACEHOLDER: Hero Video (VSL - Video Sales Letter)
              Requirements:
              - Format: MP4 (H.264) + WebM fallback for browser compatibility
              - Dimensions: 1920x1080 (16:9 aspect ratio)
              - Duration: 2-5 minutes
              - Content: Compelling VSL explaining program value proposition
              - Thumbnail: High-quality JPG with play button overlay
              - Autoplay: No (user-initiated)
              - Subtitles: VTT file for accessibility

              Replace the placeholder below with:
              <video
                poster="/assets/placeholder/hero-video-thumbnail.jpg"
                controls
                className="w-full rounded-xl shadow-2xl"
              >
                <source src="/assets/videos/hero-vsl.mp4" type="video/mp4" />
                <source src="/assets/videos/hero-vsl.webm" type="video/webm" />
                <track kind="captions" src="/assets/videos/hero-vsl.vtt" srclang="en" label="English" />
              </video>
            */}
            <div className="aspect-video bg-gray-100 rounded-xl shadow-2xl flex items-center justify-center border border-gray-200">
              <div className="text-center p-8">
                <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-primary-700 transition-colors">
                  <Play size={32} className="text-white ml-1" />
                </div>
                <p className="text-gray-500 text-sm">
                  Video Sales Letter Placeholder
                </p>
                <p className="text-gray-400 text-xs mt-1">
                  Click to play (2-5 min)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
