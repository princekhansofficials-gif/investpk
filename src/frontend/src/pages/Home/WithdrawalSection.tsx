import { Badge } from "@/components/ui/badge";
import { WHATSAPP_URL } from "@/data/plans";
import {
  ArrowDownToLine,
  CheckCircle2,
  Clock,
  MessageCircle,
} from "lucide-react";

const methods = [
  {
    id: "easypaisa",
    name: "EasyPaisa",
    description:
      "Withdraw directly to your EasyPaisa mobile account. Processed within 30 minutes.",
    color: "bg-primary/15",
    textColor: "text-primary",
    processingTime: "~30 mins",
    minAmount: "600 PKR",
  },
  {
    id: "jazzcash",
    name: "JazzCash",
    description:
      "Withdraw to your JazzCash wallet instantly. Fast and hassle-free.",
    color: "bg-destructive/10",
    textColor: "text-destructive",
    processingTime: "~1 hour",
    minAmount: "600 PKR",
  },
];

const withdrawalSteps = [
  "Wait for your lock-in period to complete",
  "Message us on WhatsApp with your withdrawal request",
  "Provide your EasyPaisa or JazzCash number",
  "Confirm the amount you wish to withdraw",
  "Receive payment within 30–60 minutes",
];

export function WithdrawalSection() {
  return (
    <section
      id="withdrawal"
      className="py-20 bg-background"
      data-ocid="withdrawal.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge
            variant="outline"
            className="border-primary/30 text-primary bg-primary/5 mb-4"
          >
            Withdrawal Method
          </Badge>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Withdraw Your Profits
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We support two withdrawal methods — EasyPaisa and JazzCash. Fast,
            reliable, and directly to your mobile wallet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-12">
          {methods.map((method, i) => (
            <div
              key={method.id}
              data-ocid={`withdrawal.method_card.${i + 1}`}
              className="bg-card border border-border rounded-2xl p-6 shadow-subtle hover:shadow-elevated hover:border-primary/20 transition-smooth"
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`px-4 py-2 rounded-xl text-sm font-bold ${method.color} ${method.textColor}`}
                >
                  {method.name}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="w-3.5 h-3.5" />
                  {method.processingTime}
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {method.description}
              </p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Min. Withdrawal:</span>
                <span className="font-semibold text-foreground">
                  {method.minAmount}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Steps */}
        <div className="max-w-2xl mx-auto bg-card border border-border rounded-2xl p-8 shadow-subtle">
          <div className="flex items-center gap-3 mb-6">
            <ArrowDownToLine className="w-5 h-5 text-primary" />
            <h3 className="font-display font-bold text-foreground">
              How to Request a Withdrawal
            </h3>
          </div>

          <ol className="space-y-3 mb-8">
            {withdrawalSteps.map((step) => (
              <li
                key={step}
                data-ocid={`withdrawal.step.${withdrawalSteps.indexOf(step) + 1}`}
                className="flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">{step}</p>
              </li>
            ))}
          </ol>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="withdrawal.whatsapp_button"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-smooth shadow-subtle"
          >
            <MessageCircle className="w-4 h-4" />
            Request Withdrawal on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
