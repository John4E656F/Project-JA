import { InvitationExperience } from "../src/components/InvitationExperience";
import { Countdown } from "../src/components/Countdown";
import { Gallery } from "../src/components/Gallery";
import { Hero } from "../src/components/sections/Hero";
import { Details } from "../src/components/sections/Details";
import { DressCode } from "../src/components/sections/DressCode";
import { Reminders } from "../src/components/sections/Reminders";
import { PhotographyNote } from "../src/components/sections/PhotographyNote";
import { Closing } from "../src/components/sections/Closing";
import { FloralDivider } from "../src/components/FloralDivider";
import { wedding } from "../src/lib/wedding";

export default function Page() {
  return (
    <InvitationExperience>
      <Hero />
      <Countdown />
      <div className="relative z-40 h-0" aria-hidden="true">
        <img
          src="/florals/rose-vertical.png"
          alt=""
          className="pointer-events-none absolute top-0 right-100 max-w-none  -translate-y-1/2 select-none opacity-90 rotate-90 scale-y-[-1] h-[clamp(420px,42vw,520px)] w-auto"
        />
      </div>
      <div className="relative z-40 h-0" aria-hidden="true">
        <img
          src="/florals/rose-vertical.png"
          alt=""
          className="pointer-events-none absolute top-0 left-100 max-w-none  -translate-y-1/2 select-none opacity-90 rotate-90 h-[clamp(420px,42vw,520px)] w-auto"
        />
      </div>
      <Details />
      <FloralDivider side="right" shape="straight" />
      <DressCode />
      {wedding.photos.length > 0 ? (
        <>
          <FloralDivider side="left" shape="L" />
          <Gallery />
          <FloralDivider side="right" shape="L" />
        </>
      ) : (
        <FloralDivider side="left" shape="L" />
      )}
      <Reminders />
      <FloralDivider side="right" shape="L" />
      <PhotographyNote />
      <Closing />
    </InvitationExperience>
  );
}
