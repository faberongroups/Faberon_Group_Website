// Service providers that process personal data for us, only on our instructions.
// The Privacy Policy renders its list from here, so keep it accurate when a provider changes.
export type Processor = { name: string; purpose: string };

export const processors: Processor[] = [
  { name: "Vercel", purpose: "website hosting" },
  { name: "Resend", purpose: "delivering form emails" },
  { name: "Zoho", purpose: "business email" },
  { name: "Supabase", purpose: "app accounts and data in Suskii: Errands & Meet and Ezike Oba" },
  {
    name: "Google Firebase",
    purpose:
      "app sign-in, data sync, analytics and crash reports in DoseAlert and Grocery Companion",
  },
  { name: "Google Cloud and Neon", purpose: "hosting and the database for Food omniScan" },
  { name: "Google Gemini", purpose: "AI answers in Food omniScan and Ezike Oba" },
  { name: "RevenueCat", purpose: "in-app purchase and subscription status" },
  { name: "Paystack and Stripe", purpose: "payments in Ezike Oba and Food omniScan" },
  { name: "Sentry", purpose: "app crash reports, where enabled" },
  { name: "Cal.com", purpose: "booking where it's enabled" },
  { name: "Apple and Google", purpose: "app distribution" },
];

/** "A for x, B for y, and C for z" */
export function processorSentence(list: Processor[] = processors) {
  const parts = list.map((item) => `${item.name} for ${item.purpose}`);
  if (parts.length <= 1) return parts.join("");
  return `${parts.slice(0, -1).join(", ")}, and ${parts.at(-1)}`;
}
