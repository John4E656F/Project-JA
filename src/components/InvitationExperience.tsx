"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { wedding } from "../lib/wedding";
import { AnimatedBackground } from "./AnimatedBackground";
import { EnvelopeIntro } from "./EnvelopeIntro";
import { FallingFlorals } from "./FallingFlorals";
import { FloralOverlay } from "./FloralOverlay";
import { MusicController } from "./MusicController";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(
      ".reveal, .reveal-stagger",
    );
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export function InvitationExperience({ children }: { children: ReactNode }) {
  const [opened, setOpened] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [musicFailed, setMusicFailed] = useState(false);
  const startMusic = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    a.play().then(
      () => setPlaying(true),
      () => setPlaying(false),
    );
  }, []);
  const toggleMusic = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) startMusic();
    else {
      a.pause();
      setPlaying(false);
    }
  }, [startMusic]);
  const finishOpening = useCallback(() => {
    window.scrollTo(0, 0);
    setOpened(true);
  }, []);
  useReveal();
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);
  return (
    <>
      <AnimatedBackground />
      {wedding.musicSrc && !musicFailed && (
        <audio
          ref={audio}
          src={wedding.musicSrc}
          loop
          preload="metadata"
          onError={() => setMusicFailed(true)}
          onPause={() => setPlaying(false)}
          onPlay={() => setPlaying(true)}
        />
      )}
      {!opened && (
        <EnvelopeIntro onFinish={finishOpening} onOpenStart={startMusic} />
      )}
      <main
        className="relative overflow-x-clip"
        aria-hidden={!opened}
        inert={!opened}
      >
        {children}
        <FloralOverlay />
      </main>
      {opened && <FallingFlorals />}
      {opened && wedding.musicSrc && !musicFailed && (
        <MusicController playing={playing} onToggle={toggleMusic} />
      )}
    </>
  );
}
