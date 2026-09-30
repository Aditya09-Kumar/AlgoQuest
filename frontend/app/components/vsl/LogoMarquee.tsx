"use client";

import { useEffect, useState } from "react";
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
  { name: "Adobe", logo: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Adobe_Corporate_Logo.png" },
  { name: "LinkedIn", logo: "https://upload.wikimedia.org/wikipedia/commons/0/01/LinkedIn_Logo.svg" },
  { name: "PayPal", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" },
];

const defaultLogosRow2: Logo[] = [
  { name: "Meta", logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png" },
  { name: "Atlassian", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Atlassian-logo.svg/1280px-Atlassian-logo.svg.png" },
  { name: "Qualcomm", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fc/Qualcomm-Logo.svg" },
  { name: "IBM", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/960px-IBM_logo.svg.png" },
  { name: "Walmart", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Walmart_logo_%282008%29.svg" },
  { name: "Dream11", logo: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Dream11_Logo_2023.png" },
  { name: "Groww", logo: "https://groww.in/groww-logo-270.png" },
];

// Optical normalisation: every logo gets the same visual "weight" (area),
// so wide wordmarks and square icons look equally sized. Dimensions are
// clamped so nothing gets too tall or too wide.
const LOGO_AREA = 2400;
const LOGO_MAX_H = 32;
const LOGO_MAX_W = 120;

function fitLogo(naturalW: number, naturalH: number) {
  const ratio = naturalW / naturalH;
  let w = Math.sqrt(LOGO_AREA * ratio);
  let h = w / ratio;
  if (h > LOGO_MAX_H) {
    h = LOGO_MAX_H;
    w = h * ratio;
  }
  if (w > LOGO_MAX_W) {
    w = LOGO_MAX_W;
    h = w / ratio;
  }
  return { width: Math.round(w), height: Math.round(h) };
}

// Many logo files have transparent padding around the artwork, which makes
// them look smaller than their neighbours. Crop to the visible pixels.
const TRIM_RENDER_WIDTH = 480;

function trimTransparent(img: HTMLImageElement): { src: string; width: number; height: number } | null {
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  if (!nw || !nh) return null;
  const scale = TRIM_RENDER_WIDTH / nw;
  const cw = TRIM_RENDER_WIDTH;
  const ch = Math.max(1, Math.round(nh * scale));
  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0, cw, ch);
  const { data } = ctx.getImageData(0, 0, cw, ch);
  let minX = cw, minY = ch, maxX = -1, maxY = -1;
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      if (data[(y * cw + x) * 4 + 3] > 16) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) return null;
  const w = maxX - minX + 1;
  const h = maxY - minY + 1;
  const out = document.createElement("canvas");
  out.width = w;
  out.height = h;
  out.getContext("2d")!.drawImage(canvas, minX, minY, w, h, 0, 0, w, h);
  return { src: out.toDataURL("image/png"), width: w, height: h };
}

function LogoImage({ logo }: { logo: Logo }) {
  const [state, setState] = useState<{ src: string; width: number; height: number } | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!logo.logo) return;
    let cancelled = false;
    const url = logo.logo;

    const loadPlain = () => {
      const plain = new Image();
      plain.onload = () => {
        if (cancelled) return;
        // SVGs without intrinsic size can report 0; fall back to a wide ratio
        setState({ src: url, width: plain.naturalWidth || 3, height: plain.naturalHeight || 1 });
      };
      plain.onerror = () => !cancelled && setFailed(true);
      plain.src = url;
    };

    // CORS-enabled load lets us read pixels to crop padding; if the host
    // doesn't allow it, fall back to the uncropped image.
    const cors = new Image();
    cors.crossOrigin = "anonymous";
    cors.onload = () => {
      if (cancelled) return;
      try {
        const trimmed = trimTransparent(cors);
        if (trimmed) setState(trimmed);
        else loadPlain();
      } catch {
        loadPlain();
      }
    };
    cors.onerror = loadPlain;
    cors.src = url;

    return () => {
      cancelled = true;
    };
  }, [logo.logo]);

  if (!logo.logo || failed) {
    return (
      <span className="text-gray-400 text-sm font-bold whitespace-nowrap">
        {logo.name}
      </span>
    );
  }

  const size = state ? fitLogo(state.width, state.height) : null;

  return (
    <img
      src={state?.src}
      alt={logo.name}
      draggable={false}
      className="object-contain transition-opacity duration-300 opacity-80 group-hover:opacity-100"
      style={{
        filter: "invert(1) grayscale(1) brightness(1.5)",
        width: size?.width ?? LOGO_MAX_W * 0.6,
        height: size?.height ?? LOGO_MAX_H * 0.6,
        visibility: size ? "visible" : "hidden",
      }}
    />
  );
}

function LogoItem({ logo }: { logo: Logo }) {
  return (
    <div className="flex-shrink-0 w-36 lg:w-44 h-16 flex items-center justify-center group">
      <LogoImage logo={logo} />
    </div>
  );
}

export function LogoMarquee({
  logos,
  logosRow2 = defaultLogosRow2,
  title = "Our alumni work at",
  speed = 25,
  className,
  twoRows = true,
}: LogoMarqueeProps) {
  const { colorMode } = useTheme();
  const isLight = colorMode === 'light';

  // Single-row mode shows every default company; two-row mode splits them
  logos = logos ?? (twoRows ? defaultLogosRow1 : [...defaultLogosRow1, ...defaultLogosRow2]);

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
            className="flex items-center w-max"
            animate={{ x: ["0%", "-25%"] }}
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
              className="flex items-center w-max"
              animate={{ x: ["-25%", "0%"] }}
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
            <LogoItem key={`${logo.name}-${index}`} logo={logo} />
          ))}
        </div>
      </div>
    </div>
  );
}
