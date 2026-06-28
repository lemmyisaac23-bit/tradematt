import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ctaImage from "@/assets/cta-trading.jpg";

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: `By accessing or using the Tradematt website and any of its associated services — including but not limited to forex signals, copy trading, bot trading, account management, and educational content — you agree to be bound by these Terms and Conditions in full.

If you do not agree with any part of these terms, you must not use our platform or services. These Terms and Conditions apply to all users of the platform, including visitors, registered members, and paying subscribers. We reserve the right to update or modify these terms at any time, and your continued use of our services constitutes acceptance of any revised terms.`,
  },
  {
    title: "2. Description of Services",
    body: `Tradematt provides a range of forex and financial trading-related services, including:

Forex Signals: Real-time trading signals delivered via WhatsApp and Telegram, including entry points, stop-loss levels, and take-profit targets based on technical and fundamental market analysis.

Copy Trading: A platform feature allowing users to automatically mirror the trades of experienced, vetted traders in their own broker accounts.

Bot Trading: AI-powered automated trading systems that execute trades on behalf of users based on pre-programmed strategies and risk parameters.

Account Management: A fully managed trading service where a professional trader manages a client's broker account under agreed terms and risk guidelines.

Finance Education: Structured learning resources, modules, and live sessions designed to teach users how to trade financial markets.

All services are provided for informational and educational purposes. Trading results mentioned on our platform are illustrative and not guaranteed. Past performance is not indicative of future results.`,
  },
  {
    title: "3. Risk Disclaimer",
    body: `Forex and financial markets trading involves significant risk of loss. Trading on margin carries a high level of risk and may not be suitable for all investors. The high degree of leverage available in forex trading can work both for and against you. Before deciding to trade, you should carefully consider your investment objectives, level of experience, and risk appetite.

Tradematt does not provide regulated financial advice. Nothing on our platform should be construed as a personal recommendation to buy, sell, or hold any financial instrument. All trading signals, analysis, and strategies are provided for educational and informational purposes only.

You acknowledge that you trade entirely at your own risk. Tradematt, its directors, employees, and affiliates accept no liability for any financial losses incurred as a result of using our services or acting upon information provided on our platform.

You should seek independent financial advice from a qualified professional before making any investment decisions.`,
  },
  {
    title: "4. User Accounts and Registration",
    body: `To access certain features of our platform, you may be required to register for an account. You agree to provide accurate, current, and complete information during registration and to keep your account details up to date.

You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must notify us immediately if you suspect any unauthorised use of your account or any other security breach.

Tradematt reserves the right to suspend or terminate your account at its sole discretion if we believe you have violated these Terms and Conditions, engaged in fraudulent activity, or misused our services in any way.

You must be at least 18 years of age to register for an account and use our services. By creating an account, you confirm that you meet this age requirement.`,
  },
  {
    title: "5. Subscriptions and Payments",
    body: `Access to certain Tradematt services requires a paid subscription. By subscribing, you agree to pay the applicable fees as displayed on our pricing page at the time of purchase.

All subscription fees are charged in advance on a monthly basis unless stated otherwise. Prices are subject to change, and we will provide reasonable notice of any price changes before they take effect.

Payments are processed securely through third-party payment processors. We do not store your payment card details. By providing payment information, you represent that you are authorised to use that payment method.

Subscriptions will automatically renew at the end of each billing period unless you cancel before the renewal date. You may cancel your subscription at any time through your account settings or by contacting us at support@tradematt.com.

Refund Policy: Due to the nature of our digital services and the immediate delivery of trading signals and content, we operate a no-refund policy once a subscription period has commenced. However, we assess each case individually and encourage you to contact us if you have concerns.`,
  },
  {
    title: "6. Intellectual Property",
    body: `All content on the Tradematt platform — including but not limited to text, graphics, logos, icons, images, audio clips, data compilations, software, and the overall design and layout of the website — is the exclusive property of Tradematt and is protected by applicable intellectual property laws.

You are granted a limited, non-exclusive, non-transferable licence to access and use our content solely for your personal, non-commercial purposes in connection with our services.

You must not copy, reproduce, distribute, publish, display, perform, modify, create derivative works from, or exploit any content from our platform without our prior written consent. Any unauthorised use of our intellectual property may result in legal action.

Trading signals, strategies, and educational materials provided by Tradematt are proprietary and confidential. You agree not to share, resell, or redistribute our signals or content to any third party.`,
  },
  {
    title: "7. Prohibited Conduct",
    body: `By using our platform, you agree not to engage in any of the following prohibited activities:

- Using our services for any unlawful purpose or in violation of any applicable law or regulation
- Sharing your account credentials or allowing others to access our paid content through your account
- Reproducing, distributing, or reselling our signals, content, or materials without authorisation
- Attempting to gain unauthorised access to any part of our platform or systems
- Engaging in any activity that disrupts or interferes with the operation of our platform
- Using automated tools to scrape, harvest, or extract data from our website without permission
- Impersonating any person or entity, or misrepresenting your affiliation with any person or entity
- Posting or transmitting any harmful, offensive, or illegal content through our communication channels

Violation of any of these prohibitions may result in immediate termination of your account and access to our services, and may be reported to relevant authorities where appropriate.`,
  },
  {
    title: "8. Limitation of Liability",
    body: `To the maximum extent permitted by applicable law, Tradematt and its directors, employees, partners, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages — including but not limited to loss of profits, loss of data, loss of trading capital, or business interruption — arising from your use of or inability to use our services.

Our total liability to you for any claims arising from your use of our services shall not exceed the total amount paid by you to Tradematt in the three months preceding the event giving rise to the claim.

We make no warranties or representations, expressed or implied, regarding the accuracy, completeness, or fitness for purpose of any content, signals, or strategies provided on our platform. All services are provided on an "as is" and "as available" basis.`,
  },
  {
    title: "9. Third-Party Links and Services",
    body: `Our platform may contain links to third-party websites and services, including broker platforms, payment processors, and communication tools such as Telegram and WhatsApp. These links are provided for your convenience only.

Tradematt has no control over the content, privacy practices, or terms of third-party websites. We do not endorse or make any representations about third-party sites. Your use of third-party services is entirely at your own risk and subject to their respective terms and conditions.

We strongly recommend that you review the terms and privacy policies of any third-party services you access through our platform.`,
  },
  {
    title: "10. Governing Law and Dispute Resolution",
    body: `These Terms and Conditions shall be governed by and construed in accordance with the laws of England and Wales. Any disputes arising from or in connection with these terms shall be subject to the exclusive jurisdiction of the courts of England and Wales.

We encourage you to contact us first at support@tradematt.com to attempt to resolve any dispute informally before pursuing formal legal action. We are committed to resolving all disputes fairly and promptly.

If a dispute cannot be resolved informally, both parties agree to attempt mediation before initiating court proceedings.`,
  },
  {
    title: "11. Changes to These Terms",
    body: `Tradematt reserves the right to revise these Terms and Conditions at any time. We will notify users of any material changes by updating the date at the top of this page and, where appropriate, by sending an email notification to registered users.

Your continued use of our platform and services after any changes to these terms constitutes your acceptance of the updated Terms and Conditions. We encourage you to review these terms periodically.`,
  },
  {
    title: "12. Contact Information",
    body: `If you have any questions about these Terms and Conditions or wish to raise a concern, please contact us through any of the following channels:

Email: support@tradematt.com
WhatsApp: +44 7782 206891
Telegram: https://t.me/+TERbyPcZTAQxMWFk
Address: 3, 207 Regent St., London W1B 3HH, UK

We aim to respond to all enquiries within 2 business days.`,
  },
];

const TermsConditions = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <ScrollToTop />

    {/* Hero */}
    <section className="relative min-h-[300px] px-4 pb-14 pt-32 md:pt-36">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${ctaImage})` }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-black/65" aria-hidden />
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl">Terms & Conditions</h1>
        <p className="text-sm text-white/75">
          <Link to="/" className="hover:text-white hover:underline">Home</Link>
          <span className="mx-2">&gt;</span>
          <span>Terms & Conditions</span>
        </p>
      </div>
    </section>

    {/* Content */}
    <section className="px-4 py-16 md:py-20">
      <div className="container mx-auto max-w-3xl">
        <p className="mb-10 text-sm text-muted-foreground">
          <strong>Last updated:</strong> April 2026
        </p>
        <div className="space-y-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="mb-4 text-xl font-bold text-foreground">{s.title}</h2>
              {s.body.split("\n\n").map((para, i) => (
                <p key={i} className="mb-3 text-sm leading-relaxed text-muted-foreground last:mb-0">
                  {para}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>

    <Footer />
  </div>
);

export default TermsConditions;
