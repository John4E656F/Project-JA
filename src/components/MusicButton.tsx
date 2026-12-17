"use client";

import { useRef, useState } from "react";
import { wedding } from "@/lib/wedding";

// Renders only when musicSrc is set in src/lib/wedding.ts. Never autoplays.
export function MusicButton() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  if (!wedding.musicSrc) return null;

  const toggle = async () => {
    const a = audio.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      try {
        await a.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  return (
    <>
      <audio ref={audio} src={wedding.musicSrc} loop preload="none" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className="fixed right-4 bottom-4 z-[55] grid size-12 place-items-center rounded-full border border-gold bg-maroon text-gold-3 shadow-lg"
      >
        {playing ? "❚❚" : "♪"}
      </button>
    </>
  );
}
