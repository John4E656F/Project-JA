"use client";

type Props = { playing: boolean; onToggle: () => void };

// Play/pause button. The audio element lives in InvitationExperience so the
// music can start inside the envelope tap.
export function MusicController({ playing, onToggle }: Props) {
  return (
    <button
      className={`fixed right-[15px] bottom-[15px] z-30 rounded-full border border-[#c39c9a] bg-burgundy px-4 py-3 text-xs text-white shadow-[0_5px_15px_#2f152555] transition-transform duration-300 ease-out hover:scale-105 active:scale-95 ${playing ? "animate-[music-pulse_2.4s_ease-in-out_infinite]" : ""}`}
      onClick={onToggle}
      aria-label={playing ? "Pause background music" : "Play background music"}
      aria-pressed={playing}
    >
      {playing ? "♫ Pause" : "♫ Play music"}
    </button>
  );
}
