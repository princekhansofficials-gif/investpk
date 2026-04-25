import { Badge } from "@/components/ui/badge";
import { EASYPAISA_NUMBER, WHATSAPP_URL } from "@/data/plans";
import { CheckCircle2, Copy, MessageCircle, Smartphone } from "lucide-react";
import { useState } from "react";

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      data-ocid="deposit.copy_number_button"
      aria-label="Copy number"
      className="p-1.5 rounded-lg hover:bg-muted transition-smooth text-muted-foreground hover:text-foreground"
    >
      {copied ? (
        <CheckCircle2 className="w-4 h-4 text-primary" />
      ) : (
        <Copy className="w-4 h-4" />
      )}
    </button>
  );
}

const depositSteps = [
  "Open EasyPaisa app on your phone",
  `Send money to account: ${EASYPAISA_NUMBER}`,
  "Screenshot the transaction receipt",
  `WhatsApp us at ${EASYPAISA_NUMBER} with the screenshot`,
  "Your investment will be activated within 1 hour",
];

export function DepositSection() {
  return (
    <section
      id="deposit"
      className="py-20 bg-muted/30"
      data-ocid="deposit.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge
            variant="outline"
            className="border-primary/30 text-primary bg-primary/5 mb-4"
          >
            Deposit Method
          </Badge>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            How to Deposit
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Depositing is simple and secure via EasyPaisa. The entire process
            takes under 5 minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center max-w-5xl mx-auto">
          {/* EasyPaisa card */}
          <div
            className="bg-card border border-border rounded-2xl p-8 shadow-elevated"
            data-ocid="deposit.easypaisa_card"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">
                  Deposit Via
                </p>
                <h3 className="font-display text-xl font-bold text-foreground">
                  EasyPaisa
                </h3>
              </div>
            </div>

            <div className="bg-muted/50 rounded-xl p-4 mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">
                  EasyPaisa Account Number
                </p>
                <p className="font-mono text-lg font-bold text-foreground tracking-widest">
                  {EASYPAISA_NUMBER}
                </p>
              </div>
              <CopyButton value={EASYPAISA_NUMBER} />
            </div>

            <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/20">
              <MessageCircle className="w-5 h-5 text-primary flex-shrink-0" />
              <p className="text-sm text-foreground">
                After payment, send receipt on WhatsApp for instant activation.
              </p>
            </div>
          </div>

          {/* Steps */}
          <div>
            <h3 className="font-display font-bold text-foreground mb-5">
              Step-by-Step Guide
            </h3>
            <ol className="space-y-4">
              {depositSteps.map((step) => (
                <li
                  key={step}
                  data-ocid={`deposit.step.${depositSteps.indexOf(step) + 1}`}
                  className="flex items-start gap-4"
                >
                  <span className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {depositSteps.indexOf(step) + 1}
                  </span>
                  <p className="text-sm text-muted-foreground leading-relaxed pt-0.5">
                    {step}
                  </p>
                </li>
              ))}
            </ol>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="deposit.whatsapp_button"
              className="mt-8 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-smooth shadow-subtle"
            >
              <MessageCircle className="w-4 h-4" />
              Start Deposit via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
