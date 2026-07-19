import type { Metadata } from "next";
import { AlertTriangle, ShieldCheck, Truck, Utensils } from "lucide-react";

import { LegalArticle } from "@/components/legal/legal-article";
import { LegalSection } from "@/components/legal/legal-section";

export const metadata: Metadata = {
  title: "Safety — DailyBites",
  description: "How DailyBites keeps meals, deliveries, and accounts safe.",
};

const TOC = [
  { id: "commitment", label: "Our commitment" },
  { id: "food-safety", label: "Food safety & handling" },
  { id: "delivery-safety", label: "Delivery safety" },
  { id: "account-security", label: "Payment & account security" },
  { id: "community", label: "Community guidelines" },
  { id: "reporting", label: "Reporting a concern" },
  { id: "emergency", label: "Emergency situations" },
];

const PILLARS = [
  {
    icon: Utensils,
    title: "Food safety",
    description: "Vendors follow handling and storage standards on every order.",
  },
  {
    icon: Truck,
    title: "Delivery safety",
    description: "Staff are trained on safe transport and contactless handoff.",
  },
  {
    icon: ShieldCheck,
    title: "Account security",
    description: "Payments and personal data are encrypted end to end.",
  },
];

export default function SafetyPage() {
  return (
    <LegalArticle
      eyebrow="Trust"
      title="Safety at DailyBites"
      lastUpdated="July 19, 2026"
      intro="From the kitchen to your door, safety shapes how we build DailyBites. Here's what we do, and what to do if something doesn't feel right."
      toc={TOC}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.title}
            className="flex flex-col gap-2 rounded-xl bg-surface-container-low p-4 ring-1 ring-foreground/10"
          >
            <pillar.icon className="size-5 text-primary" />
            <p className="label-md text-foreground">{pillar.title}</p>
            <p className="body-sm text-muted-foreground">{pillar.description}</p>
          </div>
        ))}
      </div>

      <LegalSection id="commitment" title="1. Our commitment">
        <p>
          DailyBites connects you with local kitchens and delivery staff every
          day, and we take that responsibility seriously. This page covers the
          practices vendors and staff follow, and how you can report a problem
          so we can act quickly.
        </p>
      </LegalSection>

      <LegalSection id="food-safety" title="2. Food safety & handling">
        <ul>
          <li>Vendors are expected to follow local food-safety and hygiene regulations for storage, preparation, and packaging.</li>
          <li>Meals are labeled with allergen information where provided by the vendor — always check before eating if you have a food allergy.</li>
          <li>Report any quality or hygiene issue with a delivered meal through <a href="/support">Support</a> within 24 hours so we can follow up with the vendor.</li>
        </ul>
      </LegalSection>

      <LegalSection id="delivery-safety" title="3. Delivery safety">
        <ul>
          <li>Delivery staff are trained on safe transport temperatures and secure, contactless handoff options.</li>
          <li>You can add delivery instructions (gate codes, preferred drop-off spot) from your account settings.</li>
          <li>Track every delivery in real time and contact staff directly through the app if plans change.</li>
        </ul>
      </LegalSection>

      <LegalSection id="account-security" title="4. Payment & account security">
        <p>
          Payment details are processed by PCI-compliant providers and never
          stored in full on our servers. We recommend using a unique password
          for your DailyBites account and enabling any available two-factor
          option. Never share your login or one-time codes with anyone,
          including someone claiming to be DailyBites support.
        </p>
      </LegalSection>

      <LegalSection id="community" title="5. Community guidelines">
        <p>
          Customers, vendors, and delivery staff are expected to treat each
          other with respect. Harassment, discrimination, or threatening
          behavior toward anyone on the platform is not tolerated and may
          result in account suspension.
        </p>
      </LegalSection>

      <LegalSection id="reporting" title="6. Reporting a safety concern">
        <p>
          If something feels off — a food-safety issue, a delivery incident, or
          concerning behavior from another user — tell us right away:
        </p>
        <ul>
          <li>
            Email <a href="mailto:safety@dailybites.app">safety@dailybites.app</a>{" "}
            with your order details.
          </li>
          <li>Or reach our team through the <a href="/support">Support</a> page.</li>
        </ul>
        <p>We review every report and follow up with the people involved.</p>
      </LegalSection>

      <LegalSection id="emergency" title="7. Emergency situations">
        <div className="flex items-start gap-3 rounded-xl bg-error-container p-4 text-on-error-container">
          <AlertTriangle className="mt-0.5 size-5 shrink-0" />
          <p className="body-sm">
            DailyBites is not an emergency service. If you or someone else is
            in immediate danger, or you suspect a serious foodborne illness,
            contact local emergency services or a medical professional first,
            then let us know so we can investigate.
          </p>
        </div>
      </LegalSection>
    </LegalArticle>
  );
}
