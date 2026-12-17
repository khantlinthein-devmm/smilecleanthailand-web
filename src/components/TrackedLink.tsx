"use client";

import type { ReactNode } from "react";
import { trackEvent } from "@/lib/pixel";

export default function TrackedLink({
  href,
  action,
  category,
  label,
  className,
  ariaLabel,
  children,
}: {
  href: string;
  action: string;
  category: string;
  label?: string;
  className?: string;
  ariaLabel?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() => trackEvent(action, category, label)}
      className={className}
    >
      {children}
    </a>
  );
}
