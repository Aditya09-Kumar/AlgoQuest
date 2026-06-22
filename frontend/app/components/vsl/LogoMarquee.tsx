"use client";

import { motion } from "motion/react";
import { cn } from "~/lib/utils";
import { useTheme } from "~/lib/theme";

interface Logo {
  name: string;
  logo?: string;
}

interface LogoMarqueeProps {
  logos?: Logo[];
  logosRow2?: Logo[];
  title?: string;
  speed?: number;
  className?: string;
  twoRows?: boolean;
}

// Default logos matching the companies in vsl.ts
const defaultLogosRow1: Logo[] = [
  { name: "Netflix", logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" },
  { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
  { name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
  { name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" },
  { name: "Uber", logo: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" },
  { name: "Adobe", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Adobe_Corporate_logo.svg/2560px-Adobe_Corporate_logo.svg.png" },
  { name: "LinkedIn", logo: "https://www.logo.wine/a/logo/LinkedIn/LinkedIn-Logo.wine.svg" },
  { name: "PayPal", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" },
];

const defaultLogosRow2: Logo[] = [
  { name: "Meta", logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png" },
  { name: "Atlassian", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Atlassian-logo.svg/1280px-Atlassian-logo.svg.png" },
  { name: "Qualcomm", logo: "https://www.logo.wine/a/logo/Qualcomm/Qualcomm-Logo.wine.svg" },
  { name: "IBM", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/960px-IBM_logo.svg.png" },
  { name: "Walmart", logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Walmart_logo.svg" },
  { name: "Dream11", logo: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Dream11_Logo_2023.png" },
  { name: "Groww", logo: "https://groww.in/groww-logo-270.png" },
];

function LogoItem({ logo }: { logo: Logo }) {
  return (
    <div className="flex-shrink-0 mx-6 lg:mx-10 w-24 lg:w-32 h-12 flex items-center justify-center group">
      {logo.logo ? (
        <img
          src={logo.logo}
          alt={logo.name}
          className="max-h-10 lg:max-h-12 max-w-full object-contain transition-all duration-300 opacity-80 group-hover:opacity-100"
          style={{ filter: "invert(1) grayscale(1) brightness(1.5)" }}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = "none";
            const parent = target.parentElement;
            if (parent) {
              parent.innerHTML = `<span class="text-gray-400 text-sm font-bold whitespace-nowrap">${logo.name}</span>`;
            }
          }}
        />
      ) : (
        <span className="text-gray-400 text-sm font-bold whitespace-nowrap">
          {logo.name}
        </span>
      )}
    </div>
  );
}

export function LogoMarquee({
  logos = defaultLogosRow1,
  logosRow2 = defaultLogosRow2,
  title = "Our alumni work at",
  speed = 25,
  className,
  twoRows = true,
}: LogoMarqueeProps) {
  const { colorMode } = useTheme();
  const isLight = colorMode === 'light';

  // Quadruple logos for seamless infinite scroll
  const duplicatedRow1 = [...logos, ...logos, ...logos, ...logos];
  const duplicatedRow2 = [...logosRow2, ...logosRow2, ...logosRow2, ...logosRow2];

  return (
    <div className={cn("py-8 bg-black/40 overflow-hidden", className)}>
      {title && (
        <p className={`text-center text-sm font-medium mb-6 ${isLight ? 'text-gray-200' : 'text-gray-400'}`}>
          {title}
        </p>
      )}

      <div className="space-y-6">
        {/* Row 1 - scrolls left */}
        <div className="relative overflow-hidden">
          <motion.div
            className="flex items-center"
            animate={{ x: [0, -100 * logos.length] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: speed,
                ease: "linear",
              },
            }}
          >
            {duplicatedRow1.map((logo, index) => (
              <LogoItem key={`row1-${logo.name}-${index}`} logo={logo} />
            ))}
          </motion.div>
        </div>

        {/* Row 2 - scrolls right (reverse) */}
        {twoRows && (
          <div className="relative overflow-hidden">
            <motion.div
              className="flex items-center"
              animate={{ x: [-100 * logosRow2.length, 0] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: speed,
                  ease: "linear",
                },
              }}
            >
              {duplicatedRow2.map((logo, index) => (
                <LogoItem key={`row2-${logo.name}-${index}`} logo={logo} />
              ))}
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}

// Static grid version for server rendering
export function LogoGrid({
  logos = [...defaultLogosRow1, ...defaultLogosRow2],
  title = "Our alumni work at",
  className,
}: Omit<LogoMarqueeProps, "speed" | "twoRows" | "logosRow2">) {
  return (
    <div className={cn("py-8 bg-black/40", className)}>
      {title && (
        <p className="text-center text-gray-400 text-sm font-medium mb-6">
          {title}
        </p>
      )}

      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:gap-x-12">
          {logos.map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className="w-24 lg:w-32 h-12 flex items-center justify-center group"
            >
              {logo.logo ? (
                <img
                  src={logo.logo}
                  alt={logo.name}
                  className="max-h-10 lg:max-h-12 max-w-full object-contain transition-all duration-300 opacity-80 group-hover:opacity-100"
                  style={{ filter: "invert(1) grayscale(1) brightness(1.5)" }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                    const parent = target.parentElement;
                    if (parent) {
                      parent.innerHTML = `<span class="text-gray-400 text-sm font-bold whitespace-nowrap">${logo.name}</span>`;
                    }
                  }}
                />
              ) : (
                <span className="text-gray-400 text-sm font-bold whitespace-nowrap">
                  {logo.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
