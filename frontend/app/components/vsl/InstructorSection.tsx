"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Twitter, Linkedin, Youtube, Award, Users, Building2 } from "lucide-react";
import { cn } from "~/lib/utils";
import { Badge } from "~/components/ui";

interface Instructor {
  name: string;
  role: string;
  bio: string;
  image: string;
  credentials: string[];
  social?: {
    twitter?: string;
    linkedin?: string;
    youtube?: string;
  };
}

interface InstructorSectionProps {
  instructors: Instructor[];
  title?: string;
  subtitle?: string;
}

export function InstructorSection({
  instructors,
  title = "Learn From The Best",
  subtitle = "Our instructors are industry veterans with decades of combined experience",
}: InstructorSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-20 bg-surface-1">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <Badge variant="primary" size="md" className="mb-4">
            Your Mentors
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            {title}
          </h2>
          <p className="text-muted max-w-2xl mx-auto">{subtitle}</p>
        </motion.div>

        {/* Instructors Grid */}
        <div className={cn(
          "grid gap-8",
          instructors.length === 1 ? "max-w-2xl mx-auto" : "md:grid-cols-2 lg:grid-cols-3"
        )}>
          {instructors.map((instructor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <InstructorCard instructor={instructor} featured={instructors.length === 1} />
            </motion.div>
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 flex flex-wrap justify-center gap-6 md:gap-12"
        >
          {[
            { icon: <Award className="w-5 h-5" />, text: "Industry Expert" },
            { icon: <Users className="w-5 h-5" />, text: "5000+ Students Trained" },
            { icon: <Building2 className="w-5 h-5" />, text: "Ex-FAANG" },
          ].map((badge, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-muted"
            >
              <div className="text-primary">{badge.icon}</div>
              <span>{badge.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function InstructorCard({
  instructor,
  featured = false,
}: {
  instructor: Instructor;
  featured?: boolean;
}) {
  return (
    <div
      className={cn(
        "bg-card border border-border rounded-2xl overflow-hidden group hover:border-primary/50 transition-colors",
        featured && "md:flex items-start"
      )}
    >
      {/* Image */}
      <div className={cn(
        "relative overflow-hidden",
        featured ? "md:w-1/3 md:min-h-full" : "h-64"
      )}>
        <img
          src={instructor.image}
          alt={instructor.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
      </div>

      {/* Content */}
      <div className={cn("p-6", featured && "md:flex-1")}>
        <h3 className="text-xl font-bold text-foreground mb-1">{instructor.name}</h3>
        <p className="text-primary font-medium mb-4">{instructor.role}</p>

        <p className="text-muted text-sm mb-4 leading-relaxed">{instructor.bio}</p>

        {/* Credentials */}
        <div className="flex flex-wrap gap-2 mb-4">
          {instructor.credentials.map((credential, index) => (
            <Badge key={index} variant="default" size="sm">
              {credential}
            </Badge>
          ))}
        </div>

        {/* Social Links */}
        {instructor.social && (
          <div className="flex gap-3 pt-4 border-t border-border">
            {instructor.social.twitter && (
              <a
                href={instructor.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-surface-2 rounded-full flex items-center justify-center text-muted hover:text-foreground hover:bg-surface-3 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            )}
            {instructor.social.linkedin && (
              <a
                href={instructor.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-surface-2 rounded-full flex items-center justify-center text-muted hover:text-foreground hover:bg-surface-3 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            {instructor.social.youtube && (
              <a
                href={instructor.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-surface-2 rounded-full flex items-center justify-center text-muted hover:text-foreground hover:bg-surface-3 transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
