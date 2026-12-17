"use client";

import { useRef, useState } from "react";
import { wedding } from "@/lib/wedding";
import { heading, kicker, section, wrap } from "./ui";

function Rings() {
  return (
    <svg className="mx-auto size-[58px] text-gold" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="24" cy="38" r="14" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="40" cy="38" r="14" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M40 24l-4-8h8z" fill="currentColor" />
    </svg>
  );
}

export function Festivities() {
  const events = wedding.events;
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const onScroll = () => {
    const list = listRef.current;
    if (!list) return;
    const mid = list.scrollLeft + list.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    Array.from(list.children).forEach((el, i) => {
      const card = el as HTMLElement;
      const d = Math.abs(card.offsetLeft + card.offsetWidth / 2 - mid);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setActive(best);
  };

  return (
    <section className={`${section} bg-blush`}>
      <div className={wrap}>
        <p className={`reveal ${kicker}`}>Wedding festivities</p>
        <h2 className={`reveal ${heading}`}>The celebration</h2>
      </div>
      <div
        ref={listRef}
        onScroll={onScroll}
        className="reveal flex snap-x snap-mandatory justify-[safe_center] gap-4 overflow-x-auto px-1 pt-7 pb-[18px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {events.map((e) => (
          <article
            key={e.name + e.date}
            className="relative flex-[0_0_min(80vw,320px)] snap-center rounded-2xl border border-gold bg-[#fffaf6] px-5 py-[34px] shadow-[0_10px_28px_#6e1f331a]"
          >
            <span className="pointer-events-none absolute inset-[7px] rounded-[11px] border border-gold/35" />
            <Rings />
            <h3 className="mt-3 mb-3.5 text-[28px] leading-[1.1] font-medium text-maroon">{e.name}</h3>
            <p>{e.date}</p>
            <p className="font-semibold text-maroon">{e.time}</p>
            <p>{e.venue}</p>
          </article>
        ))}
      </div>
      {events.length > 1 && (
        <div className="flex justify-center gap-2" aria-hidden="true">
          {events.map((_, i) => (
            <i
              key={i}
              className={`size-2 rounded-full transition ${i === active ? "scale-125 bg-maroon" : "bg-gold/35"}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
