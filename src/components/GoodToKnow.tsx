import { wedding } from "@/lib/wedding";
import { heading, kicker, section, wrap } from "./ui";

export function GoodToKnow() {
  const { dressCode, notes } = wedding;
  return (
    <section className={`${section} bg-blush`}>
      <div className={`reveal ${wrap}`}>
        <p className={kicker}>Good to know</p>
        <h2 className={heading}>For our guests</h2>
        <div className="mx-auto mt-[26px] border-y border-gold/40 px-[18px] py-7">
          <div className="text-[15px] tracking-[0.14em] text-soft">DRESS CODE</div>
          <div className="text-[38px] leading-[1.1] font-medium text-maroon">{dressCode.style}</div>
          <em className="mt-1 block text-[20px]">{dressCode.note}</em>
          <div className="mt-4 text-[20px]">
            Wedding motif: <b className="text-maroon">{dressCode.motif[0].name}</b>{" "}
            <span className="font-script text-[26px] text-gold">&amp;</span>{" "}
            <b className="text-[#a9826f]">{dressCode.motif[1].name}</b>
          </div>
          <div className="mt-4 flex justify-center gap-3.5" aria-hidden="true">
            {dressCode.motif.map((m) => (
              <span
                key={m.name}
                className="size-[42px] rounded-full border-[3px] border-[#fffaf6] shadow-[0_0_0_1px_var(--color-gold)]"
                style={{ background: m.hex }}
              />
            ))}
          </div>
        </div>
        <ul className="mx-auto mt-[26px] grid list-none gap-[18px] p-0">
          {notes.map((n) => (
            <li key={n.title}>
              <b className="block text-[21px] font-semibold text-maroon">{n.title}</b>
              {n.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
