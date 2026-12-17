"use client";

import { useEffect, useState } from "react";

type Petal = { left: number; size: number; duration: number; delay: number; drift: number };

export function Petals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const count = window.innerWidth < 500 ? 12 : 18;
    setPetals(
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        size: 10 + Math.random() * 12,
        duration: 9 + Math.random() * 9,
        delay: -Math.random() * 18,
        drift: Math.random() * 120 - 60,
      })),
    );
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={
            {
              left: `${p.left}%`,
              "--s": `${p.size}px`,
              "--d": `${p.duration}s`,
              "--w": `${p.delay}s`,
              "--x": `${p.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
