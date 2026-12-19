import { wedding } from "../../lib/wedding";
import { Floral, eyebrow, sectionPadding } from "./SectionUI";

export function Closing() {
  return (
    <footer
      className={`relative grid min-h-[630px] place-items-center bg-burgundy text-center text-[#fff8f2] sm:min-h-[600px] ${sectionPadding}`}
    >
      <Floral
        className="pointer-events-none absolute top-20 left-[10px] max-w-none -translate-y-1/2  z-30 block select-none w-[130px] h-[130px] rotate-0 "
        src="/florals/rose-corner-burgundy.webp"
      />
      <Floral
        className="pointer-events-none absolute bottom-2 right-[10px] max-w-none  scale-x-[-1]  z-30 block select-none w-[130px] h-[130px] rotate-90 "
        src="/florals/rose-corner-burgundy.webp"
      />
      <div className="reveal relative z-10">
        <span className={`${eyebrow} !text-[#e2b7aa]`}>
          A beautiful beginning
        </span>
        <h2 className="font-display mx-auto my-7 max-w-[650px] text-[clamp(2.6rem,7vw,4.3rem)] leading-[1.05] font-normal">
          One love. One lifetime.
          <br />
          One beautiful beginning.
        </h2>
        <span
          className="flourish m-5 block text-xl text-[#e4bdab]"
          aria-hidden="true"
        >
          ✦
        </span>
        <p className="font-display mb-8 text-[1.55rem] italic">
          “We can't wait to celebrate with you!”
        </p>
        <span className="font-script block text-[2.4rem] text-[#ead0c2]">
          With Love,
        </span>
        <strong className="font-script mx-auto mt-2 block text-[clamp(2.7rem,8vw,4.5rem)] font-normal">
          John Mark
        </strong>
        <strong className="font-script mx-auto  block text-[clamp(2.7rem,8vw,4.5rem)] font-normal">
          &
        </strong>
        <strong className="font-script mx-auto mt-1 mb-7 block text-[clamp(2.7rem,8vw,4.5rem)] font-normal">
          Ailyn Grace
        </strong>
        <span className="text-[0.65rem] tracking-[0.35em] text-[#dfbcb3]">
          DECEMBER 30, 2026
        </span>
      </div>
    </footer>
  );
}
