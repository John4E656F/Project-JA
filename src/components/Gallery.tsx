import { wedding } from "@/lib/wedding";
import { heading, kicker, section, wrap } from "./ui";

// Renders only when photos are listed in src/lib/wedding.ts.
export function Gallery() {
  if (wedding.photos.length === 0) return null;
  return (
    <section className={`${section} bg-blush-3`}>
      <div className={wrap}>
        <p className={`reveal ${kicker}`}>Our moments</p>
        <h2 className={`reveal ${heading}`}>Us</h2>
      </div>
      <div className="reveal flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pt-7 [scrollbar-width:none]">
        {wedding.photos.map((p) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={p.src}
            src={p.src}
            alt={p.alt}
            loading="lazy"
            className="aspect-[4/5] w-[min(78vw,320px)] flex-none snap-center rounded-2xl border border-gold object-cover"
          />
        ))}
      </div>
    </section>
  );
}
