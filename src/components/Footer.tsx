import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Facebook, Instagram, Twitter } from "lucide-react";
import { TrademattLogo } from "@/components/TrademattLogo";
import { cn } from "@/lib/utils";

const arrow = <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-lime" aria-hidden />;

function FooterLink({
  href,
  children,
  highlight,
}: {
  href: string;
  children: ReactNode;
  highlight?: boolean;
}) {
  const isRouter = href.startsWith("/") && !href.startsWith("//") && !href.includes("mailto");
  const className = cn(
    "flex items-center gap-2 text-sm transition-colors",
    highlight ? "font-medium text-pink-400 hover:text-pink-300" : "text-primary-foreground/85 hover:text-primary-foreground",
  );
  if (isRouter) {
    return (
      <Link to={href} className={className}>
        {arrow}
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {arrow}
      {children}
    </a>
  );
}

const Footer = () => {
  const { pathname } = useLocation();
  const homeHighlight = pathname === "/";
  const packagesHighlight = pathname === "/packages";
  const aboutHighlight = pathname === "/about";

  return (
    <footer className="gradient-dark px-4 pb-0 pt-16">
      <div className="container mx-auto">
        <div className="mb-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="mb-4 text-primary-foreground">
              <TrademattLogo className="text-xl" />
            </div>
            <p className="text-sm leading-relaxed text-primary-foreground/70">
              We blend market intelligence with real-time strategies to help traders make confident decisions.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                aria-label="Facebook"
              >
                <Facebook size={20} strokeWidth={1.75} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                aria-label="X"
              >
                <Twitter size={20} strokeWidth={1.75} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                aria-label="Instagram"
              >
                <Instagram size={20} strokeWidth={1.75} />
              </a>
              <a
                href="https://wa.me/447782206891"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                aria-label="WhatsApp"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-primary-foreground">Our Company</h4>
            <ul className="space-y-3">
              <li>
                <FooterLink href="/" highlight={homeHighlight}>
                  Home
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/#blog">Blog</FooterLink>
              </li>
              <li>
                <FooterLink href="/about" highlight={aboutHighlight}>
                  About
                </FooterLink>
              </li>
              <li>
                <FooterLink href="mailto:support@tradematt.com">Contact Us</FooterLink>
              </li>
              <li>
                <FooterLink href="/packages" highlight={packagesHighlight}>
                  Packages
                </FooterLink>
              </li>
              <li>
                <FooterLink href="/privacy-policy">Privacy Policy</FooterLink>
              </li>
              <li>
                <FooterLink href="/terms-conditions">Terms & Condition</FooterLink>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-primary-foreground">Let&apos;s Connect</h4>
            <div className="space-y-2 text-sm text-primary-foreground/90">
              <a href="mailto:support@tradematt.com" className="block break-all hover:text-primary-foreground hover:underline">
                support@tradematt.com
              </a>
              <a href="mailto:info@tradematt.com" className="block break-all hover:text-primary-foreground hover:underline">
                info@tradematt.com
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-black/20 bg-black py-4">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 sm:flex-row">
          <div className="flex gap-4 text-primary-foreground/70">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Facebook size={18} strokeWidth={1.5} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="X">
              <Twitter size={18} strokeWidth={1.5} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram size={18} strokeWidth={1.5} />
            </a>
          </div>
          <p className="text-center text-xs text-primary-foreground/50 sm:text-sm">
            @ Copyright 2026 by Tradematt Global
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;



