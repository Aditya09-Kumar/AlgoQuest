"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Palette, X, Check } from "lucide-react";
import { useTheme, themePresets, type ThemePreset } from "~/lib/theme";
import { cn } from "~/lib/utils";

const themeOptions: { id: ThemePreset; name: string; color: string }[] = [
  { id: "rose", name: "Rose", color: "#f43f5e" },
  { id: "red-500", name: "Red 500", color: "#ef4444" },
  { id: "red-600", name: "Red 600", color: "#dc2626" },
  { id: "crimson", name: "Crimson", color: "#dc143c" },
];

export function DevToolbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  // Only show in development mode
  if (typeof window !== "undefined" && !import.meta.env.DEV) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-16 right-0 bg-surface-2 border border-border rounded-xl shadow-2xl p-4 min-w-[200px]"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-foreground">Theme</span>
              <button
                onClick={() => setIsOpen(false)}
                className="text-muted hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              {themeOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setTheme(option.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all",
                    theme === option.id
                      ? "bg-surface-3 text-foreground"
                      : "hover:bg-surface-3 text-muted hover:text-foreground"
                  )}
                >
                  <span
                    className="w-5 h-5 rounded-full border-2 border-white/20"
                    style={{ backgroundColor: option.color }}
                  />
                  <span className="flex-1 text-left text-sm">{option.name}</span>
                  {theme === option.id && (
                    <Check className="w-4 h-4 text-primary" />
                  )}
                </button>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-border">
              <p className="text-xs text-muted-foreground">Dev toolbar - only visible in development</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all",
          "bg-primary text-primary-foreground hover:bg-primary-hover",
          isOpen && "rotate-180"
        )}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Palette className="w-5 h-5" />
      </motion.button>
    </div>
  );
}
