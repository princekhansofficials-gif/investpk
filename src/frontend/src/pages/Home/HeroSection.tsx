import { WHATSAPP_URL } from "@/data/plans";
import { ArrowRight, ShieldCheck, TrendingUp } from "lucide-react";

export function HeroSection() {
  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative overflow-hidden bg-background min-h-[calc(100vh-4rem)] flex items-center"
      data-ocid="hero.section"
    >
      {/* Background gradient blobs */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute top-1/2 -left-32 w-80 h-80 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-primary/5 blur-2xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <span className="text-xs font-semibold text-primary">
                100% Shariah Compliant
              </span>
            </div>

            <p className="text-primary font-semibold text-base mb-2 tracking-wide">
              Invest. Grow. Secure Your Future.
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.08] mb-6">
              Accessible Investment Solutions
              <br />
              <span className="text-primary">for Pakistan.</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Start building wealth with as little as{" "}
              <strong className="text-foreground">600 PKR</strong>. Daily
              profits, easy deposits via EasyPaisa, and instant withdrawals.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="hero.invest_now_button"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90 shadow-elevated transition-smooth"
              >
                Open Your Account
                <ArrowRight className="w-5 h-5" />
              </a>
              <button
                type="button"
                onClick={() => handleScroll("#plans")}
                data-ocid="hero.explore_plans_button"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-border bg-card text-foreground font-semibold text-base hover:border-primary/40 hover:bg-primary/5 transition-smooth"
              >
                <TrendingUp className="w-5 h-5 text-primary" />
                Explore Plans
              </button>
            </div>

            <p className="text-xs text-muted-foreground">
              Starting from <strong className="text-foreground">600 PKR</strong>{" "}
              &nbsp;|&nbsp; 7 Investment Tiers &nbsp;|&nbsp; Daily Profit
              Payouts
            </p>
          </div>

          {/* Right: Hero image */}
          <div className="relative flex items-center justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 blur-xl scale-110" />
              <div className="relative rounded-3xl overflow-hidden bg-card border border-border shadow-elevated">
                <img
                  src="/assets/generated/hero-investment-chart.dim_600x400.png"
                  alt="Investment growth chart"
                  className="w-full max-w-lg object-cover"
                  width={600}
                  height={400}
                />
              </div>

              {/* Floating stat cards */}
              <div className="absolute -left-8 top-8 bg-card border border-border shadow-elevated rounded-xl px-4 py-3 hidden sm:block">
                <p className="text-xs text-muted-foreground">Daily Returns</p>
                <p className="text-xl font-bold text-primary font-display">
                  Up to 22%
                </p>
              </div>
              <div className="absolute -right-4 bottom-8 bg-card border border-border shadow-elevated rounded-xl px-4 py-3 hidden sm:block">
                <p className="text-xs text-muted-foreground">Min. Investment</p>
                <p className="text-xl font-bold text-accent font-display">
                  600 PKR
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-16 pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground text-center mb-4 uppercase tracking-widest">
            Trusted Payment Methods
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {[
              {
                name: "EasyPaisa",
                className: "bg-primary/15 text-primary",
              },
              {
                name: "JazzCash",
                className: "bg-destructive/10 text-destructive",
              },
              {
                name: "Bank Transfer",
                className: "bg-secondary text-secondary-foreground",
              },
            ].map((method) => (
              <div
                key={method.name}
                className={`px-5 py-2.5 rounded-lg ${method.className} text-sm font-bold`}
              >
                {method.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
