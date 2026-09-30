"use client";

import { useEffect, useRef, useState } from "react";

export default function Reveal({
  children,
  className = "",
  delay = 0,
  style,
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  style?: React.CSSProperties;
} & React.HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Compose the caller's own transform (e.g. a hover tilt) with the reveal's
  // translateY so both can apply at once without fighting over one property.
  const revealTransform = visible ? "translateY(0)" : "translateY(18px)";
  const combinedTransform = style?.transform ? `${revealTransform} ${style.transform}` : revealTransform;

  return (
    <div
      ref={ref}
      className={className}
      {...rest}
      style={
        reducedMotion
          ? style
          : {
              ...style,
              opacity: visible ? 1 : 0,
              transform: combinedTransform,
              transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
            }
      }
    >
      {children}
    </div>
  );
}
