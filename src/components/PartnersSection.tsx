import { cn } from "@/lib/utils";
import vtLogo from "@/assets/partners/vt-markets.jpg";
import vantageLogo from "@/assets/partners/vantage.svg";
import godoLogo from "@/assets/partners/godo.svg";
import icLogo from "@/assets/partners/ic-markets.png";
import adssLogo from "@/assets/partners/adss.svg";

const partners: { name: string; logo: string; href: string; className?: string }[] = [
  { name: "VT Markets", logo: vtLogo, href: "https://www.vtmarkets.com/" },
  { name: "Vantage", logo: vantageLogo, href: "https://www.vantagemarkets.com/" },
  { name: "GoDo Capital Markets", logo: godoLogo, href: "https://www.godocm.com/" },
  { name: "IC Markets", logo: icLogo, href: "https://www.icmarkets.com/" },
  { name: "ADSS", logo: adssLogo, href: "https://www.adss.com/" },
];

const PartnersSection = () => {
  return (
    <section id="partners" className="scroll-mt-24 bg-background px-4 py-20">
      <div className="container mx-auto">
        <div className="mb-12 flex items-center gap-3">
          <span className="section-line" />
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            <span className="text-primary font-light">Our</span> <strong>Partners</strong>
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:flex md:flex-wrap md:items-center md:justify-center md:gap-x-16 md:gap-y-12">
          {partners.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[60px] items-center justify-center transition-opacity hover:opacity-80"
              aria-label={p.name}
            >
              <img
                src={p.logo}
                alt=""
                className={cn("h-auto max-h-16 w-auto max-w-[140px] object-contain sm:max-h-20 sm:max-w-[180px] md:max-h-28 md:max-w-[260px]", p.className)}
                loading="lazy"
                width={260}
                height={112}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
