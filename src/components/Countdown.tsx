"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/lib/wedding";
import { section, wrap } from "./ui";

const target = Date.parse(wedding.startISO);

function remaining() {
  let t = Math.max(0, target - Date.now()) / 1000;
  const days = Math.floor(t / 86400);
  t -= days * 86400;
  const hours = Math.floor(t / 3600);
  t -= hours * 3600;
  const minutes = Math.floor(t / 60);
  const seconds = Math.floor(t - minutes * 60);
  return { days, hours, minutes, seconds };
}

export function Countdown() {
  const [time, setTime] = useState<ReturnType<typeof remaining> | null>(null);

  useEffect(() => {
    setTime(remaining());
    const id = window.setInterval(() => setTime(remaining()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");
  const cells = [
    { label: "days", value: time ? String(time.days) : "–" },
    { label: "hours", value: time ? pad(time.hours) : "–" },
    { label: "minutes", value: time ? pad(time.minutes) : "–" },
    { label: "seconds", value: time ? pad(time.seconds) : "–" },
  ];

  return (
    <section className={`${section} bg-maroon text-[#fff3e8]`}>
      <div className={`reveal ${wrap}`}>
        <p className="mb-2 text-[19px] italic text-gold-2">Counting down to forever</p>
        <h2 className="text-[clamp(34px,9vw,46px)] leading-[1.05] font-medium text-gold-3">{wedding.dateShort}</h2>
        <div className="mx-auto mt-[30px] grid max-w-[440px] grid-cols-4 gap-2.5">
          {cells.map((c) => (
            <div key={c.label} className="rounded-[10px] border border-gold bg-white/5 px-1 pt-4 pb-3">
              <b className="block text-[clamp(32px,9vw,46px)] leading-none font-medium text-gold-3 tabular-nums">
                {c.value}
              </b>
              <span className="text-sm text-gold-2">{c.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
