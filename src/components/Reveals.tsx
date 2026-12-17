"use client";

import { useEffect } from "react";

export const OPEN_EVENT = "invite:open";

// Fades sections in as they scroll into view, starting once the book is opened.
export function Reveals() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 },
    );
    const start = () => document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    window.addEventListener(OPEN_EVENT, start);
    return () => {
      window.removeEventListener(OPEN_EVENT, start);
      io.disconnect();
    };
  }, []);

  return null;
}
