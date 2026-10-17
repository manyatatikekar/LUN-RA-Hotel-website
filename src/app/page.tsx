import { Nav } from "@/components/nav/Nav";
import { MotionBoot } from "@/components/motion/MotionBoot";
import { CinematicHero } from "@/components/hero/CinematicHero";
import { Welcome } from "@/components/sections/Welcome";
import { Rooms } from "@/components/sections/Rooms";
import { Experiences } from "@/components/sections/Experiences";
import { Dining } from "@/components/sections/Dining";
import { Gallery } from "@/components/sections/Gallery";
import { Location } from "@/components/sections/Location";
import { JournalPreview } from "@/components/sections/JournalPreview";
import { Reserve } from "@/components/sections/Reserve";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <MotionBoot />
      <Nav />
      <main>
        <CinematicHero />
        <Welcome />
        <Rooms />
        <Experiences />
        <Dining />
        <Gallery />
        <Location />
        <JournalPreview />
        <Reserve />
      </main>
      <Footer />
    </>
  );
}
