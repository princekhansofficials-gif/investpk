import { ContactSection } from "./ContactSection";
import { DepositSection } from "./DepositSection";
import { HeroSection } from "./HeroSection";
import { HowItWorksSection } from "./HowItWorksSection";
import { PlansSection } from "./PlansSection";
import { WithdrawalSection } from "./WithdrawalSection";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <PlansSection />
      <HowItWorksSection />
      <DepositSection />
      <WithdrawalSection />
      <ContactSection />
    </>
  );
}
