import type { Metadata } from "next";
import { Clock, Mail, MessageCircle, Phone } from "lucide-react";

import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { LegalArticle } from "@/components/legal/legal-article";
import { LegalSection } from "@/components/legal/legal-section";

export const metadata: Metadata = {
  title: "Support — DailyBites",
  description: "Get help with your DailyBites account, orders, or deliveries.",
};

const TOC = [
  { id: "contact", label: "Contact us" },
  { id: "faq", label: "Frequently asked questions" },
  { id: "topics", label: "Help by topic" },
];

const CONTACT_CHANNELS = [
  {
    icon: Mail,
    title: "Email",
    detail: "support@dailybites.app",
    href: "mailto:support@dailybites.app",
    note: "We reply within one business day.",
  },
  {
    icon: MessageCircle,
    title: "Live chat",
    detail: "Available in the app",
    href: undefined,
    note: "Open the help icon from your dashboard.",
  },
  {
    icon: Phone,
    title: "Phone",
    detail: "+1 (555) 010-2024",
    href: "tel:+15550102024",
    note: "Mon–Sat, 8am–8pm local time.",
  },
];

const HELP_TOPICS = [
  {
    title: "Orders & deliveries",
    description: "Track a delivery, report a missed order, or update instructions.",
  },
  {
    title: "Billing & subscriptions",
    description: "Change your plan, update payment details, or request a refund.",
  },
  {
    title: "Account & profile",
    description: "Reset your password, update contact details, or close your account.",
  },
  {
    title: "For vendors & staff",
    description: "Manage menus, customers, invoices, and delivery schedules.",
  },
];

const FAQS = [
  {
    question: "How do I pause or cancel my meal plan?",
    answer:
      "Go to Profile → Settings in your account and select Pause or Cancel plan. Changes apply from your next billing cycle.",
  },
  {
    question: "A delivery arrived late or incorrect — what now?",
    answer:
      "Report it from the order details page, or email support@dailybites.app with your order number. We'll follow up with the vendor and make it right.",
  },
  {
    question: "Can I change my delivery address for a single order?",
    answer:
      "Yes — open the upcoming delivery and choose Edit before the cutoff time shown on the order. Recurring address changes can be set from Profile → Settings.",
  },
  {
    question: "How do I become a vendor on DailyBites?",
    answer:
      "Email support@dailybites.app with your kitchen details and location, and our onboarding team will reach out with next steps.",
  },
];

export default function SupportPage() {
  return (
    <LegalArticle
      eyebrow="Help"
      title="Support"
      lastUpdated="July 19, 2026"
      intro="Whether you're ordering, delivering, or running a kitchen — here's how to reach us and answers to what people ask most."
      toc={TOC}
    >
      <LegalSection id="contact" title="1. Contact us">
        <div className="grid gap-4 sm:grid-cols-3">
          {CONTACT_CHANNELS.map((channel) => (
            <div
              key={channel.title}
              className="flex flex-col gap-2 rounded-xl bg-surface-container-low p-4 ring-1 ring-foreground/10"
            >
              <channel.icon className="size-5 text-primary" />
              <p className="label-md text-foreground">{channel.title}</p>
              {channel.href ? (
                <a href={channel.href} className="body-sm text-primary">
                  {channel.detail}
                </a>
              ) : (
                <p className="body-sm text-foreground">{channel.detail}</p>
              )}
              <p className="body-sm text-muted-foreground">{channel.note}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Clock className="size-4" />
          <p className="body-sm">Support hours: Monday–Saturday, 8am–8pm local time.</p>
        </div>
      </LegalSection>

      <LegalSection id="faq" title="2. Frequently asked questions">
        <Accordion className="rounded-xl bg-surface-container-low px-4 ring-1 ring-foreground/10">
          {FAQS.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionPanel>{faq.answer}</AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </LegalSection>

      <LegalSection id="topics" title="3. Help by topic">
        <div className="grid gap-4 sm:grid-cols-2">
          {HELP_TOPICS.map((topic) => (
            <div
              key={topic.title}
              className="rounded-xl border border-border p-4"
            >
              <p className="label-md text-foreground">{topic.title}</p>
              <p className="body-sm mt-1 text-muted-foreground">
                {topic.description}
              </p>
            </div>
          ))}
        </div>
      </LegalSection>
    </LegalArticle>
  );
}
