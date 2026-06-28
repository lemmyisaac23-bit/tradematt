import { Brain, Target, Timer, List, Zap, Shield } from "lucide-react";

const systems = [
  {
    icon: Brain,
    iconClass: "text-pink-400",
    title: "Neural Pattern Recognition",
    desc: "Deep-learning models trained on 12 years of market data identify high-probability setups across 200+ instruments.",
  },
  {
    icon: Target,
    iconClass: "text-lime",
    title: "Multi-Timeframe Scanner",
    desc: "Simultaneously analyses M1 → D1 charts to confirm entries with confluence across short, mid and long-term trends.",
  },
  {
    icon: Timer,
    iconClass: "text-lime",
    title: "Smart Risk Engine",
    desc: "Per-trade risk capped at 0.5–2%. Dynamic stop-loss and trailing take-profit adapt to volatility in real time.",
  },
  {
    icon: List,
    iconClass: "text-lime",
    title: "Liquidity-Map Routing",
    desc: "Detects institutional order blocks, fair-value gaps and stop hunts to time entries with smart-money precision.",
  },
  {
    icon: Zap,
    iconClass: "text-orange",
    title: "Sub-50ms Execution",
    desc: "Co-located with major exchange gateways for ultra-low-latency order placement — never miss a tick.",
  },
  {
    icon: Shield,
    iconClass: "text-lime",
    title: "Drawdown Guardian",
    desc: "Hard-codes daily and overall loss limits. The bot self-pauses if anomalies are detected — your capital is protected.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="relative overflow-hidden bg-black px-4 py-20">
      <div className="hero-grid absolute inset-0 opacity-60" aria-hidden />

      <div className="container relative z-10 mx-auto">
        <div className="mx-auto mb-14 max-w-4xl text-center">
          <h2 className="text-3xl font-black uppercase leading-tight tracking-tight text-white md:text-4xl lg:text-5xl">
            Built Like a <span className="text-lime">Quant Fund.</span> Tuned for Retail Simplicity.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-zinc-400 md:text-base">
            Every trade the bot fires is the result of six independent systems agreeing on the same setup.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {systems.map((s) => (
            <div
              key={s.title}
              className="rounded-xl border border-white/10 bg-zinc-900/80 p-6 transition-colors hover:border-lime/30 md:p-8"
            >
              <div className="mb-5 inline-flex rounded-lg border border-lime/40 bg-black/40 p-2.5">
                <s.icon className={s.iconClass} size={22} strokeWidth={1.75} />
              </div>
              <h3 className="mb-3 text-lg font-bold text-white">{s.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
