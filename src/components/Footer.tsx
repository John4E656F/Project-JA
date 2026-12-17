import { wedding } from "@/lib/wedding";

export function Footer() {
  return (
    <footer className="bg-maroon-2 px-[22px] pt-[76px] pb-[60px] text-center text-[#fff3e8]">
      <div className="reveal">
        <p className="mx-auto max-w-[420px] text-[clamp(28px,7.5vw,38px)] leading-[1.15]">
          {wedding.closing.line[0]}
          <br />
          {wedding.closing.line[1]}
        </p>
        <p className="my-[22px] text-[20px] italic text-gold-2">“{wedding.closing.quote}”</p>
        <p className="font-script text-[30px] text-gold-2">With love,</p>
        <p className="font-script text-[clamp(40px,11vw,56px)] leading-[1.1] text-gold-3">{wedding.shortNames}</p>
        <svg className="animate-beat mx-auto mt-5 mb-2 block size-[34px] text-[#e79aa5]" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2.3 4.5 6 4.5c2.2 0 3.6 1.3 4.3 2.5h3.4c.7-1.2 2.1-2.5 4.3-2.5 3.7 0 5.6 3.9 4 7.2C19.5 16.4 12 21 12 21z"
          />
        </svg>
        <small className="text-sm tracking-[0.2em] text-gold-2">{wedding.dateShort.toUpperCase()}</small>
      </div>
    </footer>
  );
}
