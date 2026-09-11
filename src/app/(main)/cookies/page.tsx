import { Metadata } from "next";
import { LegalPageLayout } from "@/components/new/LegalPageLayout";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How graphikardia.com uses cookies and browser storage. This site sets no advertising or analytics cookies and does not track visitors.",
  alternates: {
    canonical: "https://graphikardia.com/cookies",
  },
};

export default function CookiePolicy() {
  return (
    <LegalPageLayout pageTitle="Cookie Policy" path="/cookies" lastUpdated="September 10, 2026">
      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">1. Do we use cookies?</h2>
      <p className="leading-relaxed mb-6">
        graphikardia.com does not set advertising cookies, analytics cookies, or any other tracking
        cookies. We do not profile visitors, and we do not build advertising audiences from visits to
        this site.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">2. Local storage</h2>
      <p className="leading-relaxed mb-6">
        When you acknowledge the cookie notice on this site, we store a single value in your
        browser&apos;s local storage ({" "}
        <code className="text-fg">graphikardia-cookie-acknowledged</code>) so the notice does not
        reappear on every visit. Nothing from this storage is transmitted to us or to any third party.
        You can clear it at any time through your browser&apos;s settings, which will cause the notice to
        show again.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">3. Third-party services</h2>
      <p className="leading-relaxed mb-6">
        This website serves its own fonts and scripts from its own domain, so browsing this site does
        not call external advertising, analytics, or font providers. Links to external platforms such as
        Instagram, LinkedIn, and Facebook are governed by those platforms&apos; own cookie and privacy
        policies.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">4. Managing cookies in your browser</h2>
      <p className="leading-relaxed mb-6">
        Your browser lets you view, block, or delete cookies and site data from any website. Because we
        set no tracking cookies, nothing behavioral on this site depends on them. Consult your
        browser&apos;s help documentation for instructions.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">5. Updates</h2>
      <p className="leading-relaxed mb-6">
        If our use of cookies or browser storage ever changes, this policy will be updated with a new
        &quot;Last Updated&quot; date.
      </p>
    </LegalPageLayout>
  );
}