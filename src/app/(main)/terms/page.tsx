import { Metadata } from "next";
import Link from "next/link";
import { LegalPageLayout } from "@/components/new/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "The terms that govern the use of graphikardia.com and engagement with Graphikardia's services, governed by the laws of Karnataka, India.",
  alternates: {
    canonical: "https://graphikardia.com/terms",
  },
};

export default function TermsConditions() {
  return (
    <LegalPageLayout pageTitle="Terms and Conditions" path="/terms" lastUpdated="September 10, 2026">
      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">1. Acceptance of these terms</h2>
      <p className="leading-relaxed mb-6">
        By accessing or using graphikardia.com (the &quot;Site&quot;) and, where applicable, engaging our
        services, you agree to be bound by these Terms and Conditions. If you do not agree, please do
        not use the Site. These terms also incorporate our{" "}
        <Link href="/privacy" className="text-fg underline underline-offset-2">Privacy Policy</Link>,{" "}
        <Link href="/cookies" className="text-fg underline underline-offset-2">Cookie Policy</Link>, and{" "}
        <Link href="/refund" className="text-fg underline underline-offset-2">Refund Policy</Link>.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">2. Our services</h2>
      <p className="leading-relaxed mb-6">
        Graphikardia provides web design and development, search engine optimization, performance
        marketing, and related digital services. A detailed scope, timeline, fees, and payment schedule
        for any engagement will be set out in a written proposal and, if accepted, a service agreement
        signed by both parties. Where a specific agreement exists, it prevails over these general terms
        to the extent of any conflict.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">3. Your responsibilities</h2>
      <p className="leading-relaxed mb-6">
        You agree to provide accurate information, the access needed to perform the work, and timely
        feedback and approvals. You are responsible for the content you provide and for ensuring that
        text, images, and other materials you supply do not infringe the rights of any third party.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">4. Intellectual property</h2>
      <p className="leading-relaxed mb-6">
        Unless otherwise agreed in writing, all material we create for a client (designs, code, copy, and
        deliverables paid for in full) becomes licensed for the client&apos;s use upon full payment.
        Materials we provide in proposals, such as audit reports and strategy documents, remain our
        property and may not be shared or republished without our written consent. Client-provided
        content remains the client&apos;s property.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">5. Payments and refunds</h2>
      <p className="leading-relaxed mb-6">
        Fees and payment milestones are defined in each proposal. Deposits and payments for completed
        milestones are generally non-refundable, as described in our{" "}
        <Link href="/refund" className="text-fg underline underline-offset-2">Refund Policy</Link>.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">6. No guarantees of results</h2>
      <p className="leading-relaxed mb-6">
        Search rankings and marketing outcomes depend on factors outside our control, including search
        engine algorithms and market conditions. Statements about possible outcomes are estimates and
        forward-looking; they are not guarantees of specific results, rankings, traffic, or revenue.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">7. Limitation of liability</h2>
      <p className="leading-relaxed mb-6">
        To the maximum extent permitted by law, Graphikardia will not be liable for indirect, incidental,
        special, or consequential damages, or for loss of profits, revenue, data, or goodwill arising
        from the use of the Site or our services. Our total liability for any claim relating to the Site
        is limited to the amount you paid us in the 12 months preceding the claim, or INR 10,000,
        whichever is lower. Nothing in these terms limits liability that cannot be limited by law.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">8. Indemnity</h2>
      <p className="leading-relaxed mb-6">
        You agree to indemnify and hold harmless Graphikardia and its personnel from claims arising out
        of content you provide or your use of the Site or services in violation of these terms or
        applicable law.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">9. Termination</h2>
      <p className="leading-relaxed mb-6">
        Either party may end an engagement as described in the applicable service agreement. We may
        restrict access to the Site if you breach these terms. Sections on payment, intellectual
        property, liability, indemnity, and governing law survive termination.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">10. Governing law and disputes</h2>
      <p className="leading-relaxed mb-6">
        These terms are governed by the laws of India, and courts in Bangalore, Karnataka shall have
        exclusive jurisdiction over any dispute. We will first attempt to resolve any dispute informally —
        contact us at hello@graphikardia.com before starting proceedings.
      </p>

      <h2 className="text-2xl font-serif text-fg mt-8 mb-4">11. Contact</h2>
      <p className="leading-relaxed mb-6">
        Graphikardia Branding &amp; Digital Marketing Agency, Bangalore, Karnataka, India. Email:
        hello@graphikardia.com. Phone: +91 7975594203.
      </p>
    </LegalPageLayout>
  );
}