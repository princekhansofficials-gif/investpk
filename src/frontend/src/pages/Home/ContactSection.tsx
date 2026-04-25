import { Badge } from "@/components/ui/badge";
import { WHATSAPP_NUMBER, WHATSAPP_URL } from "@/data/plans";
import {
  ChevronDown,
  ChevronUp,
  HelpCircle,
  MessageCircle,
  Phone,
  Shield,
} from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "Is my investment safe?",
    answer:
      "Yes. We operate on a transparent profit-sharing model. All investments are Shariah compliant, and your principal is protected. We have been serving investors since 2020 with zero withdrawal failures.",
  },
  {
    question: "How do I get started with just 600 PKR?",
    answer:
      "Simply WhatsApp us at 03000677860. We'll guide you through the Starter Plan. Send 600 PKR via EasyPaisa to 03000677860, share the receipt, and your account is activated within 1 hour.",
  },
  {
    question: "When do I receive my daily profit?",
    answer:
      "Daily profits are credited after your plan's lock-in period expires. For example, the Starter Plan has a 3-hour lock-in. After that, profits are added daily to your balance every 24 hours.",
  },
  {
    question: "Can I reinvest my profits to earn more?",
    answer:
      "Absolutely! Many of our investors reinvest their daily profits to compound their returns. You can upgrade your plan at any time by sending a WhatsApp message to our support team.",
  },
  {
    question: "What is the maximum I can invest?",
    answer:
      "There is no strict maximum. Our Platinum Plan starts at 500k PKR and offers 18–22% daily ROI. For investments beyond 1 million PKR, contact us directly for a custom plan with dedicated support.",
  },
  {
    question: "How long does withdrawal take?",
    answer:
      "Withdrawals are processed within 30 minutes to 1 hour via EasyPaisa or JazzCash. Just message us on WhatsApp with your withdrawal request and mobile wallet number.",
  },
  {
    question: "Do I need a bank account?",
    answer:
      "No bank account is required. You only need an EasyPaisa or JazzCash mobile wallet to deposit and withdraw. This makes our platform accessible to everyone across Pakistan.",
  },
  {
    question: "Is there a referral program?",
    answer:
      "Yes! Refer friends and earn a bonus on their first investment. Contact us on WhatsApp for details about our referral rewards program.",
  },
];

function FAQItem({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      data-ocid={`contact.faq_item.${index + 1}`}
      className="border border-border rounded-xl overflow-hidden bg-card shadow-subtle"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        data-ocid={`contact.faq_toggle.${index + 1}`}
        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-muted/40 transition-smooth"
        aria-expanded={open}
      >
        <span className="font-semibold text-sm text-foreground">
          {question}
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-primary flex-shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
        )}
      </button>
      {open && (
        <div className="px-6 pb-5 pt-1 border-t border-border">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}

export function ContactSection() {
  const whatsappSupport = `${WHATSAPP_URL}?text=${encodeURIComponent("Hello! I need support with my investment account.")}`;

  return (
    <section
      id="contact"
      className="py-20 bg-muted/30"
      data-ocid="contact.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <Badge
            variant="outline"
            className="border-primary/30 text-primary bg-primary/5 mb-4"
          >
            Support &amp; FAQ
          </Badge>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
            We&apos;re Here to Help
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Have questions? Our team is available on WhatsApp 7 days a week.
            Check the FAQ below or message us directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact cards column */}
          <div className="space-y-5">
            {/* WhatsApp support card */}
            <div
              className="bg-card border border-border rounded-2xl p-6 shadow-elevated"
              data-ocid="contact.whatsapp_card"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[oklch(0.88_0.18_155)] flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-[oklch(0.32_0.18_155)]" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">
                    Live Support
                  </p>
                  <h3 className="font-display font-bold text-foreground">
                    WhatsApp
                  </h3>
                </div>
              </div>

              <div className="bg-muted/50 rounded-xl px-4 py-3 mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">
                    WhatsApp Number
                  </p>
                  <p className="font-mono text-base font-bold text-foreground tracking-wider">
                    {WHATSAPP_NUMBER}
                  </p>
                </div>
                <Phone className="w-4 h-4 text-muted-foreground" />
              </div>

              <a
                href={whatsappSupport}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.whatsapp_support_button"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-[oklch(0.48_0.18_155)] transition-smooth shadow-subtle"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>

            {/* Support hours card */}
            <div className="bg-card border border-border rounded-2xl p-6 shadow-subtle">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-5 h-5 text-primary" />
                <h3 className="font-display font-semibold text-foreground">
                  Support Hours
                </h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monday – Friday</span>
                  <span className="font-semibold text-foreground">
                    9 AM – 10 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Saturday</span>
                  <span className="font-semibold text-foreground">
                    10 AM – 8 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sunday</span>
                  <span className="font-semibold text-foreground">
                    12 PM – 6 PM
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-primary">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Urgent queries answered within 30 minutes
              </div>
            </div>

            {/* Trust card */}
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
              <HelpCircle className="w-6 h-6 text-primary mb-3" />
              <h3 className="font-display font-semibold text-foreground mb-2">
                100% Shariah Compliant
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                All investment plans follow Islamic finance principles. No
                interest (riba) involved — only profit sharing based on
                legitimate returns.
              </p>
            </div>
          </div>

          {/* FAQ column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-display font-bold text-foreground mb-5 text-lg">
              Frequently Asked Questions
            </h3>
            {faqs.map((faq, i) => (
              <FAQItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                index={i}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA banner */}
        <div className="mt-16 rounded-2xl bg-primary p-8 sm:p-10 text-center shadow-elevated relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-primary-foreground/5 blur-2xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-primary-foreground/5 blur-2xl" />
          </div>
          <div className="relative">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-primary-foreground mb-3">
              Ready to Start Earning?
            </h3>
            <p className="text-primary-foreground/80 mb-6 max-w-md mx-auto">
              Join thousands of Pakistanis growing their wealth daily. Start
              with just{" "}
              <strong className="text-primary-foreground">600 PKR</strong>.
            </p>
            <a
              href={whatsappSupport}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="contact.cta_invest_button"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-primary-foreground text-primary font-bold text-base hover:bg-primary-foreground/90 transition-smooth shadow-elevated"
            >
              <MessageCircle className="w-5 h-5" />
              Invest Now — WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
