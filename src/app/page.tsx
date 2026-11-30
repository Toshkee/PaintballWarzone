import { Faq } from "@/components/faq";
import { GameModes } from "@/components/game-modes";
import { Games } from "@/components/games";
import { Hero } from "@/components/hero";
import { Location } from "@/components/location";
import { MobileContactBar } from "@/components/mobile-contact-bar";
import { MotionStage } from "@/components/motion/stage";
import { Offers } from "@/components/offers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="sadrzaj" className="overflow-x-clip">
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
