"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HeroVisual = dynamic(() => import("@/components/sections/hero-visual"), {
  ssr: false,
});

export default function HeroVisualWrapper() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Only mount on desktop viewports to completely avoid framer-motion & animation overhead on mobile
    if (window.innerWidth >= 1024) {
      setIsDesktop(true);
    }
  }, []);

  if (!isDesktop) return null;

  return <HeroVisual />;
}
