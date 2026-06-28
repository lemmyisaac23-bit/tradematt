import ctaImage from "@/assets/cta-trading.jpg";

const CTASection = ({ dark = false }: { dark?: boolean }) => {
  if (dark) {
    return (
      <section className="relative overflow-hidden border-y border-white/10 bg-black px-4 py-24">
        <div className="hero-grid absolute inset-0 opacity-60" aria-hidden />
        <div className="relative z-10 container mx-auto text-center">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            Struggling in Forex? Join a <span className="text-lime">Trusted Trading Community</span>
          </h2>
          <p className="mx-auto mb-8 max-w-3xl text-sm leading-relaxed text-zinc-400">
            Join Tradematt Global Trading Community today and get real-time signals, expert mentorship, and support to
            trade smart, reduce losses, and grow faster.
          </p>
          <a
            href="https://t.me/+TERbyPcZTAQxMWFk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-lime px-10 py-4 text-sm font-semibold text-black transition-opacity hover:opacity-90"
          >
            JOIN OUR COMMUNITY
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden px-4 py-24">
      <img
        src={ctaImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
        width={1920}
        height={600}
      />
      <div className="absolute inset-0 bg-primary/80" />
      <div className="relative z-10 container mx-auto text-center">
        <h2 className="mb-4 text-3xl font-bold text-primary-foreground md:text-4xl">
          Struggling in Forex? Join a Trusted Trading Community
        </h2>
        <p className="mx-auto mb-8 max-w-3xl text-sm leading-relaxed text-primary-foreground/80">
          Join Tradematt Global Trading Community today and get real-time signals, expert mentorship, and support to
          trade smart, reduce losses, and grow faster.
        </p>
        <a
          href="https://t.me/+TERbyPcZTAQxMWFk"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full bg-card px-10 py-4 text-sm font-semibold text-foreground transition-shadow hover:shadow-xl"
        >
          JOIN OUR COMMUNITY
        </a>
      </div>
    </section>
  );
};

export default CTASection;
