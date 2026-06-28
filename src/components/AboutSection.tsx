import { Link } from "react-router-dom";
import { Shield, CloudDownload, ArrowRight } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 px-4 bg-background scroll-mt-24">
      <div className="container mx-auto max-w-3xl">
        <div>
          <p className="text-primary font-semibold text-sm mb-3">About Tradematt</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-6">
            Where Confident Traders<br />Start Their Journey
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-8">
            More than just trading, <strong className="text-foreground">Tradematt is a full ecosystem</strong> to help you start easy, trade smart and grow steadily — all you need is the drive to win.
          </p>

          <div className="mb-8 space-y-6">
            <div className="flex gap-3">
              <Shield className="mt-1 shrink-0 text-primary" size={22} strokeWidth={1.75} />
              <div>
                <h3 className="mb-1 font-bold text-foreground">What We Offer</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Tradematt ai scans 200+ markets every second, executes with sub-50ms latency, and runs four
                  institutional strategies in parallel — so you don&apos;t have to lift a finger.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CloudDownload className="mt-1 shrink-0 text-primary" size={22} strokeWidth={1.75} />
              <div>
                <h3 className="mb-1 font-bold text-foreground">Get Access</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Become part of a global network of traders who use Tradematt&apos;s performance-based strategies, live
                  market signals, and transparent risk control. Whether you&apos;re a beginner or scaling up, you have a
                  trusted brand supporting you along the way.
                </p>
              </div>
            </div>
          </div>

          <Link
            to="/about"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Know More About US <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
