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
          className="pointer-events-none absolute top-0 right-[15vw] max-w-none -translate-y-1/2  z-30 block select-none w-[100px] rotate-90 scale-y-[-1]"
        />
      </div>
      <div className="relative z-40 h-0" aria-hidden="true">
        <img
          src="/florals/rose-vertical.png"
          alt=""
          className="pointer-events-none absolute top-0 left-[15vw] max-w-none -translate-y-1/2  z-30 block select-none w-[100px] rotate-90 scale-y-[-1]"
        />
      </div>
      <Details />
      <div className="relative z-40 h-0" aria-hidden="true">
        <img
          src="/florals/rose-vertical.png"
          alt=""
          className="pointer-events-none absolute top-15 right-[0px] max-w-none -translate-y-1/2  z-30 block select-none w-[130px] h-[250px] rotate-0 scale-x-[1]"
        />
      </div>
      <div className="relative z-40 h-0" aria-hidden="true">
        <img
          src="/florals/rose-vertical.png"
          alt=""
          className="pointer-events-none absolute top-15 left-[0px] max-w-none -translate-y-1/2  z-30 block select-none w-[130px] h-[250px] rotate-0 scale-x-[-1]"
        />
      </div>
      <DressCode />
      {wedding.photos.length > 0 ? (
        <>
          <FloralDivider side="left" shape="L" />
          <Gallery />
          <FloralDivider side="right" shape="L" />
        </>
      ) : (
        <div className="relative z-40 h-0" aria-hidden="true">
          <img
            src="/florals/rose-corner.webp"
            alt=""
            className="pointer-events-none absolute top-15 left-[0px] max-w-none -translate-y-1/2  z-30 block select-none w-[130px] h-[130px] rotate-0 "
          />
        </div>
      )}
      <Reminders />
        <div className="relative z-40 h-0" aria-hidden="true">
          <img
            src="/florals/rose-corner.webp"
            alt=""
            className="pointer-events-none absolute top-15 right-[0px] max-w-none -translate-y-1/2  z-30 block select-none w-[130px] h-[130px] rotate-0 scale-x-[-1]"
          />
        </div>
      <PhotographyNote />
      <Closing />
    </InvitationExperience>
  );
}
