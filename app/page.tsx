import { ImmersiveHero } from "@/components/sections/ImmersiveHero";
import { NewYearBanner } from "@/components/sections/NewYearBanner";
import { Strip } from "@/components/sections/Strip";
import { About } from "@/components/sections/About";
import { Stays } from "@/components/sections/Stays";
import { Dining } from "@/components/sections/Dining";
import { Celebrations } from "@/components/sections/Celebrations";
import { Corbett } from "@/components/sections/Corbett";
import { Gallery } from "@/components/sections/Gallery";
import { Parking } from "@/components/sections/Parking";
import { PickupDrop } from "@/components/sections/PickupDrop";
import { Voices } from "@/components/sections/Voices";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <ImmersiveHero />
      <NewYearBanner />
      <Strip />
      <About />
      <Stays />
      <Dining />
      <Celebrations />
      <Corbett />
      <Gallery />
      <Parking />
      <PickupDrop />
      <Voices />
      <Contact />
    </>
  );
}
