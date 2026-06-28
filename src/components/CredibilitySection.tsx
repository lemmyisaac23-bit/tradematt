import { Search, DollarSign, Users, Clock } from "lucide-react";

const features = [
  {
    icon: Search,
    title: "In-Depth Market Analysis",
    desc: "Gain a real trading edge with expert-driven market breakdowns. We go beyond charts — analyzing forex fundamentals, technicals, and market sentiment to guide smarter trades with confidence.",
  },
  {
    icon: DollarSign,
    title: "Best Service Cost",
    desc: "Access top-tier forex signals, account management, and expert support — all at the most competitive prices. Performance, affordability, and value — built for every serious trader.",
  },
  {
    icon: Users,
    title: "Trusted by 100+ Global Traders",
    desc: "Join a growing network of forex traders who rely on our transparent, accurate, and results-driven services. We're trusted worldwide for delivering expert-led performance with integrity.",
  },
  {
    icon: Clock,
    title: "On Time Forex Signals",
    desc: "Stay ahead of every market move with our ultra-accurate, real-time forex trading signals. Get instant entry, exit, and stop-loss alerts to trade smarter, faster, and stress-free.",
  },
];

const CredibilitySection = () => {
  return (
    <section className="credibility-section gradient-dark relative overflow-hidden py-20 px-4">
      <div className="hero-grid credibility-grid absolute inset-0" aria-hidden />
      <div className="container relative z-10 mx-auto">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="section-line" />
            <span className="section-line-orange" />
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground">
              <span className="text-primary font-light">Our</span> <strong>Credibility</strong>
            </h2>
          </div>
          <p className="text-primary-foreground/80 font-medium text-sm mb-12 mt-1">
            Proven Forex Expertise Backed by Trust, Value & Precision
          </p>

          <div className="grid md:grid-cols-2 gap-10">
            {features.map((f) => (
              <div key={f.title} className="flex gap-4">
                <div className="shrink-0">
                  <f.icon className="text-primary-foreground/70" size={36} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-bold text-primary-foreground mb-2">{f.title}</h3>
                  <p className="text-primary-foreground/60 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CredibilitySection;
