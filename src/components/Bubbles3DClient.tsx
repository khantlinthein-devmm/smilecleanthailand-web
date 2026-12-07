"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type ComponentProps } from "react";
import type Bubbles3DType from "./Bubbles3D";

const Bubbles3D = dynamic(() => import("./Bubbles3D"), { ssr: false });

export default function Bubbles3DClient(props: ComponentProps<typeof Bubbles3DType>) {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    // Skip heavy WebGL / three.js on mobile and reduced-motion devices to keep main thread fast.
    if (window.innerWidth < 768) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    const enable = () => {
      if (!cancelled) setShouldRender(true);
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(enable, { timeout: 2500 });
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(id);
      };
    }

    const timer = window.setTimeout(enable, 1500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  if (!shouldRender) return null;
  return <Bubbles3D {...props} />;
}
