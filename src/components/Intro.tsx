import { wedding } from "@/lib/wedding";
import { Ornament } from "./Ornament";
import { section } from "./ui";

export function Intro() {
  const name = "text-[clamp(38px,10.5vw,54px)] leading-[1.05] font-medium text-maroon";
  return (
    <section className={`${section} grid min-h-svh place-items-center bg-[radial-gradient(ellipse_at_top,#fdf1ef,var(--color-blush)_70%)]`}>
      <div className="reveal w-full max-w-[520px] border border-gold p-2">
        <div className="border border-gold/40 px-[18px] py-[52px]">
          <p className="mb-[22px] text-[20px] italic text-soft">Together with their families</p>
          <h1 className={name}>{wedding.groom}</h1>
          <div className="my-1.5 font-script text-[58px] leading-none text-gold">&amp;</div>
          <h1 className={name}>{wedding.bride}</h1>
          <Ornament />
          <p className="mx-auto mt-[22px] max-w-[340px] text-[20px]">
            request the honour of your presence as they begin their forever
          </p>
          <p className="mt-[34px] text-sm tracking-[0.1em] text-soft">SCROLL ↓</p>
        </div>
      </div>
    </section>
  );
}
