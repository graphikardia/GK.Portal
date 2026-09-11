import { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/new/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Graphikardia collects, uses, and protects your personal data under the Information Technology Act 2000 and the Digital Personal Data Protection Act 2023 (India).",
  alternates: {
    canonical: "https://graphikardia.com/privacy",
  },
};

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      pageTitle="Privacy Policy"
      path="/privacy"
      lastUpdated="September 10, 2026"
    >
      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">1. Who we are</h2>
      <p className="leading-relaxed mb-6">
        Graphikardia Branding &amp; Digital Marketing Agency (&quot;Graphikardia&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is a web
        design and digital marketing studio based in Bangalore, Karnataka, India. We are the controller
        of the personal data described in this policy. You can contact us at hello@graphikardia.com or
        +91 7975594203.
      </p>
      <p className="leading-relaxed mb-6">
        This policy describes how we handle personal data when you visit graphikardia.com. It is
        drafted to be consistent with the Information Technology Act, 2000, the Information Technology
        (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information)
        Rules, 2011, and the Digital Personal Data Protection Act, 2023 (India).
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">2. What we collect</h2>
      <p className="leading-relaxed mb-4">We keep our data collection to the minimum needed to respond to an inquiry:</p>
      <ul className="list-disc pl-6 mb-6 space-y-2">
        <li><strong>Contact form.</strong> If you use the contact form, your name, email address, and the message you write are sent from your own device to hello@graphikardia.com by opening your email application. We do not operate a server-side contact form and do not store form submissions on this website.</li>
        <li><strong>Server logs.</strong> Like most websites, our hosting provider may record technical data such as IP address, browser type, and pages visited in standard server access logs.</li>
        <li><strong>Fonts and scripts.</strong> Fonts and scripts used by this website are served from our own domain. Browsing this site does not call external analytics, advertising, or font providers.</li>
      </ul>
      <p className="leading-relaxed mb-6">
        We do not collect sensitive personal data, do not set advertising or analytics cookies, do not
        sell personal data, and do not use personal data for automated decision-making that produces
        legal or similarly significant effects.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">3. How we use your data</h2>
      <p className="leading-relaxed mb-6">
        We use the details you send us for the single purpose of responding to your inquiry and, where
        you engage us, to discuss and deliver our services. Where required by law, our legal bases are
        your consent (for example, when you send an inquiry) and our legitimate interests in replying to
        you and operating our business.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">4. Cookies and similar technologies</h2>
      <p className="leading-relaxed mb-6">
        This website does not use advertising or analytics cookies and does not track visitors across
        websites. We use your browser&apos;s local storage only to remember that you have acknowledged our
        cookie notice. You can clear this at any time through your browser settings. See our{" "}
        <Link href="/cookies" className="text-fg underline underline-offset-2">Cookie Policy</Link>.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">5. Data security</h2>
      <p className="leading-relaxed mb-6">
        We apply reasonable technical and organisational measures appropriate to the small volume of
        personal data we handle, including this website being served over HTTPS. Because contact form
        messages are transmitted by your own email application, you can choose to share mobile numbers
        or other sensitive details directly with us rather than in a website form.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">6. Retention</h2>
      <p className="leading-relaxed mb-6">
        We keep inquiries only as long as needed to respond and, if you become a client, to perform and
        document our engagement and comply with legal obligations such as tax records. You can ask us at
        any time to delete correspondence we hold.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">7. Third-party links and processors</h2>
      <p className="leading-relaxed mb-6">
        Links to external sites such as Instagram, LinkedIn, and Facebook are governed by those
        platforms&apos; own privacy policies. We do not otherwise share your personal data with third parties
        except as required or permitted by law.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">8. Your rights</h2>
      <p className="leading-relaxed mb-6">
        Under Indian data protection law you have the right to access, correct, and update your personal
        data, to request its deletion, to withdraw consent at any time, and to lodge a complaint with the
        Data Protection Board of India or a competent court. To exercise any of these rights, email us at
        hello@graphikardia.com and we will respond without undue delay.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">9. Grievance contact</h2>
      <p className="leading-relaxed mb-6">
        Graphikardia has designated a Grievance Officer for privacy and data protection concerns.
        Write to the Grievance Officer at{" "}
        <a
          href="mailto:hello@graphikardia.com"
          className="text-fg underline underline-offset-2"
        >
          hello@graphikardia.com
        </a>{" "}
        (Graphikardia Branding &amp; Digital Marketing Agency, Bangalore, Karnataka, India). We will
        investigate and respond within 30 days of receipt.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">10. Changes to this policy</h2>
      <p className="leading-relaxed mb-6">
        We may update this policy as our practices or the law change. Material changes will be reflected
        on this page with a new &quot;Last Updated&quot; date.
      </p>
    </LegalPageLayout>
  );
}