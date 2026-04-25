import { Badge } from "@/components/ui/badge";
import { WHATSAPP_URL, investmentPlans } from "@/data/plans";
import type { InvestmentPlan, RiskLevel } from "@/types/plans";
import { Clock, MessageCircle, ShieldCheck, TrendingUp } from "lucide-react";

const riskColors: Record<RiskLevel, string> = {
  Low: "bg-primary/15 text-primary",
  Medium: "bg-accent/20 text-accent-foreground",
  High: "bg-destructive/15 text-destructive",
};

const levelIcons = [
  ShieldCheck,
  TrendingUp,
  TrendingUp,
  TrendingUp,
  TrendingUp,
  TrendingUp,
  TrendingUp,
];

function PlanCard({ plan, index }: { plan: InvestmentPlan; index: number }) {
  const Icon = levelIcons[index] ?? TrendingUp;
  const whatsappMsg = encodeURIComponent(
    `Hi! I want to invest in the ${plan.name} Plan (${plan.minDepositLabel}). Please guide me.`,
  );

  return (
    <div
      data-ocid={`plans.plan_card.${index + 1}`}
      className={`relative flex flex-col rounded-2xl border p-6 transition-smooth hover:-translate-y-1 hover:shadow-elevated ${
        plan.highlight
          ? "border-primary/40 bg-primary/5 shadow-elevated ring-1 ring-primary/20"
          : "border-border bg-card shadow-subtle hover:border-primary/20"
      }`}
    >
      {plan.tag && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold bg-primary text-primary-foreground shadow-subtle">
          {plan.tag}
        </span>
      )}

      <div className="flex items-center justify-between mb-4">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${plan.highlight ? "bg-primary" : "bg-primary/10"}`}
        >
          <Icon
            className={`w-5 h-5 ${plan.highlight ? "text-primary-foreground" : "text-primary"}`}
          />
        </div>
        <span
          className={`text-xs font-semibold px-2.5 py-1 rounded-full ${riskColors[plan.risk]}`}
        >
          {plan.risk} Risk
        </span>
      </div>

      <p className="text-xs text-muted-foreground font-medium mb-1">
        Level {plan.level}
      </p>
      <h3 className="font-display text-lg font-bold text-foreground mb-1">
        {plan.name} Plan
      </h3>
      <p className="font-display text-3xl font-bold text-primary mb-1">
        {plan.minDepositLabel}
      </p>
      <p className="text-xs text-muted-foreground mb-4">Minimum Deposit</p>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-muted/60 rounded-lg px-3 py-2 text-center">
          <p className="text-xs text-muted-foreground">Daily ROI</p>
          <p className="text-sm font-bold text-foreground">{plan.dailyROI}</p>
        </div>
        <div className="bg-muted/60 rounded-lg px-3 py-2 text-center flex items-center justify-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-muted-foreground" />
          <div>
            <p className="text-xs text-muted-foreground">Lock-In</p>
            <p className="text-sm font-bold text-foreground">
              {plan.lockInHours}h
            </p>
          </div>
        </div>
      </div>

      <ul className="space-y-1.5 mb-5 flex-1">
        {plan.features.map((feature) => (
          <li
            key={feature}
            className="flex items-center gap-2 text-xs text-muted-foreground"
          >
            <span className="w-4 h-4 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <a
        href={`https://wa.me/923000677860?text=${whatsappMsg}`}
        target="_blank"
        rel="noopener noreferrer"
        data-ocid={`plans.invest_button.${index + 1}`}
        className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold transition-smooth ${
          plan.highlight
            ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-subtle"
            : "border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
        }`}
      >
        <MessageCircle className="w-4 h-4" />
        Invest Now
      </a>
    </div>
  );
}

export function PlansSection() {
  return (
    <section id="plans" className="py-20 bg-muted/30" data-ocid="plans.section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge
            variant="outline"
            className="border-primary/30 text-primary bg-primary/5 mb-4"
          >
            7-Tier Investment System
          </Badge>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Choose Your Investment Plan
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From beginners to elite investors — we have a plan for every budget.
            All plans offer daily profit payouts with flexible withdrawal
            options.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {investmentPlans.map((plan, i) => (
            <PlanCard key={plan.id} plan={plan} index={i} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Not sure which plan to choose?
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="plans.whatsapp_help_button"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-card border border-border text-foreground font-semibold text-sm hover:border-primary/40 hover:bg-primary/5 transition-smooth shadow-subtle"
          >
            <MessageCircle className="w-4 h-4 text-primary" />
            Ask on WhatsApp — Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
