import { Comparison } from "@/components/comparison";
import { Gallery } from "@/components/gallery";
import { GameModes } from "@/components/game-modes";
import { Intro } from "@/components/intro";
import { Location } from "@/components/location";
import { MobileContactBar } from "@/components/mobile-contact-bar";
import { MotionStage } from "@/components/motion/stage";
import { Offers } from "@/components/offers";
import { Prices } from "@/components/prices";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Statement } from "@/components/statement";

export default function Home() {
  return (
    <>
      <Intro />
      <SiteHeader />
      <main id="sadrzaj">
        <Hero />
        <Statement />
        <Comparison />
        <GameModes />
        <Offers />
        <Prices />
        <Gallery />
        <Location />
      </main>
      <SiteFooter />
      <MobileContactBar />
      <MotionStage />
    </>
  );
}
