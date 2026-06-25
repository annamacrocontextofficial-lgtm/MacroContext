import HeroSection     from "./components/sections/HeroSection";
import DemoSection     from "./components/sections/DemoSection";
import WaitlistSection from "./components/sections/WaitlistSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <DemoSection />
      <WaitlistSection />
    </main>
  );
}
