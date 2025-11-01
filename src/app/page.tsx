
import HeroSection from "../components/HeroSection";
import FeaturesSection from "../components/FeaturesSection";
import WhyChooseus from "../components/WhyChooseus";
import { MovingCard } from "../components/MovingCard";
import UpcomingWebinar from "../components/UpcomingWebinar";
import Instructor from "../components/Instructor";
import FooterSection from "../components/FooterSection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <WhyChooseus />
      <MovingCard />
      <UpcomingWebinar />
      <Instructor />
      <FooterSection />
    </main>
  );
}
