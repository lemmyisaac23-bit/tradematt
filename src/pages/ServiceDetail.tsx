import { useParams, Link, Navigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import heroImage from "@/assets/hero-trading.jpg";
import ctaImage from "@/assets/cta-trading.jpg";
import credibilityTeam from "@/assets/credibility-team.jpg";
import {
  BookOpen,
  ClipboardList,
  Monitor,
  Calculator,
  BarChart2,
  TrendingUp,
  Star,
  CheckCircle2,
} from "lucide-react";

/* ─── shared learning tracks ─────────────────────────────────────── */
const TRACKS = [
  {
    icon: BookOpen,
    title: "Forex – Trading Around the World",
    desc: "What you'll learn – FX market basics, participants, products, risks, margin accounts, and trading tools. Gain skills to trade currency pairs on online platforms with practical knowledge and strategies.",
  },
  {
    icon: ClipboardList,
    title: "Practical Guide to Trading Specialization",
    desc: "Skills you will gain – Understand global capital markets, trade options, futures, currencies, and equities. Learn fixed income products and gain hands-on experience with a simulated account.",
  },
  {
    icon: Monitor,
    title: "Financial Markets – Sentiments",
    desc: "This 7-module course covers risk management, behavioral finance, and financial institutions, building leadership skills to use finance effectively for enterprise, innovation, and a better society.",
  },
  {
    icon: Calculator,
    title: "Investment Risk Management",
    desc: "What you'll learn – Learn to measure risk vs reward with the Treynor Ratio and calculate how much you could lose in your investments using Value at Risk (VaR).",
  },
  {
    icon: BarChart2,
    title: "Building Candlestick Charts",
    desc: "Skills you will gain – Learn to get stock data from public sources, create and customize Japanese candlestick charts, and read charts to understand market trends and make informed decisions.",
  },
  {
    icon: TrendingUp,
    title: "Fundamentals of Financial Analysis",
    desc: "Understand financial terms and statements, how key metrics connect across them, and learn to project future cash flows using time value of money concepts.",
  },
];

/* ─── testimonials ───────────────────────────────────────────────── */
const TESTIMONIALS = [
  {
    stars: 4,
    text: "I got into trading just to make some side income. Didn't expect much, but with Tradematt's help, I've learned the right way—and now I'm making good returns. It feels great to grow step by step.",
    name: "Abid Hussain",
    role: "",
  },
  {
    stars: 5,
    text: "Affia's mentorship is a game-changer. I've tried many signal providers, but none were this accurate or supportive. Tradematt delivers real-time insights and teaches the 'why' behind every trade. I finally feel confident entering the market on my own.",
    name: "Aliyah Tatum",
    role: "Interior Designer",
  },
  {
    stars: 5,
    text: "I joined Tradematt after a friend recommended it, and honestly, it's the best decision I've made. Affia's deep analysis and the team's quick support have helped me grow my account steadily. Their copy trading service also gives great returns without stress.",
    name: "Jacob Browlow",
    role: "IT Professional",
  },
];

/* ─── per-service data ───────────────────────────────────────────── */
type ServiceData = {
  slug: string;
  heroTitle: string;
  heroDesc: string;
  tagline: string;
  aboutHeading: string[];
  aboutBody: string;
  bullets: string[];
  heroImg: string;
};

const SERVICES: ServiceData[] = [
  {
    slug: "forex-signals",
    heroTitle: "Forex Signals Pack",
    heroDesc:
      "Get precise forex signals instantly at forex, stocks, indices, crypto, commodities. Every signal consists of entry, stop loss and take profit level — posted immediately on WhatsApp and Telegram.",
    tagline: "Accurate signals lead to smarter trading decisions.",
    aboutHeading: ["Smarter Trading Starts With", "Accurate, Real-Time Signals."],
    aboutBody:
      "No time to analyze the markets? No problem. Tradematt's signal service delivers expert-verified entry, stop-loss, and take-profit levels directly to your phone. Backed by advanced technical and fundamental analysis — all fully automated and instantly delivered.",
    bullets: [
      "Real-Time Signal Delivery via WhatsApp & Telegram",
      "Entry, Stop Loss & Take Profit Included",
      "Multiple Markets — Forex, Gold, Crypto & Indices",
      "Daily Performance Reports & Market Updates",
    ],
    heroImg: heroImage,
  },
  {
    slug: "forex-education",
    heroTitle: "Forex Education",
    heroDesc:
      "Master the forex market with our step-by-step education program. From basics to advanced trading strategies, our structured learning helps you understand market trends and trade profitably.",
    tagline: "Educated decisions lead to better financial outcomes.",
    aboutHeading: ["Smarter Trading Starts With", "Proven Knowledge & Expert Guidance."],
    aboutBody:
      "No experience? No problem. Tradematt's education program takes you from zero to confident trader through structured modules, live sessions, and real-world examples. Backed by expert mentors and a supportive community — all designed to build lasting trading skills.",
    bullets: [
      "Beginner to Advanced Step-by-Step Curriculum",
      "Expert-Led Live Sessions & Webinars",
      "Real-World Trade Examples & Analysis",
      "Certificate of Completion & Ongoing Support",
    ],
    heroImg: ctaImage,
  },
  {
    slug: "account-management",
    heroTitle: "Account & Risk Management",
    heroDesc:
      "Let our experts manage your trading account using a disciplined, strategy-driven approach. We focus on minimizing risk and maximizing returns so you can grow your capital without the daily stress.",
    tagline: "Professional management for consistent, risk-controlled growth.",
    aboutHeading: ["Smarter Growth Starts With", "Disciplined, Expert-Led Account Management."],
    aboutBody:
      "Not sure how to manage risk? Let Tradematt's professionals handle it. Our team uses proven strategies, strict risk controls, and transparent reporting to grow your capital consistently — while you focus on what matters most.",
    bullets: [
      "Fully Managed by Certified Trading Professionals",
      "Strict Risk Management & Capital Protection",
      "Transparent Weekly Reports & Performance Tracking",
      "Flexible Plans for All Account Sizes",
    ],
    heroImg: credibilityTeam,
  },
  {
    slug: "copy-trading",
    heroTitle: "Copy Trading",
    heroDesc:
      "Copy the strategies of seasoned, high-performing traders in real-time. With secure execution, risk management, and zero guesswork, our copy trading system helps you grow your portfolio with confidence — even if you're just getting started.",
    tagline: "Educated decisions lead to better financial outcomes.",
    aboutHeading: ["Smarter Trading Starts With Following", "Proven Strategies From Expert Traders."],
    aboutBody:
      "No time to analyze the markets? No problem. Tradematt's copy trading service lets you mirror the trades of experienced, high-performing professionals in real time. Backed by advanced strategies and risk-managed execution — all fully automated and secured via trusted partner brokers.",
    bullets: [
      "Real-Time Execution from Verified Experts",
      "Zero Experience Needed",
      "Risk-Controlled & Fully Transparent",
      "Flexible. Scalable. Hands-Free.",
    ],
    heroImg: "https://images.unsplash.com/photo-1526628953301-3cd8c16acef3?w=1200&h=600&fit=crop&auto=format",
  },
  {
    slug: "robo-trading",
    heroTitle: "Robo Trading",
    heroDesc:
      "Trade 24/7 with zero emotion using our AI-powered Robo Trading system. Our bots scan markets, execute trades instantly, and manage risk with expert precision — perfect for busy traders.",
    tagline: "Automated precision for round-the-clock profit opportunities.",
    aboutHeading: ["Smarter Trading Starts With", "AI-Powered Automation That Never Sleeps."],
    aboutBody:
      "Tired of missing trades? Our Robo Trading bots scan every market movement 24/7, execute positions instantly at optimal entry points, and manage risk with algorithmic precision — so you never miss an opportunity, even while you sleep.",
    bullets: [
      "24/7 Automated Trade Execution",
      "Zero Emotional Decision-Making",
      "AI-Driven Risk Management & Stop-Loss",
      "Compatible with Major Forex Brokers",
    ],
    heroImg: heroImage,
  },
  {
    slug: "live-support",
    heroTitle: "Live Support",
    heroDesc:
      "Get real-time trading assistance whenever you need it. Our expert support team is available via WhatsApp, Telegram, and email to answer questions, clarify signals, and help you stay on track — day or night.",
    tagline: "Expert help whenever you need it, wherever you are.",
    aboutHeading: ["Smarter Trading Starts With", "Having Expert Support at Every Step."],
    aboutBody:
      "Trading alone can be overwhelming. Tradematt's live support team is on standby 24/7 to guide you through market conditions, explain signals, troubleshoot issues, and keep your trading journey on track — with real human expertise, not just automated responses.",
    bullets: [
      "24/7 Expert Support via WhatsApp & Telegram",
      "Signal Clarification & Trade Guidance",
      "Fast Response Times — Average Under 5 Minutes",
      "Dedicated Account Manager for Premium Members",
    ],
    heroImg: credibilityTeam,
  },
];

function StarRow({ count }: { count: number }) {
  return (
    <div className="mb-3 flex gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={16}
          className={i <= count ? "fill-orange text-orange" : "fill-muted text-muted"}
        />
      ))}
    </div>
  );
}

const ServiceDetail = () => {
  const { id } = useParams<{ id: string }>();
  const service = SERVICES.find((s) => s.slug === id);

  if (!service) return <Navigate to="/packages" replace />;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ScrollToTop />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative min-h-[520px] px-4 pb-20 pt-32 md:min-h-[560px] md:pt-36">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${service.heroImg})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/75" aria-hidden />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-8 h-1 w-12 rounded-full bg-orange" aria-hidden />
          <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            {service.heroTitle}
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-sm leading-relaxed text-white/90 md:text-base">
            {service.heroDesc}
          </p>
          <a
            href="https://wa.me/447782206891"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-md transition hover:brightness-110"
          >
            Contact Us Today →
          </a>
          <p className="mt-8 text-sm text-white/80">
            <Link to="/" className="hover:text-white hover:underline">Home</Link>
            <span className="mx-2 opacity-80">/</span>
            <Link to="/packages" className="hover:text-white hover:underline">Our Services</Link>
            <span className="mx-2 opacity-80">/</span>
            <span>{service.heroTitle}</span>
          </p>
        </div>
      </section>

      {/* ── About / Intro ──────────────────────────────────── */}
      <section className="bg-background px-4 py-16 md:py-20">
        <div className="container mx-auto">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
            {/* Text */}
            <div className="flex-1">
              <p className="mb-3 text-sm font-semibold text-primary">{service.tagline}</p>
              <h2 className="mb-5 text-3xl font-bold leading-snug text-foreground md:text-4xl">
                {service.aboutHeading[0]}{" "}
                <span className="block">{service.aboutHeading[1]}</span>
              </h2>
              <p className="mb-7 text-sm leading-relaxed text-muted-foreground md:text-base">
                {service.aboutBody}
              </p>
              <ul className="mb-8 flex flex-col gap-3">
                {service.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-foreground">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" />
                    {b}
                  </li>
                ))}
              </ul>
              <a
                href="https://wa.me/447782206891"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow transition hover:brightness-110"
              >
                Contact Us Today →
              </a>
            </div>

            {/* Image collage */}
            <div className="flex flex-1 gap-3">
              <div className="hidden flex-col gap-3 sm:flex">
                <div className="h-36 w-36 overflow-hidden rounded-xl md:h-48 md:w-48">
                  <img src={heroImage} alt="" className="h-full w-full object-cover" loading="lazy" />
                </div>
                <div className="h-36 w-36 overflow-hidden rounded-xl md:h-48 md:w-48">
                  <img src={credibilityTeam} alt="" className="h-full w-full object-cover" loading="lazy" />
                </div>
              </div>
              <div className="relative min-h-[220px] flex-1 overflow-hidden rounded-xl">
                <img
                  src={ctaImage}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-primary/80 px-4 py-3 text-center text-sm font-semibold text-white">
                  We Trade. We Learn. We Grow — Together.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Learning Tracks ────────────────────────────────── */}
      <section className="bg-[#f0effe] px-4 py-16 md:py-20">
        <div className="container mx-auto">
          <div className="mb-10 flex items-center gap-3">
            <span className="section-line" />
            <h2 className="text-2xl font-bold text-foreground md:text-3xl">
              Our Learning Tracks / Topics
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TRACKS.map((track) => {
              const Icon = track.icon;
              return (
                <div
                  key={track.title}
                  className="flex flex-col items-center rounded-2xl bg-white p-7 text-center shadow-sm"
                >
                  <Icon size={40} strokeWidth={1.4} className="mb-5 text-primary" />
                  <h3 className="mb-3 text-base font-bold text-foreground">{track.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{track.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ─────────────────────────────────────── */}
      <section
        className="relative bg-cover bg-center px-4 py-20 text-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-primary/80" aria-hidden />
        <div className="relative z-10 mx-auto max-w-2xl">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            Join Tradematt Global Trading Community Today
          </h2>
          <p className="mb-8 text-white/90">
            Grow your market knowledge with us and increase the chances of your trading success.
          </p>
          <a
            href="https://t.me/+TERbyPcZTAQxMWFk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-white px-8 py-3 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-white hover:text-primary"
          >
            JOIN OUR COMMUNITY
          </a>
        </div>
      </section>

      {/* ── Testimonials ────────────────────────────────────── */}
      <section className="bg-background px-4 py-16 md:py-20">
        <div className="container mx-auto">
          <div className="mb-10 flex items-center gap-3">
            <span className="section-line" />
            <h2 className="text-2xl font-bold text-foreground md:text-3xl">
              Our Clients –{" "}
              <span className="font-extrabold">Meet Our Trading Fam</span>
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="rounded-2xl bg-muted/60 p-6">
                <StarRow count={t.stars} />
                <p className="mb-5 text-sm leading-relaxed text-muted-foreground">"{t.text}"</p>
                <p className="text-sm font-bold text-foreground">{t.name}</p>
                {t.role && <p className="text-xs text-muted-foreground">{t.role}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceDetail;


