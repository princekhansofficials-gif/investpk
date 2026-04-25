import { Badge } from "@/components/ui/badge";
import { Banknote, TrendingUp, UserPlus, Wallet } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Contact Us on WhatsApp",
    description:
      "Send us a message on WhatsApp at 03000677860. Our team will guide you through the account registration process.",
  },
  {
    icon: Wallet,
    step: "02",
    title: "Make Your Deposit",
    description:
      "Send your investment amount via EasyPaisa to 03000677860. Choose from our 7 plans starting at just 600 PKR.",
  },
  {
    icon: TrendingUp,
    step: "03",
    title: "Watch Your Money Grow",
    description:
      "Your investment starts generating daily returns immediately. ROI ranges from 7% to 22% depending on your plan.",
  },
  {
    icon: Banknote,
    step: "04",
    title: "Withdraw Your Profits",
    description:
      "After the lock-in period, withdraw your profits via EasyPaisa or JazzCash — directly to your mobile account.",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-20 bg-background"
      data-ocid="how_it_works.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <Badge
            variant="outline"
            className="border-primary/30 text-primary bg-primary/5 mb-4"
          >
            Simple 4-Step Process
          </Badge>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Getting started is easy. No complicated forms, no bank visits. Just
            WhatsApp us and start earning within minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line on desktop */}
          <div className="hidden lg:block absolute top-[2.75rem] left-[12.5%] right-[12.5%] h-px border-t-2 border-dashed border-border z-0" />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.step}
                data-ocid={`how_it_works.step.${i + 1}`}
                className="relative z-10 flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-border shadow-subtle hover:shadow-elevated hover:border-primary/20 transition-smooth"
              >
                <div className="relative mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-display font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
