import { Layout } from "@/components/Layout";
import { WhatsAppFAB } from "@/components/WhatsAppFAB";
import { ContactSection } from "@/pages/Home/ContactSection";
import { DepositSection } from "@/pages/Home/DepositSection";
import { HeroSection } from "@/pages/Home/HeroSection";
import { HowItWorksSection } from "@/pages/Home/HowItWorksSection";
import { PlansSection } from "@/pages/Home/PlansSection";
import { WithdrawalSection } from "@/pages/Home/WithdrawalSection";

export default function App() {
  return (
    <Layout>
      <HeroSection />
      <PlansSection />
      <HowItWorksSection />
      <DepositSection />
      <WithdrawalSection />
      <ContactSection />
      <WhatsAppFAB />
    </Layout>
  );
}
