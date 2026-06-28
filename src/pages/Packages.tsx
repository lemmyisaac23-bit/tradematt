import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import heroImage from "@/assets/hero-trading.jpg";

// Unique Unsplash images — one per service card
const IMG_SIGNALS =
  "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=640&h=400&fit=crop&auto=format";
const IMG_EDUCATION =
  "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=640&h=400&fit=crop&auto=format";
const IMG_ACCOUNT =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=640&h=400&fit=crop&auto=format";
const IMG_COPY =
  "https://images.unsplash.com/photo-1526628953301-3cd8c16acef3?w=640&h=400&fit=crop&auto=format";
const IMG_ROBO =
  "https://images.unsplash.com/photo-1535320903710-d993d3d77d29?w=640&h=400&fit=crop&auto=format";
const IMG_SUPPORT =
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=640&h=400&fit=crop&auto=format";

const btnPrimary =
  "inline-flex w-full items-center justify-center rounded-lg bg-[#2b7fff] px-4 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-[#1e6fe6]";

type ServiceCard = {
  title: string;
  description: string;
  cta: string;
  image: string;
  slug: string;
};

const rowOne: ServiceCard[] = [
  {
    title: "Forex Signals Pack",
    description:
      "Get precise forex signals instantly at forex, stocks, indices, crypto, commodities. Every signal consists of entry, stop loss and take profit level - posted immediately on WhatsApp and Telegram. New to trading, or have experience our signals are the best tools that you can use to stay ahead of the market.",
    cta: "Start Receiving Signals Now",
    image: IMG_SIGNALS,
    slug: "forex-signals",
  },
  {
    title: "Forex Education",
    description:
      "Master the forex market with our step-by-step education program. From basics to advanced trading strategies, our structured learning helps you understand market trends, analysis techniques, and how to trade profitably—not just follow signals.",
    cta: "Start Learning Forex Today",
    image: IMG_EDUCATION,
    slug: "forex-education",
  },
  {
    title: "Account & Risk Management",
    description:
      "Let our experts manage your trading account using a disciplined, strategy-driven approach. We focus on minimizing risk and maximizing returns so you can grow your capital without the stress of daily trading decisions.",
    cta: "Get Account Professionally Managed",
    image: IMG_ACCOUNT,
    slug: "account-management",
  },
];

const rowTwo: ServiceCard[] = [
  {
    title: "Copy Trading",
    description:
      "Earn passively by copying the trades of top-performing forex experts in real time. With our Copy Trading service, every position, stop-loss, and take-profit is mirrored precisely in your account—ensuring consistent performance and reduced risk.",
    cta: "Become Successful Today",
    image: IMG_COPY,
    slug: "copy-trading",
  },
  {
    title: "Robo Trading",
    description:
      "Trade 24/7 with zero emotion using our AI-powered Robo Trading system. Our bots scan markets, execute trades instantly, and manage risk with expert precision. Perfect for busy traders looking to automate profits without manual input.",
    cta: "Trades with Smart Bots",
    image: IMG_ROBO,
    slug: "robo-trading",
  },
  {
    title: "Live Support",
    description:
      "Get real-time trading assistance whenever you need it. Our expert support team is available via WhatsApp, Telegram, and email to answer questions, clarify signals, and help you stay on track—day or night.",
    cta: "Talk to Our Experts Now",
    image: IMG_SUPPORT,
    slug: "live-support",
  },
];

const starterFeatures = [
  "1–2 quality signals per day",
  "Forex, gold & major pairs",
  "Basic risk management tips",
  "Telegram/WhatsApp alerts",
  "Monthly performance report",
  "Personal Guidance",
];

const premiumFeatures = [
  "3–5 premium signals per day",
  "Forex, Gold, Crypto & Indices",
  "SL/TP with risk-to-reward guidance",
  "Entry/Exit updates",
  "Weekly market analysis",
  "Telegram & WhatsApp support",
  "Personal Assistance",
];

const eliteFeatures = [
  "All features in Pro Plan",
  "Personal trade reviews",
  "Priority signal alerts",
  "1-on-1 expert support",
  "Live market webinars",
  "Weekly portfolio feedback",
];

function ServiceCardBlock({ card }: { card: ServiceCard }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-card shadow-md transition-shadow hover:shadow-lg">
      <div className="aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={card.image}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
          width={640}
          height={400}
          onError={(e) => { (e.currentTarget as HTMLImageElement).src = heroImage; }}
        />
      </div>
      <div className="flex flex-1 flex-col p-4 md:p-7">
        <h3 className="mb-3 text-lg font-bold text-foreground">{card.title}</h3>
        <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">{card.description}</p>
        <Link to={`/services/${card.slug}`} className={btnPrimary}>
          {card.cta}
        </Link>
      </div>
    </article>
  );
}

const Packages = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ScrollToTop />

      {/* Hero — office-style overlay */}
      <section className="relative min-h-[520px] px-4 pb-20 pt-32 md:min-h-[560px] md:pt-36">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/75" aria-hidden />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-8 h-1 w-12 rounded-full bg-orange" aria-hidden />
          <h1 className="mb-6 text-3xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            Forex Signal Plans for Smarter Trading
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-sm leading-relaxed text-white/90 md:text-base">
            Get accurate signals, entry/exit levels, performance transparency, and expert support built for real trading
            results.
          </p>
          <p className="text-sm text-white/80">
            <Link to="/" className="hover:text-white hover:underline">
              Home
            </Link>
            <span className="mx-2 opacity-80">&gt;</span>
            <span>Our Services</span>
          </p>
        </div>
      </section>

      {/* Proven strategies + service cards */}
      <section id="services" className="scroll-mt-28 bg-muted/80 px-4 py-16 md:py-20">
        <div className="container mx-auto">
          <h2 className="mb-12 text-center text-3xl font-bold text-foreground md:text-4xl">
            Master the Market with Our Proven Strategies
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {rowOne.map((card) => (
              <ServiceCardBlock key={card.title} card={card} />
            ))}
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {rowTwo.map((card) => (
              <ServiceCardBlock key={card.title} card={card} />
            ))}
          </div>
        </div>
      </section>

      {/* WE MAKE DIFFERENCE */}
      <section className="bg-primary px-4 py-16 text-center md:py-20">
        <div className="container mx-auto max-w-3xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-primary-foreground/95 md:text-base">
            WE MAKE DIFFERENCE
          </p>
          <p className="text-lg font-medium leading-relaxed text-primary-foreground/95 md:text-xl">
            Empowering Traders to Succeed with Proven Strategies and Real Results
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-28 bg-muted/80 px-4 py-16 md:py-20">
        <div className="container mx-auto">
          <div className="mb-10 text-center">
            <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">Signal Services Pricing Plans</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground md:text-lg">
              Trade Smarter with Real-Time Signals Backed by Expert Analysis and Precision
            </p>
            <div className="mx-auto mt-6 flex items-center justify-center gap-2">
              <span className="flex gap-1" aria-hidden>
                <span className="h-1.5 w-1.5 rounded-full bg-primary/40" />
                <span className="h-1.5 w-1.5 rounded-full bg-primary/40" />
                <span className="h-1.5 w-1.5 rounded-full bg-primary/40" />
              </span>
              <span className="h-1 w-16 rounded-full bg-primary" />
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3 lg:items-stretch">
            {/* Starter */}
            <div className="flex flex-col rounded-2xl bg-card p-8 shadow-md">
              <h3 className="text-xl font-bold text-foreground">Starter Plan</h3>
              <p className="mt-2 text-sm text-muted-foreground">Perfect for beginners looking to test our accuracy.</p>
              <div className="mt-6 flex justify-center">
                <span className="inline-flex items-baseline gap-1 rounded-full bg-primary px-6 py-2.5 text-primary-foreground">
                  <span className="text-sm font-medium">$</span>
                  <span className="text-2xl font-bold">199</span>
                  <span className="text-sm font-medium">Month</span>
                </span>
              </div>
              <ul className="mt-8 flex flex-1 flex-col gap-3 text-center text-sm text-muted-foreground">
                {starterFeatures.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="mt-8 block w-full rounded-full border-2 border-border bg-card py-3 text-center text-sm font-semibold text-foreground transition hover:bg-muted"
              >
                GET IT NOW
              </Link>
            </div>

            {/* Premium — featured */}
            <div className="flex flex-col rounded-2xl bg-primary p-8 shadow-lg lg:scale-[1.02] lg:shadow-xl">
              <h3 className="text-xl font-bold text-primary-foreground">Premium Plan</h3>
              <p className="mt-2 text-sm text-primary-foreground/85">Ideal for serious traders ready to scale.</p>
              <div className="mt-6 flex justify-center">
                <span className="inline-flex items-baseline gap-1 rounded-full bg-card px-6 py-2.5 text-foreground">
                  <span className="text-sm font-medium">$</span>
                  <span className="text-2xl font-bold">399</span>
                  <span className="text-sm font-medium">Month</span>
                </span>
              </div>
              <ul className="mt-8 flex flex-1 flex-col gap-3 text-center text-sm text-primary-foreground/95">
                {premiumFeatures.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="mt-8 block w-full rounded-full bg-card py-3 text-center text-sm font-semibold text-foreground transition hover:bg-primary-foreground/90"
              >
                GET IT NOW
              </Link>
            </div>

            {/* Elite */}
            <div className="flex flex-col rounded-2xl bg-card p-8 shadow-md">
              <h3 className="text-xl font-bold text-foreground">Elite Plan</h3>
              <p className="mt-2 text-sm text-muted-foreground">For advanced users seeking full access & guidance.</p>
              <div className="mt-6 flex justify-center">
                <span className="inline-flex items-baseline gap-1 rounded-full bg-primary px-6 py-2.5 text-primary-foreground">
                  <span className="text-sm font-medium">$</span>
                  <span className="text-2xl font-bold">599</span>
                  <span className="text-sm font-medium">Month</span>
                </span>
              </div>
              <ul className="mt-8 flex flex-1 flex-col gap-3 text-center text-sm text-muted-foreground">
                {eliteFeatures.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="mt-8 block w-full rounded-full border-2 border-border bg-card py-3 text-center text-sm font-semibold text-foreground transition hover:bg-muted"
              >
                GET IT NOW
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Packages;
