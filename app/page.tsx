import {FeaturedServices} from "./components/home/FeaturedServices";
import { HeroSection } from "./components/home/HeroSection";
import {HomeCTA} from "./components/home/HomeCTA";
import {RecoveryProcess} from "./components/home/RecoveryProcess";
import { TrustIndicators } from "./components/home/TrustIndicators";
import {WhyChooseUs} from "./components/home/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustIndicators />
      <FeaturedServices />
      <RecoveryProcess />
      <WhyChooseUs />
      <HomeCTA />
    </>
  );
}
