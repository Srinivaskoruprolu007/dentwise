import AppHeader from "@/components/landing/AppHeader";
import WelcomeBanner from "@/components/landing/WelcomeBanner";
import HowItHelps from "@/components/landing/HowItHelps";
import FAQ from "@/components/landing/FAQ";
import Pricing from "@/components/landing/Pricing";
import TryNow from "@/components/landing/TryNow";
import AppFooter from "@/components/landing/AppFooter";

export default function Home() {
  return (
    <div
      className={"min-h-screen bg-background bg-cover bg-no-repeat bg-center"}
    >
      <AppHeader />
      <WelcomeBanner />
      <HowItHelps />
      <FAQ />
      <Pricing />
      <TryNow />
      <AppFooter />
    </div>
  );
}
