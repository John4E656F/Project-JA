"use client";

import { useRef, useState } from "react";
import { wedding } from "@/lib/wedding";
import { heading, kicker, section, wrap } from "./ui";

export function SaveTheDate() {
  const paperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startY: 0, moved: 0 });
  const [height, setHeight] = useState<number | "auto">(0);
  const [animate, setAnimate] = useState(false);
  const [opened, setOpened] = useState(false);

  const full = () => innerRef.current?.scrollHeight ?? 0;

  const unroll = () => {
    if (opened) return;
    setOpened(true);
    setAnimate(true);
    setHeight(full());
    window.setTimeout(() => setHeight("auto"), 1700);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (opened) return;
    drag.current = { active: true, startY: e.clientY, moved: 0 };
    setAnimate(false);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d.active) return;
    d.moved = Math.max(0, e.clientY - d.startY);
    const target = d.moved * 1.4;
    if (target > full() * 0.45) {
      d.active = false;
      unroll();
    } else {
      setHeight(Math.min(full(), target));
    }
  };

  const release = () => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    if (d.moved < 8) return unroll();
    setAnimate(true);
    setHeight(0);
  };

  return (
    <section className={`${section} bg-[linear-gradient(var(--color-blush),var(--color-blush-3))]`}>
      <div className={wrap}>
        <p className={`reveal ${kicker}`}>Save the date</p>
        <h2 className={`reveal ${heading}`}>
          The day we say <span className="font-script text-gold">I do</span>
        </h2>

        <div className="reveal mx-auto mt-[30px] flex w-[min(86vw,340px)] flex-col items-center">
          <div className="rod" />
          <div
            ref={paperRef}
            className={`scroll-paper -my-1 w-full overflow-hidden ${animate ? "transition-[height] duration-[1600ms] ease-[cubic-bezier(.4,0,.2,1)]" : ""}`}
            style={{ height: height === "auto" ? "auto" : `${height}px` }}
          >
            <div ref={innerRef} className="px-[22px] pt-[34px] pb-[38px] text-maroon">
              <div className="font-script text-[clamp(30px,8.5vw,40px)]">{wedding.ceremonyLabel}</div>
              <div className="mt-3.5 text-[17px] tracking-[0.12em] text-soft">{wedding.weekday.toUpperCase()}</div>
              <div className="my-1.5 flex items-baseline justify-center gap-3">
                <span className="text-[22px]">{wedding.month}</span>
                <b className="text-[64px] leading-none font-medium">{wedding.day}</b>
              </div>
              <div className="text-[22px] tracking-[0.3em]">{wedding.year}</div>
              <div className="mt-3 text-[22px] font-semibold">{wedding.time}</div>
              <div className="mt-1.5 text-[18px] text-ink">
                {wedding.venue}
                <br />
                {wedding.addressShort}
              </div>
            </div>
          </div>
          <div className="relative z-[2] flex w-full flex-col items-center">
            <div className="rod" />
            <button
              type="button"
              aria-label="Pull the tassel to unroll the date"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={release}
              onPointerCancel={release}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  unroll();
                }
              }}
              className={`flex origin-top cursor-grab touch-none flex-col items-center border-0 bg-transparent px-5 pb-2.5 active:cursor-grabbing ${
                opened ? "pointer-events-none opacity-0 transition-opacity duration-500" : "animate-sway"
              }`}
            >
              <svg width="40" height="96" viewBox="0 0 40 96" aria-hidden="true">
                <path d="M20 0v34" stroke="#8c6427" strokeWidth="2.5" />
                <circle cx="20" cy="38" r="7" fill="#c49a52" stroke="#8c6427" />
                <path d="M14 44h12l6 46H8z" fill="#6e1f33" />
                <path d="M12 52v36M16 52v38M20 52v38M24 52v38M28 52v36" stroke="#e6c88a" strokeWidth=".8" opacity=".7" />
                <rect x="12" y="44" width="16" height="6" rx="2" fill="#c49a52" />
              </svg>
            </button>
          </div>
        </div>
        <p
          className={`mt-2.5 text-[19px] italic text-maroon transition-opacity duration-500 ${
            opened ? "opacity-0" : "animate-pulse-soft"
          }`}
        >
          Pull the tassel to unroll the date
        </p>
      </div>
    </section>
  );
}
