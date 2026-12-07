"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type ComponentProps } from "react";
import type Bubbles3DType from "./Bubbles3D";

const Bubbles3D = dynamic(() => import("./Bubbles3D"), { ssr: false });

export default function Bubbles3DClient(props: ComponentProps<typeof Bubbles3DType>) {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    // Skip heavy WebGL / three.js on mobile and reduced-motion devices.
    if (window.innerWidth < 768) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Defer loading three.js on desktop until first user interaction so initial TTI/TBT stays fast.
    const enable = () => setShouldRender(true);
    window.addEventListener("pointermove", enable, { once: true, passive: true });
    window.addEventListener("scroll", enable, { once: true, passive: true });
    window.addEventListener("keydown", enable, { once: true, passive: true });

    return () => {
      window.removeEventListener("pointermove", enable);
      window.removeEventListener("scroll", enable);
      window.removeEventListener("keydown", enable);
    };
  }, []);

  if (!shouldRender) return null;
  return <Bubbles3D {...props} />;
}
