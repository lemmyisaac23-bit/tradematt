import * as React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ctaImage from "@/assets/cta-trading.jpg";

/* ─── SVG brand icons ──────────────────────────────────────────── */
function TelegramIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.17 13.447l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.978.112z" />
    </svg>
  );
}

function WhatsAppIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const Contact = () => {
  const formRef = React.useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const name    = (f.elements.namedItem("name")    as HTMLInputElement).value.trim();
    const phone   = (f.elements.namedItem("phone")   as HTMLInputElement).value.trim();
    const email   = (f.elements.namedItem("email")   as HTMLInputElement).value.trim();
    const message = (f.elements.namedItem("message") as HTMLTextAreaElement).value.trim();
    const subject = encodeURIComponent(`Contact Enquiry from ${name}`);
    const body    = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:support@tradematt.com?subject=${subject}&body=${body}`;
    formRef.current?.reset();
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ScrollToTop />

      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="relative min-h-[340px] px-4 pb-16 pt-32 md:min-h-[380px] md:pt-36">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${ctaImage})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-black/60" aria-hidden />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl">Contact us</h1>
          <p className="text-sm text-white/80">
            <Link to="/" className="hover:text-white hover:underline">Home</Link>
            <span className="mx-2">&gt;</span>
            <span>Contact</span>
          </p>
        </div>
      </section>

      {/* ── Form + Map ────────────────────────────────────── */}
      <section className="bg-background px-4 py-16 md:py-20">
        <div className="container mx-auto max-w-5xl">
          <div className="mb-12 text-center">
          <h2 className="mb-4 text-2xl font-bold text-foreground md:text-4xl">
            Connect With Us Today — And Trade With Clarity, Not Confusion.
          </h2>
            <p className="mx-auto max-w-xl text-sm text-muted-foreground">
              Have questions or ready to take the next step? We're here to guide you with real-time support, expert insights, and personalised forex solutions.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Form */}
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm md:p-8"
            >
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Name</label>
                <input
                  name="name"
                  type="text"
                  placeholder="Name"
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Phone</label>
                <input
                  name="phone"
                  type="tel"
                  placeholder="Phone"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Email</label>
                <input
                  name="email"
                  type="email"
                  placeholder="Email"
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Message</label>
                <textarea
                  name="message"
                  placeholder="Message"
                  rows={5}
                  required
                  className="w-full resize-y rounded-lg border border-border bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
              >
                Send
              </button>
            </form>

            {/* Map */}
            <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
              <iframe
                title="Tradematt Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.9063386635876!2d-0.14229492310641055!3d51.51251071013453!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604d52b8c3a55%3A0x4e4c4cb5b2e55f52!2s207%20Regent%20St%2C%20London%20W1B%203HH%2C%20UK!5e0!3m2!1sen!2suk!4v1700000000000"
                width="100%"
                height="100%"
                style={{ minHeight: "400px", border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact Info Cards ────────────────────────────── */}
      <section className="bg-muted/50 px-4 py-16">
        <div className="container mx-auto max-w-4xl">
          <div className="grid gap-6 sm:grid-cols-3">
            {/* Email */}
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-primary text-primary">
                <Mail size={24} strokeWidth={1.5} />
              </div>
              <h3 className="font-bold text-foreground">Mail Us</h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <a href="mailto:info@tradematt.com" className="block hover:text-primary transition-colors">
                  info@tradematt.com
                </a>
                <a href="mailto:support@tradematt.com" className="block hover:text-primary transition-colors">
                  support@tradematt.com
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#25d366] text-[#25d366]">
                <WhatsAppIcon size={24} />
              </div>
              <h3 className="font-bold text-foreground">WhatsApp</h3>
              <a
                href="https://wa.me/447782206891"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground transition-colors hover:text-[#25d366]"
              >
                +44 7782 206891
              </a>
            </div>

            {/* Telegram */}
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#229ed9] text-[#229ed9]">
                <TelegramIcon size={24} />
              </div>
              <h3 className="font-bold text-foreground">Telegram</h3>
              <a
                href="https://t.me/+TERbyPcZTAQxMWFk"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground transition-colors hover:text-[#229ed9]"
              >
                Join Our Channel
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ────────────────────────────────────── */}
      <section
        className="relative bg-cover bg-center px-4 py-20 text-center"
        style={{ backgroundImage: `url(${ctaImage})` }}
      >
        <div className="absolute inset-0 bg-primary/85" aria-hidden />
        <div className="relative z-10 mx-auto max-w-2xl">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            Are you ready to take our service?
          </h2>
          <p className="mb-8 text-sm text-white/85 md:text-base">
            Tradematt is ready to deliver top-tier trading services designed for real results and long-term growth.
            Get the best trading experience — reliable, transparent, and profit-focused.
          </p>
          <a
            href="https://wa.me/447782206891"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-white px-10 py-3 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-white hover:text-primary"
          >
            <Send size={16} />
            CONTACT US
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
