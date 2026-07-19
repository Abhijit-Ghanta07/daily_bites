import type { Metadata } from "next";

import { LegalArticle } from "@/components/legal/legal-article";
import { LegalSection } from "@/components/legal/legal-section";

export const metadata: Metadata = {
  title: "Terms of Service — DailyBites",
  description: "The terms that govern your use of DailyBites.",
};

const TOC = [
  { id: "acceptance", label: "Acceptance of terms" },
  { id: "service", label: "Description of service" },
  { id: "accounts", label: "Accounts & eligibility" },
  { id: "billing", label: "Subscriptions & billing" },
  { id: "responsibilities", label: "Vendor & delivery responsibilities" },
  { id: "acceptable-use", label: "Acceptable use" },
  { id: "ip", label: "Intellectual property" },
  { id: "liability", label: "Limitation of liability" },
  { id: "termination", label: "Termination" },
  { id: "changes", label: "Changes to these terms" },
  { id: "contact", label: "Contact" },
];

export default function TermsPage() {
  return (
    <LegalArticle
      eyebrow="Legal"
      title="Terms of Service"
      lastUpdated="July 19, 2026"
      intro="These Terms of Service (“Terms”) govern your access to and use of DailyBites — our website, mobile experience, and meal-delivery management platform. By creating an account or placing an order, you agree to these Terms."
      toc={TOC}
    >
      <LegalSection id="acceptance" title="1. Acceptance of terms">
        <p>
          By accessing or using DailyBites (the “Service”), you confirm that you
          can form a binding contract, that you accept these Terms, and that you
          agree to comply with them. If you are using the Service on behalf of a
          business — for example as a vendor or kitchen partner — you represent
          that you have the authority to bind that business to these Terms.
        </p>
      </LegalSection>

      <LegalSection id="service" title="2. Description of service">
        <p>
          DailyBites connects customers with local meal vendors for recurring and
          one-off food deliveries. Depending on your role, the Service lets you:
        </p>
        <ul>
          <li>Browse meal plans and manage a delivery subscription (customers).</li>
          <li>
            Manage menus, customers, deliveries, and invoices for your kitchen
            (vendors and staff).
          </li>
          <li>Administer accounts and platform-wide settings (admins).</li>
        </ul>
        <p>
          We may add, change, or remove features at any time, and we&apos;ll do
          our best to give notice before changes that materially affect your use
          of the Service.
        </p>
      </LegalSection>

      <LegalSection id="accounts" title="3. Accounts & eligibility">
        <p>
          You must be at least 18 years old to create an account. You&apos;re
          responsible for keeping your login credentials confidential and for
          all activity that happens under your account. Tell us immediately at{" "}
          <a href="mailto:security@dailybites.app">security@dailybites.app</a>{" "}
          if you suspect unauthorized access.
        </p>
      </LegalSection>

      <LegalSection id="billing" title="4. Subscriptions, billing & cancellations">
        <p>
          Meal plans are billed in advance on a recurring basis (weekly or
          monthly, depending on the plan you select) until you cancel. You can
          pause or cancel a subscription from your account at any time; changes
          take effect from the next billing cycle unless stated otherwise at
          checkout.
        </p>
        <ul>
          <li>Prices are shown in your local currency and include applicable taxes unless noted.</li>
          <li>Refunds for missed or incorrect deliveries are handled case-by-case — see our <a href="/support">Support</a> page.</li>
          <li>We&apos;ll notify you by email before any price change to an active subscription.</li>
        </ul>
      </LegalSection>

      <LegalSection id="responsibilities" title="5. Vendor & delivery responsibilities">
        <p>
          Vendors are independent kitchens responsible for the quality, safety,
          and accuracy of the meals they prepare and the menus they publish.
          DailyBites provides the ordering, scheduling, and delivery-management
          tools but does not itself prepare food. Delivery staff are expected to
          follow the handling and safety guidance in our{" "}
          <a href="/safety">Safety</a> page.
        </p>
      </LegalSection>

      <LegalSection id="acceptable-use" title="6. Acceptable use">
        <p>You agree not to:</p>
        <ul>
          <li>Use the Service for any unlawful purpose or to violate any regulation.</li>
          <li>Attempt to gain unauthorized access to other accounts or platform infrastructure.</li>
          <li>Scrape, resell, or misrepresent menu, pricing, or customer data.</li>
          <li>Upload content that is abusive, fraudulent, or infringes another party&apos;s rights.</li>
        </ul>
      </LegalSection>

      <LegalSection id="ip" title="7. Intellectual property">
        <p>
          The DailyBites name, logo, and platform design are owned by us and may
          not be used without written permission. You retain ownership of the
          content you upload (such as menu photos), and grant us a license to
          display it as part of operating the Service.
        </p>
      </LegalSection>

      <LegalSection id="liability" title="8. Limitation of liability">
        <p>
          The Service is provided &quot;as is.&quot; To the fullest extent
          permitted by law, DailyBites is not liable for indirect, incidental,
          or consequential damages arising from your use of the Service,
          including issues with meal quality that originate with a vendor
          kitchen rather than the platform itself.
        </p>
      </LegalSection>

      <LegalSection id="termination" title="9. Termination">
        <p>
          You may close your account at any time. We may suspend or terminate
          accounts that violate these Terms, engage in fraud, or pose a safety
          risk to other users, with notice where reasonably possible.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="10. Changes to these terms">
        <p>
          We may update these Terms as the Service evolves. If we make material
          changes, we&apos;ll notify you by email or an in-app notice before they
          take effect. Continuing to use DailyBites after that point means you
          accept the updated Terms.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="11. Contact">
        <p>
          Questions about these Terms? Reach us at{" "}
          <a href="mailto:legal@dailybites.app">legal@dailybites.app</a> or
          visit our <a href="/support">Support</a> page.
        </p>
      </LegalSection>
    </LegalArticle>
  );
}
