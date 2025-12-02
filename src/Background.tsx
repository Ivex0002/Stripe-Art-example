import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import img1 from "./assets/진주_mimoffllffll.jpg";
import img2 from "./assets/bedbbfa49ec84c7365af2c5431bbcc83.jpg";
import img3 from "./assets/d8bebbd360d5df52dcd8a4aec255452a.jpg";

import { CreateStripeArt } from "stripe-art";

const colors = {
  darkTeal: "#002020",
  white: "#FFFFFF",
  darkRed: "#1a0000",
  gold: "#FFD700",
  darkBlue: "#000033",
  cyan: "#00FFFF",
} as const;

const images = [
  {
    id: "img1",
    src: img1,
    backColor: colors.darkTeal,
    lineColor: colors.white,
    lineGap: 10,
    maxLineWidth: 8,
    contrastMidpoint: 0.5,
    contrastStrength: 1.2,
  },
  {
    id: "img2",
    src: img2,
    backColor: colors.darkRed,
    lineColor: colors.gold,
    lineGap: 12,
    maxLineWidth: 9,
    contrastMidpoint: 0.5,
    contrastStrength: 2.5,
  },
  {
    id: "img3",
    src: img3,
    backColor: colors.darkBlue,
    lineColor: colors.cyan,
    lineGap: 8,
    maxLineWidth: 7,
    contrastMidpoint: 0.5,
    contrastStrength: 1.8,
  },
];

type ImageConfig = (typeof images)[0];

function StripeLayer({ config }: { config: ImageConfig }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    CreateStripeArt({
      target: containerRef.current,
      image: config.src,
      backColor: config.backColor,
      lineColor: config.lineColor,
      lineGap: config.lineGap,
      maxLineWidth: config.maxLineWidth,
      contrastMidpoint: config.contrastMidpoint,
      contrastStrength: config.contrastStrength,
      dpr: 4,
    });
  }, [config]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        position: "absolute",
        inset: "0",
        width: "100%",
        height: "100%",
      }}
    />
  );
}

export function Background() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: "0",
        width: "1950px",
        height: "930px",
        backgroundColor: "#000000",
      }}
    >
      <AnimatePresence mode="sync">
        <StripeLayer
          key={images[currentIndex].id}
          config={images[currentIndex]}
        />
      </AnimatePresence>
    </div>
  );
}
