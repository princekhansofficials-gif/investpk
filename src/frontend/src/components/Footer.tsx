import { EASYPAISA_NUMBER, WHATSAPP_NUMBER, WHATSAPP_URL } from "@/data/plans";
import { MessageCircle, Phone, TrendingUp } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="bg-card border-t border-border" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-lg text-foreground">
                Pak<span className="text-primary">Invest</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Pakistan's trusted digital investment platform. Building wealth
              for every Pakistani, starting from just 600 PKR.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4">
              Contact & Support
            </h3>
            <div className="space-y-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="footer.whatsapp_link"
                className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-smooth group"
              >
                <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-smooth">
                  <MessageCircle className="w-4 h-4 text-primary group-hover:text-primary-foreground transition-smooth" />
                </span>
                <span>
                  WhatsApp:{" "}
                  <strong className="text-foreground">{WHATSAPP_NUMBER}</strong>
                </span>
              </a>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-primary" />
                </span>
                <span>
                  EasyPaisa:{" "}
                  <strong className="text-foreground">
                    {EASYPAISA_NUMBER}
                  </strong>
                </span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { label: "Investment Plans", href: "#plans" },
                { label: "How It Works", href: "#how-it-works" },
                { label: "Deposit Method", href: "#deposit" },
                { label: "Withdrawal Method", href: "#withdrawal" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-ocid={`footer.${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
                    className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-10 pt-6 border-t border-border">
          <p className="text-xs text-muted-foreground leading-relaxed mb-4">
            <strong>Disclaimer:</strong> Investment involves risk. Past
            performance does not guarantee future results. Returns are estimates
            and may vary. Please invest only what you can afford. This platform
            operates as a digital investment service for Pakistani residents.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              © {year} PakInvest. All rights reserved.{" "}
              <span className="text-muted-foreground/70">
                Built with love using{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-smooth underline"
                >
                  caffeine.ai
                </a>
              </span>
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="footer.whatsapp_cta"
              className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Get Support on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
