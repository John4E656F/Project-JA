import { wedding } from "@/lib/wedding";
import { button, kicker, section, wrap } from "./ui";

export function Venue() {
  return (
    <section className={`${section} bg-[linear-gradient(var(--color-blush-3),var(--color-blush))]`}>
      <div className={`reveal ${wrap}`}>
        <p className={kicker}>The venue</p>
        <svg className="mx-auto size-[52px] text-maroon" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"
          />
        </svg>
        <h3 className="mt-[18px] text-[30px] font-medium text-maroon">{wedding.venue}</h3>
        <p className="mt-1.5 mb-[26px] text-[19px]">{wedding.address}</p>
        <p className="mb-6 italic">Our wedding ceremony and reception will be held at the same venue.</p>
        <a
          className={`${button} bg-maroon text-[#fff6ef]`}
          href={wedding.maps}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get directions ↗
        </a>
      </div>
    </section>
  );
}
