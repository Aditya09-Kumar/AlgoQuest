"use client";

import { useState } from "react";
import { Check, Play, X } from "lucide-react";
import { Section, Container } from "~/components/ui";
import { ScrollReveal } from "~/components/animations";
import type { ProgramOverviewConfig } from "~/lib/api";

interface EverythingYouNeedSectionProps {
  features: string[];
  programOverview?: ProgramOverviewConfig;
  cohortName?: string;
}

function getYouTubeVideoId(url: string): string | null {
  // Handle youtube.com/watch?v=ID
  const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  if (watchMatch) return watchMatch[1];

  // Handle youtu.be/ID
  const shortMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (shortMatch) return shortMatch[1];

  // Handle youtube.com/embed/ID
  const embedMatch = url.match(/embed\/([a-zA-Z0-9_-]+)/);
  if (embedMatch) return embedMatch[1];

  return null;
}

function getYouTubeThumbnail(url: string): string {
  const videoId = getYouTubeVideoId(url);
  if (videoId) {
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  }
  return "";
}

function getYouTubeEmbedUrl(url: string): string {
  const videoId = getYouTubeVideoId(url);
  if (videoId) {
    return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
  }
  return url;
}

export function EverythingYouNeedSection({
  features,
  programOverview,
  cohortName = "an Engineer",
}: EverythingYouNeedSectionProps) {
  const [showVideoModal, setShowVideoModal] = useState(false);

  // Split features into left and right columns
  const midpoint = Math.ceil(features.length / 2);
  const leftItems = features.slice(0, midpoint);
  const rightItems = features.slice(midpoint);

  return (
    <Section variant="default" padding="lg" className="bg-gradient-to-b from-black to-gray-900">
      <Container>
        <ScrollReveal>
          <h2 className="text-3xl lg:text-5xl font-bold text-white text-center mb-16 lg:mb-24">
            Everything You Need to Become{" "}
            <span className="text-primary">{cohortName}</span>
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="space-y-5 lg:space-y-6">
            {leftItems.map((item, index) => (
              <div key={index} className="flex items-center gap-3 lg:gap-4">
                <div className="flex-shrink-0 w-7 h-7 lg:w-8 lg:h-8 rounded-full bg-primary flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.6)]">
                  <Check size={16} className="text-white" />
                </div>
                <span className="text-white text-base lg:text-lg font-medium">{item}</span>
              </div>
            ))}
          </div>

          {/* Center - Checklist Visual (shown last on mobile) */}
          <div className="flex justify-center order-last lg:order-none">
            <div className="relative w-56 h-72 lg:w-64 lg:h-80">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl blur-2xl"></div>
              <div className="relative z-10 w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border border-white/20 p-5 lg:p-6 shadow-2xl">
                <div className="flex flex-col h-full">
                  <div className="bg-primary/20 border border-primary rounded-lg p-3 mb-4">
                    <div className="text-white font-bold text-base lg:text-lg mb-2">
                      Program Checklist
                    </div>
                    <div className="space-y-2">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Check size={14} className="text-primary" />
                          <div className="h-2 bg-white/20 rounded flex-1"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex-1 flex items-end justify-center">
                    <div className="w-16 h-24 bg-primary rounded-t-lg relative">
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-16 border-2 border-white rounded-sm"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-5 lg:space-y-6">
            {rightItems.map((item, index) => (
              <div key={index} className="flex items-center gap-3 lg:gap-4">
                <div className="flex-shrink-0 w-7 h-7 lg:w-8 lg:h-8 rounded-full bg-primary flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.6)]">
                  <Check size={16} className="text-white" />
                </div>
                <span className="text-white text-base lg:text-lg font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Video Section */}
        {programOverview?.videoUrl && (
          <div className="max-w-5xl mx-auto mt-16 lg:mt-24">
            <div
              className="relative rounded-2xl overflow-hidden bg-black/50 aspect-video shadow-[0_0_30px_rgba(239,68,68,0.3)] cursor-pointer group"
              onClick={() => setShowVideoModal(true)}
            >
              <img
                src={getYouTubeThumbnail(programOverview.videoUrl)}
                alt={programOverview.title || "Program Overview"}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                <button
                  className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-gradient-to-r from-primary to-red-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-[0_0_30px_rgba(239,68,68,0.6)]"
                  aria-label="Play video"
                >
                  <Play className="w-10 h-10 lg:w-12 lg:h-12 text-white fill-white ml-1" />
                </button>
              </div>
            </div>

            {(programOverview.title || programOverview.subtitle) && (
              <div className="mt-4 text-center">
                {programOverview.title && (
                  <div className="text-white font-bold text-lg mb-1">
                    {programOverview.title}
                  </div>
                )}
                {programOverview.subtitle && (
                  <div className="text-gray-400 text-sm">
                    {programOverview.subtitle}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </Container>

      {/* Video Modal */}
      {showVideoModal && programOverview?.videoUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setShowVideoModal(false)}
        >
          <div
            className="relative w-full max-w-5xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute -top-12 right-0 text-white hover:text-primary transition-colors"
              aria-label="Close video"
            >
              <X className="w-8 h-8" />
            </button>
            <iframe
              width="100%"
              height="100%"
              src={getYouTubeEmbedUrl(programOverview.videoUrl)}
              title={programOverview.title || "Program Overview"}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full rounded-xl"
            />
          </div>
        </div>
      )}
    </Section>
  );
}
