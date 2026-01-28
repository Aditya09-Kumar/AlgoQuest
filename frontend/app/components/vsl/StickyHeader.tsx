"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LogIn } from "lucide-react";
import { Button, Container } from "~/components/ui";
import { CountdownTimer } from "./CountdownTimer";
import { useAuth } from "~/lib/auth";
import { AuthModal, UserMenu } from "~/components/auth";
import { cn } from "~/lib/utils";

interface StickyHeaderProps {
  logo?: React.ReactNode;
  showAfterScroll?: number;
  countdownDate?: Date;
  urgencyText?: string;
}

export function StickyHeader({
  logo,
  showAfterScroll = 600,
  countdownDate,
  urgencyText = "Limited Seats",
}: StickyHeaderProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show header after scrolling past threshold
      if (currentScrollY > showAfterScroll) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [showAfterScroll, lastScrollY]);

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.header
            key="sticky-header"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-50 bg-surface-1/80 backdrop-blur-lg border-b border-border"
          >
          <Container>
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <div className="flex items-center gap-4">
                {logo || (
                  <img src="/AlgoU_yc_white.png" alt="AlgoUniversity" className="h-8" />
                )}
              </div>

              {/* Center - Countdown or urgency */}
              <div className="hidden md:flex items-center gap-4">
                {urgencyText && (
                  <div className="flex items-center gap-2 text-sm">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    <span className="text-primary font-medium">{urgencyText}</span>
                  </div>
                )}
                {countdownDate && (
                  <CountdownTimer
                    targetDate={countdownDate}
                    variant="inline"
                    className="text-sm"
                  />
                )}
              </div>

              {/* Auth */}
              <div className="flex items-center gap-3">
                {!isLoading && (
                  isAuthenticated ? (
                    <UserMenu />
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsAuthModalOpen(true)}
                      className="gap-1.5"
                    >
                      <LogIn className="w-4 h-4" />
                      <span className="hidden sm:inline">Sign In</span>
                    </Button>
                  )
                )}
              </div>
            </div>
          </Container>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </>
  );
}
