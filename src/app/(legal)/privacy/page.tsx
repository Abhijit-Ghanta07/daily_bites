import type { Metadata } from "next";

import { LegalArticle } from "@/components/legal/legal-article";
import { LegalSection } from "@/components/legal/legal-section";

export const metadata: Metadata = {
  title: "Privacy Policy — DailyBites",
  description: "How DailyBites collects, uses, and protects your data.",
};

const TOC = [
  { id: "collect", label: "Information we collect" },
  { id: "use", label: "How we use it" },
  { id: "sharing", label: "Sharing & disclosure" },
  { id: "retention", label: "Data retention" },
  { id: "rights", label: "Your rights & choices" },
  { id: "cookies", label: "Cookies & tracking" },
  { id: "security", label: "Security" },
  { id: "children", label: "Children's privacy" },
  { id: "changes", label: "Changes to this policy" },
  { id: "contact", label: "Contact us" },
];

export default function PrivacyPage() {
  return (
    <LegalArticle
      eyebrow="Legal"
      title="Privacy Policy"
      lastUpdated="July 19, 2026"
      intro="This Privacy Policy explains what information DailyBites collects, why we collect it, and the choices you have — whether you're ordering meals, running a kitchen, or managing deliveries."
      toc={TOC}
    >
      <LegalSection id="collect" title="1. Information we collect">
        <p>We collect information in three ways:</p>
        <ul>
          <li>
            <strong>Information you provide</strong> — name, email, phone,
            delivery address, payment details, and meal preferences when you
            create an account, subscribe to a plan, or place an order.
          </li>
          <li>
            <strong>Information from your use of the Service</strong> — order
            history, delivery timing, support conversations, and device or log
            data such as IP address and browser type.
          </li>
          <li>
            <strong>Information from vendors and staff</strong> — customer
            records, delivery notes, and invoices entered by the kitchens and
            delivery staff serving your account.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="use" title="2. How we use your information">
        <ul>
          <li>To create and maintain your account and process orders.</li>
          <li>To schedule and track deliveries, and to coordinate between customers, vendors, and staff.</li>
          <li>To send order, billing, and account notifications.</li>
          <li>To provide customer support and investigate safety reports.</li>
          <li>To improve the Service, including diagnosing bugs and understanding usage patterns.</li>
        </ul>
      </LegalSection>

      <LegalSection id="sharing" title="3. Sharing & disclosure">
        <p>We share information only where it&apos;s necessary to run the Service:</p>
        <ul>
          <li>With the vendor and delivery staff fulfilling your order (name, address, order details).</li>
          <li>With payment processors, to complete billing securely.</li>
          <li>With service providers who host our infrastructure or send notifications on our behalf.</li>
          <li>When required by law, or to protect the rights and safety of our users.</li>
        </ul>
        <p>We do not sell your personal information to third parties.</p>
      </LegalSection>

      <LegalSection id="retention" title="4. Data retention">
        <p>
          We keep account and order data for as long as your account is active,
          and for a limited period afterward to meet legal, tax, and
          record-keeping obligations. You can request earlier deletion — see
          your rights below.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="5. Your rights & choices">
        <p>Depending on where you live, you may have the right to:</p>
        <ul>
          <li>Access or export a copy of your personal data.</li>
          <li>Correct inaccurate information in your profile.</li>
          <li>Request deletion of your account and associated data.</li>
          <li>Opt out of non-essential email notifications.</li>
        </ul>
        <p>
          To exercise any of these, email{" "}
          <a href="mailto:privacy@dailybites.app">privacy@dailybites.app</a>.
        </p>
      </LegalSection>

      <LegalSection id="cookies" title="6. Cookies & tracking">
        <p>
          We use essential cookies to keep you signed in and to remember
          preferences like a dismissed install prompt. We use limited analytics
          cookies to understand how the Service is used so we can improve it.
          You can control cookies through your browser settings.
        </p>
      </LegalSection>

      <LegalSection id="security" title="7. Security">
        <p>
          We use encryption in transit, access controls, and regular reviews to
          protect your data. No system is completely secure, so we encourage
          strong, unique passwords and contacting us right away at{" "}
          <a href="mailto:security@dailybites.app">security@dailybites.app</a>{" "}
          if you notice anything suspicious.
        </p>
      </LegalSection>

      <LegalSection id="children" title="8. Children's privacy">
        <p>
          DailyBites is not directed at children under 13, and we do not
          knowingly collect personal information from them. If you believe a
          child has provided us with personal data, contact us and we&apos;ll
          remove it.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="9. Changes to this policy">
        <p>
          We&apos;ll update this page as our practices evolve and notify you of
          material changes through email or an in-app notice.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="10. Contact us">
        <p>
          Questions about this policy? Email{" "}
          <a href="mailto:privacy@dailybites.app">privacy@dailybites.app</a> or
          visit our <a href="/support">Support</a> page.
        </p>
      </LegalSection>
    </LegalArticle>
  );
}
