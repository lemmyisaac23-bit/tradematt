const HeroSection = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black pt-28">
      <div className="hero-grid absolute inset-0" aria-hidden />

      <div className="container relative z-10 mx-auto flex min-h-[calc(100vh-7rem)] flex-col justify-center px-4 pb-24 pt-10 md:px-8 lg:px-12">
        <h1 className="max-w-6xl text-[clamp(2.25rem,6vw,5.5rem)] font-black uppercase leading-[1.05] tracking-tight text-white">
          The AI That <span className="text-lime">Trades</span> <span className="text-lime">For You</span> While You
          Sleep.
        </h1>

        <p className="mt-10 max-w-3xl text-base font-normal leading-relaxed text-zinc-400 md:text-lg lg:text-xl">
          Tradematt ai scans <span className="font-semibold text-lime">200+ markets</span> every second, executes with{" "}
          <span className="font-semibold text-lime">sub-50ms latency</span>, and runs four institutional strategies in
          parallel — so you don&apos;t have to lift a finger.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
