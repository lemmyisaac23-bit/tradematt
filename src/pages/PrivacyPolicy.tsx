import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ctaImage from "@/assets/cta-trading.jpg";

const sections = [
  {
    title: "1. Introduction",
    body: `Welcome to Tradematt ("we", "our", or "us"). We are committed to protecting and respecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services, including forex signals, copy trading, account management, bot trading, and educational resources.

Please read this policy carefully. If you disagree with its terms, please discontinue your use of our platform. By accessing or using Tradematt, you consent to the collection and use of information in accordance with this policy.`,
  },
  {
    title: "2. Information We Collect",
    body: `We may collect the following types of information:

Personal Identification Information: When you register, subscribe, or contact us, we collect your name, email address, phone number, and any other details you voluntarily provide.

Usage Data: We automatically collect information about how you interact with our website, including your IP address, browser type, pages visited, time spent on pages, and referring URLs. This helps us understand user behaviour and improve our platform.

Communication Data: When you contact us via email, WhatsApp, Telegram, or our contact form, we retain records of that correspondence including the content of messages.

Payment Information: If you subscribe to a paid plan, payment details are processed securely through third-party payment processors. We do not store your full card details on our servers.

Cookies and Tracking Data: We use cookies and similar tracking technologies to enhance your experience. You can control cookie settings through your browser preferences.`,
  },
  {
    title: "3. How We Use Your Information",
    body: `We use the information we collect for the following purposes:

- To provide, operate, and maintain our services and platform
- To process transactions and send related information including confirmations and receipts
- To send you trading signals, market updates, and service notifications you have subscribed to
- To respond to your enquiries, comments, and support requests
- To send marketing and promotional communications where you have opted in to receive them
- To monitor and analyse usage patterns to improve our website and services
- To detect, prevent, and address technical issues, fraud, or security incidents
- To comply with legal obligations and enforce our terms and agreements

We will never sell your personal information to third parties. We only share data with trusted service providers who assist us in operating our platform, and they are bound by strict confidentiality obligations.`,
  },
  {
    title: "4. Data Retention",
    body: `We retain your personal data only for as long as necessary to fulfil the purposes outlined in this Privacy Policy, unless a longer retention period is required by law. Specifically:

Account and subscription data is retained for the duration of your active subscription and for a reasonable period thereafter to resolve any disputes or queries.

Communication records are retained for up to three years from the date of the last communication.

Anonymised and aggregated data may be retained indefinitely for analytical and statistical purposes, as it cannot be used to identify any individual.

If you request deletion of your personal data, we will action this request within 30 days, subject to any legal obligations that require us to retain certain information.`,
  },
  {
    title: "5. Data Security",
    body: `We take the security of your personal information seriously and implement a range of technical and organisational measures to protect it against unauthorised access, alteration, disclosure, or destruction.

These measures include encrypted data transmission using SSL/TLS protocols, access controls limiting who within our organisation can view your data, regular security assessments of our systems and processes, and secure storage of all personal data on protected servers.

However, please be aware that no method of transmission over the internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security. You share information with us at your own risk.`,
  },
  {
    title: "6. Third-Party Services",
    body: `Our website may contain links to third-party websites, and we may integrate third-party services such as payment processors, analytics providers, and communication platforms including Telegram and WhatsApp. This Privacy Policy applies only to our platform and services.

We encourage you to review the privacy policies of any third-party services you access through our platform. We are not responsible for the privacy practices or content of those external services.

Third-party service providers we use may include, but are not limited to, analytics platforms, email delivery services, cloud hosting providers, and customer support tools. All such providers are selected based on their commitment to data protection standards.`,
  },
  {
    title: "7. Your Rights",
    body: `Depending on your location, you may have the following rights regarding your personal data:

Right of Access: You have the right to request a copy of the personal data we hold about you.

Right to Rectification: You may request that we correct any inaccurate or incomplete personal data we hold about you.

Right to Erasure: You may request that we delete your personal data, subject to certain legal obligations.

Right to Restrict Processing: You may ask us to limit how we use your personal data in certain circumstances.

Right to Data Portability: You may request a copy of your data in a structured, machine-readable format.

Right to Object: You have the right to object to the processing of your personal data for direct marketing purposes.

To exercise any of these rights, please contact us at support@tradematt.com. We will respond to all legitimate requests within 30 days.`,
  },
  {
    title: "8. Children's Privacy",
    body: `Tradematt's services are not intended for individuals under the age of 18. We do not knowingly collect or solicit personal information from minors. If we become aware that we have inadvertently collected personal data from a child under 18 without appropriate parental consent, we will take steps to delete that information as soon as possible.

If you believe we may have collected information from or about a child under 18, please contact us immediately at support@tradematt.com.`,
  },
  {
    title: "9. Changes to This Policy",
    body: `We reserve the right to update or modify this Privacy Policy at any time. When we make material changes, we will notify you by updating the date at the top of this policy and, where appropriate, by sending you an email notification.

We encourage you to review this Privacy Policy periodically to stay informed about how we are protecting your information. Your continued use of our platform after any changes constitutes your acceptance of the revised policy.`,
  },
  {
    title: "10. Contact Us",
    body: `If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please do not hesitate to contact us:

Email: support@tradematt.com
WhatsApp: +44 7782 206891
Telegram: https://t.me/+TERbyPcZTAQxMWFk
Address: 3, 207 Regent St., London W1B 3HH, UK

We are committed to resolving any privacy concerns promptly and transparently.`,
  },
];

const PrivacyPolicy = () => (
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
        <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl">Privacy Policy</h1>
        <p className="text-sm text-white/75">
          <Link to="/" className="hover:text-white hover:underline">Home</Link>
          <span className="mx-2">&gt;</span>
          <span>Privacy Policy</span>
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

export default PrivacyPolicy;
