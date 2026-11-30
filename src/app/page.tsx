import { Faq } from "@/components/faq";
import { GameModes } from "@/components/game-modes";
import { Games } from "@/components/games";
import { Hero } from "@/components/hero";
import { Intro } from "@/components/intro";
import { Location } from "@/components/location";
import { MobileContactBar } from "@/components/mobile-contact-bar";
import { MotionStage } from "@/components/motion/stage";
import { Offers } from "@/components/offers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <Intro />
      <SiteHeader />
      <main id="sadrzaj">
        <Hero />
        <Games />
        <Offers />
        <GameModes />
        <Faq />
        <Location />
      </main>
      <SiteFooter />
      <MobileContactBar />
      <MotionStage />
    </>
  );
}
