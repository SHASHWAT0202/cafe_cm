import SmoothScroll from "@/components/core/SmoothScroll";
import Preloader from "@/components/layout/Preloader";
import Cursor from "@/components/layout/Cursor";
import Navigation from "@/components/layout/Navigation";
import StickyReserve from "@/components/layout/StickyReserve";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/sections/Hero";
import Statement from "@/components/sections/Statement";
import Experience from "@/components/sections/Experience";
import Dishes from "@/components/sections/Dishes";
import SignatureDish from "@/components/sections/SignatureDish";
import Menu from "@/components/sections/Menu";
import Coffee from "@/components/sections/Coffee";
import Walkthrough from "@/components/sections/Walkthrough";
import Kitchen from "@/components/sections/Kitchen";
import People from "@/components/sections/People";
import Story from "@/components/sections/Story";
import Testimonials from "@/components/sections/Testimonials";
import Reservation from "@/components/sections/Reservation";
import Location from "@/components/sections/Location";
import Gallery from "@/components/sections/Gallery";
import Social from "@/components/sections/Social";
import FinalCTA from "@/components/sections/FinalCTA";

/**
 * One continuous scroll: atmosphere → food → space → craft → menu →
 * experience → reservation. Order is the argument.
 */
export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Preloader />
      <Cursor />
      <Navigation />
      <StickyReserve />

      <main>
        <Hero />
        <Statement />
        <Experience />
        <Dishes />
        <SignatureDish />
        <Menu />
        <Coffee />
        <Walkthrough />
        <Kitchen />
        <People />
        <Story />
        <Testimonials />
        <Reservation />
        <Location />
        <Gallery />
        <Social />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}
