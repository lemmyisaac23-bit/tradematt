import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { TrademattLogo } from "@/components/TrademattLogo";

const navItems: { label: string; to: string }[] = [
  { label: "Home", to: "/" },
  { label: "Our Partners", to: "/partners" },
  { label: "Contact", to: "/contact" },
];

function useNavActive(to: string, pathname: string, hash: string) {
  if (to === "/") return pathname === "/" && (hash === "" || hash === "#");
  if (to === "/packages") return pathname === "/packages";
  if (to === "/about") return pathname === "/about";
  if (to === "/contact") return pathname === "/contact";
  if (to.startsWith("/#")) return pathname === "/" && hash === to.slice(1);
  return false;
}

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const onDarkHero =
    pathname === "/" || pathname === "/packages" || pathname === "/about" || pathname === "/partners" || pathname === "/contact";
  const isHome = pathname === "/";

  const linkBase =
    "text-sm font-medium transition-colors relative inline-flex flex-col items-center pt-1 pb-2 after:absolute after:bottom-0 after:left-1/2 after:h-1 after:w-[calc(100%-4px)] after:-translate-x-1/2 after:rounded-sm after:content-['']";

  return (
    <nav
      className={cn(
        "left-0 right-0 top-0 z-50",
        onDarkHero ? "absolute bg-transparent" : "sticky border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80",
      )}
    >
      <div className="container mx-auto flex items-center justify-between px-4 py-5 md:py-6">
        <Link to="/" className={cn("shrink-0", onDarkHero ? "text-primary-foreground" : "text-foreground")}>
          <TrademattLogo />
        </Link>

        <div className="hidden items-center gap-7 md:flex lg:gap-9">
          {navItems.map((item) => {
            const active = useNavActive(item.to, pathname, hash);
            const linkClass = cn(
              linkBase,
              onDarkHero
                ? "text-primary-foreground/95 hover:text-primary-foreground"
                : "text-foreground/90 hover:text-foreground",
              active ? (isHome ? "after:bg-lime" : "after:bg-orange") : "after:bg-transparent",
            );
            if (item.to.startsWith("/#")) {
              return (
                <a key={item.label} href={item.to} className={linkClass}>
                  {item.label}
                </a>
              );
            }
            return (
              <Link key={item.label} to={item.to} className={linkClass}>
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            className={cn(
              "transition-colors hover:text-orange",
              onDarkHero && isHome && "hover:text-lime",
              onDarkHero && !isHome && "text-primary-foreground",
              !onDarkHero && "text-foreground hover:text-primary",
            )}
            aria-label="Search"
          >
            <Search size={18} strokeWidth={2} />
          </button>
        </div>

        <button
          type="button"
          className={cn("md:hidden", onDarkHero ? "text-primary-foreground" : "text-foreground")}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          className={cn(
            "border-t px-4 pb-6 pt-2 md:hidden",
            onDarkHero ? "border-white/10 bg-black/30 backdrop-blur-sm" : "border-border bg-background",
          )}
        >
          {navItems.map((item) => {
            const active = useNavActive(item.to, pathname, hash);
            const mobileClass = cn(
              "block border-b-4 border-transparent py-3 text-sm font-medium",
              onDarkHero ? "text-primary-foreground" : "text-foreground",
              active && (isHome ? "border-lime" : "border-orange"),
            );
            if (item.to.startsWith("/#")) {
              return (
                <a key={item.label} href={item.to} className={mobileClass} onClick={() => setMobileOpen(false)}>
                  {item.label}
                </a>
              );
            }
            return (
              <Link key={item.label} to={item.to} className={mobileClass} onClick={() => setMobileOpen(false)}>
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            className={cn(
              "mt-4 flex items-center gap-2 text-sm font-medium",
              onDarkHero ? "text-primary-foreground" : "text-foreground",
            )}
            aria-label="Search"
          >
            <Search size={18} />
            Search
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

