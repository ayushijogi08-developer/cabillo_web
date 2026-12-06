import { Hero } from "@/components/sections/Hero";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Transformations } from "@/components/sections/Transformations";
import { WhyCabillo } from "@/components/sections/WhyCabillo";
import { Pricing } from "@/components/sections/Pricing";
import { Reviews } from "@/components/sections/Reviews";
import { Booking } from "@/components/sections/Booking";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <MarqueeStrip />
      <About />
      <Services />
      <Transformations />
      <WhyCabillo />
      <Pricing />
      <Reviews />
      <Booking />
      <Contact />
      <Footer />
    </main>
  );
}
