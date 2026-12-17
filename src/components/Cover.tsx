"use client";

import { useState } from "react";
import { wedding } from "@/lib/wedding";
import { OPEN_EVENT } from "./Reveals";

export function Cover() {
  const [open, setOpen] = useState(false);

  const openBook = () => {
    if (open) return;
    setOpen(true);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      document.body.classList.remove("locked");
      window.dispatchEvent(new Event(OPEN_EVENT));
    }, reduce ? 0 : 1700);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Open the invitation"
      onClick={openBook}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openBook();
        }
      }}
      className={`fixed inset-0 z-50 grid cursor-pointer place-items-center content-center gap-[26px] bg-[radial-gradient(ellipse_at_center,#fbeeed,var(--color-blush)_60%,var(--color-blush-2))] p-5 transition-[opacity,visibility] ${
        open ? "book-open invisible opacity-0 delay-[1500ms,2500ms] duration-1000" : ""
      }`}
    >
      <div className="relative aspect-[3/4.1] w-[min(74vw,300px)] [perspective:1600px]">
        <div className="book-pages absolute inset-[6px_-6px_-6px_6px] rounded-[4px_12px_12px_4px] shadow-[0_20px_40px_#52152740]" />
        <div className="book-lid absolute inset-0 grid place-items-center rounded-[4px_12px_12px_4px] bg-[radial-gradient(ellipse_at_50%_35%,#86283f,var(--color-maroon)_55%,var(--color-maroon-2))] text-center text-gold-2 shadow-[inset_10px_0_18px_#0004,0_14px_30px_#52152750]">
          <span className="absolute inset-3 rounded-[3px_8px_8px_3px] border-2 border-gold" />
          <span className="absolute inset-[18px] rounded-[2px_6px_6px_2px] border border-gold/50" />
          <div className="relative p-5 [backface-visibility:hidden]">
            <svg className="mx-auto mb-3.5 block size-[110px]" viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="56" fill="none" stroke="#c49a52" strokeWidth="2" />
              <circle cx="60" cy="60" r="50" fill="none" stroke="#c49a52" strokeWidth=".8" strokeDasharray="2 4" />
              <g fill="#c49a52">
                <path d="M60 4l4 6-4 6-4-6zM60 104l4 6-4 6-4-6zM4 60l6-4 6 4-6 4zM104 60l6-4 6 4-6 4z" />
              </g>
              <text x="60" y="74" textAnchor="middle" fontFamily="Great Vibes" fontSize="44" fill="#f6dfb2">
                {wedding.monogram}
              </text>
            </svg>
            <div className="font-script text-[clamp(30px,8.5vw,38px)] leading-[1.1] text-gold-3">
              John Mark
              <br />& Ailyn Grace
            </div>
            <div className="mt-2.5 text-[15px] tracking-[0.08em] text-gold-2">
              {wedding.day} · {wedding.month.toUpperCase()} · {wedding.year}
            </div>
          </div>
        </div>
      </div>
      <p className="animate-pulse-soft text-[19px] italic text-maroon">Tap the book to open</p>
    </div>
  );
}
