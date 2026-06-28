import { User, Target, TrendingUp, Sparkles } from "lucide-react";

const items = [
  {
    icon: User,
    title: "Forex Education",
    desc: "Master forex from beginner to advanced with expert-led strategies, insights, and training designed to sharpen your trading skills and boost your market confidence.",
  },
  {
    icon: Target,
    title: "Goal-Oriented Trading Plans",
    desc: "Build a personalized forex trading roadmap tailored to your success — stay focused, trade smarter, and hit your financial goals with clarity.",
  },
  {
    icon: TrendingUp,
    title: "Grow on Autopilot",
    desc: "Earn while you learn using our fully automated copy trading system. Mirror the strategies of top-performing traders with zero manual effort.",
  },
  {
    icon: Sparkles,
    title: "Stress-Free Trading",
    desc: "Let our professional traders handle your portfolio. From strategy to risk management — we manage it all while you enjoy passive trading growth.",
  },
];

const WhatWeDoSection = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <span className="section-line" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            <span className="text-primary font-light">What</span> <strong>We Do</strong>
          </h2>
        </div>
        <p className="text-muted-foreground mb-12 mt-1">
          Empowering Traders to Achieve Financial Freedom, Globally.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              className="bg-secondary rounded-xl p-5 md:p-8 text-center border border-border hover:border-primary transition-colors"
            >
              <item.icon className="text-primary mx-auto mb-5" size={44} strokeWidth={1.5} />
              <h3 className="font-bold text-primary text-lg mb-3">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;
