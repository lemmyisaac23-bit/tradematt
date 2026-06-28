import { Link } from "react-router-dom";
import { Target, Eye } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import heroImage from "@/assets/hero-trading.jpg";
import ctaImage from "@/assets/cta-trading.jpg";
import credibilityTeam from "@/assets/credibility-team.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ScrollToTop />

      {/* Hero */}
      <section className="relative min-h-[420px] px-4 pb-20 pt-32 md:min-h-[480px] md:pt-36">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-black/70" aria-hidden />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-8 h-1 w-12 rounded-full bg-orange" aria-hidden />
          <h1 className="mb-6 text-4xl font-bold text-white md:text-5xl lg:text-6xl">About us</h1>
          <p className="text-sm text-white/85">
            <Link to="/" className="hover:text-white hover:underline">
              Home
            </Link>
            <span className="mx-2 opacity-80">&gt;</span>
            <span>About</span>
          </p>
        </div>
      </section>

      {/* Know more + collage */}
      <section className="px-4 py-16 md:py-24">
        <div className="container mx-auto">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">Know More</p>
              <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl">About Tradematt</h2>
              <p className="mb-6 text-lg font-semibold text-foreground md:text-xl">
                Empowering Traders with Transparent, Real-Time Forex Solutions
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                At Tradematt, We Don&apos;t Just <strong className="font-semibold text-foreground">Meet Trading Standards</strong>{" "}
                — We Raise Them. With Transparent Strategies, Expert Education, And Accurate{" "}
                <strong className="font-semibold text-foreground">Real-Time Forex Signals</strong>, We Empower Traders To Grow
                With Confidence And Integrity.
              </p>

              <div className="mt-10 space-y-8">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-foreground/15">
                    <Target className="h-6 w-6 text-foreground" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="mb-2 font-bold text-foreground">Result-Oriented</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      From setup to execution, our experts deliver precise signals, smart strategies, and 24/7 support—so you
                      trade with clarity, not guesswork.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-foreground/15">
                    <Eye className="h-6 w-6 text-foreground" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="mb-2 font-bold text-foreground">Vision-Led Strategy</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      At Tradematt, we redefine trading with AI, copy trading, and expert guidance—empowering you to grow
                      with confidence
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 lg:min-h-[480px] lg:flex-row lg:items-stretch">
              <div className="flex flex-1 flex-col gap-4">
                <div className="overflow-hidden rounded-xl shadow-md">
                  <img
                    src={credibilityTeam}
                    alt="Trading team at work"
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                    width={600}
                    height={400}
                  />
                </div>
                <div className="overflow-hidden rounded-xl shadow-md">
                  <img
                    src={ctaImage}
                    alt="Trading on devices"
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                    width={600}
                    height={400}
                  />
                </div>
              </div>
              <div className="relative min-h-[300px] flex-1 overflow-hidden rounded-xl shadow-md lg:max-w-[46%] lg:min-h-0">
                <img
                  src={heroImage}
                  alt="Our team"
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                  width={600}
                  height={800}
                />
                <div className="absolute inset-x-0 bottom-0 bg-primary/90 px-5 py-5 text-center text-primary-foreground md:px-6 md:py-6">
                  <p className="text-base font-bold md:text-lg">A Team Of Passionate Professionals</p>
                  <p className="mt-2 text-sm text-primary-foreground/95 md:text-base">
                    We Trade. We Learn. We Grow — Together.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who we are + mission / vision */}
      <section className="bg-[#f5f5fa] px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-6 text-center text-3xl font-bold text-foreground md:text-4xl">Who are we?</h2>
          <p className="mx-auto mb-14 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground md:text-base">
            Tradematt is a <strong className="font-semibold text-foreground">results-focused forex trading platform</strong>{" "}
            built on transparency, integrity, and performance. We empower traders of all levels with real-time forex
            signals, expert-led education, and AI-powered tools. Whether you&apos;re learning, growing, or scaling—Tradematt
            is here to guide your trading journey with{" "}
            <strong className="font-semibold text-foreground">clarity and confidence.</strong>
          </p>

          <div className="grid gap-8 md:grid-cols-2">
            <article className="rounded-2xl bg-card p-8 text-center shadow-md md:p-10">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border-2 border-foreground/15">
                <Target className="h-7 w-7 text-foreground" strokeWidth={1.5} />
              </div>
              <h3 className="mb-4 text-xl font-bold text-foreground">Our Mission</h3>
              <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                We&apos;re here to empower traders at every level with expert-backed tools, clear strategies, and real-time
                support. Our mission is to build confident, consistent traders through education, mentorship, and accurate
                forex signals.
              </p>
            </article>
            <article className="rounded-2xl bg-card p-8 text-center shadow-md md:p-10">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border-2 border-foreground/15">
                <Eye className="h-7 w-7 text-foreground" strokeWidth={1.5} />
              </div>
              <h3 className="mb-4 text-xl font-bold text-foreground">Our Vision</h3>
              <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                To revolutionize forex trading by making it simple, smart, and sustainable. Through accurate signals,
                ethical guidance, and AI-led education, we aim to build lifelong trust and consistent growth for traders
                across the globe.
              </p>
            </article>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;

