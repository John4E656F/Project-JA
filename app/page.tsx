import { Cover } from "@/components/Cover";
import { Petals } from "@/components/Petals";
import { Reveals } from "@/components/Reveals";
import { Intro } from "@/components/Intro";
import { SaveTheDate } from "@/components/SaveTheDate";
import { Countdown } from "@/components/Countdown";
import { AddToCalendar } from "@/components/AddToCalendar";
import { Festivities } from "@/components/Festivities";
import { Venue } from "@/components/Venue";
import { Gallery } from "@/components/Gallery";
import { GoodToKnow } from "@/components/GoodToKnow";
import { Footer } from "@/components/Footer";
import { MusicButton } from "@/components/MusicButton";

export default function Home() {
  return (
    <>
      <Petals />
      <Cover />
      <Reveals />
      <main>
        <Intro />
        <SaveTheDate />
        <Countdown />
        <AddToCalendar />
        <Festivities />
        <Venue />
        <Gallery />
        <GoodToKnow />
      </main>
      <Footer />
      <MusicButton />
    </>
  );
}
