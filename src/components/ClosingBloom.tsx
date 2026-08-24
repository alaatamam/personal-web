"use client";

import { useEffect, useRef, useState } from "react";
import Hibiscus from "@/components/Hibiscus";

export default function ClosingBloom() {
  const ref = useRef<HTMLDivElement>(null);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setClosing(true);
          obs.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="mx-auto h-16 w-16 opacity-80">
      <Hibiscus bloom={!closing} className="h-16 w-16" />
    </div>
  );
}
