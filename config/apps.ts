// Apps published under the company's own name. Pages, the support and deletion
// pages, the privacy policy and the app-link files read from this list. While it is
// empty, every page still reads correctly at company level and the app-specific
// parts render nothing.

export type PublishedApp = {
  slug: string;
  name: string;
  shortDescription: string;
  ios?: {
    appStoreId?: string;
    bundleId?: string;
    /** Apple Developer Team ID, e.g. "ABCDE12345". */
    teamId?: string;
    storeUrl?: string;
    /**
     * Website paths that should open in the app (universal links), e.g. ["/apps/notes/*"].
     * Leave empty for none. Never use "/*": every link to the website would open the app.
     */
    linkPaths?: string[];
  };
  android?: {
    packageName?: string;
    /** SHA-256 signing certificate fingerprints, colon-separated hex. */
    sha256CertFingerprints?: string[];
    storeUrl?: string;
  };
  supportEmail?: string;
  /** Where deletion lives in the app, e.g. "Settings > Account > Delete account". */
  inAppDeletionPath?: string;
  hasSubscriptions: boolean;
  /** App-specific privacy notes, shown in the privacy policy under the app's name. */
  dataNotes?: string;
};

export const apps: PublishedApp[] = [
  {
    slug: "suskii-errands",
    name: "Suskii: Errands & Meet",
    shortDescription: "Errands, shopping and deliveries by verified providers near you.",
    android: {
      packageName: "com.suskiierrands.app",
      storeUrl: "https://play.google.com/store/apps/details?id=com.suskiierrands.app",
    },
    // From the app: Settings > Delete account schedules deletion 30 days out.
    inAppDeletionPath: "Settings > Delete account",
    hasSubscriptions: false,
    // Matches the app's privacy manifest and store answers (Suskii_Errands_Mobile/docs/store).
    dataNotes:
      "Suskii: Errands & Meet connects people who need errands done with verified providers nearby. To run it we process your name, email address, phone number and addresses; your precise location while you post or run an errand, for matching, live tracking and trip sharing; the photos and messages you add to errands and chats; your errand and payment records; and, for providers, a government ID number for identity checks. Crash reports, where enabled, carry no personal details. We don't use your data for advertising or tracking, and we don't sell it. In the app, Settings > Delete account schedules deletion 30 days later, and signing back in before then cancels it. You can also export your data from Settings.",
  },
  {
    slug: "dosealert",
    name: "DoseAlert: Med Schedule",
    shortDescription:
      "Medication reminders and dose tracking that keep your health data on your phone.",
    android: {
      packageName: "dev.hubert.dosetime",
      // Add storeUrl once the app is public on Google Play.
    },
    // From the app: Manage > Account > Delete account removes the Firebase account record.
    inAppDeletionPath: "Manage > Account > Delete account",
    // DoseAlert Pro is a one-time Google Play purchase, not a subscription.
    hasSubscriptions: false,
    // Matches the app's privacy policy (Hubert24hrs/DoseTime) and its Play data safety answers.
    dataNotes:
      "DoseAlert is a medication reminder app. Your medications, dosages, schedules, dose history, reminder settings and the caregiver contacts you add are stored only in a local database on your phone; they aren't uploaded to our servers, and you can export or delete them under Manage > Data Management. An account is optional. If you create one, Google Firebase Authentication stores your email address, your name if you give it, your sign-in method (email, Google or Apple) and a user ID; your medication data isn't linked to or uploaded with your account. DoseAlert Pro is bought through Google Play billing, and RevenueCat receives your purchase receipts and an anonymous user ID to confirm and restore Pro; we never see your card or bank details. Firebase Analytics and Crashlytics record app usage, crash logs and basic device details (model, operating system version, app instance IDs) so we can fix problems; this isn't used for advertising, and Analytics data is kept for at most 14 months. The app asks for notification, exact alarm and full-screen alarm permissions only so it can ring when a dose is due, including on the lock screen. DoseAlert shows no ads and we don't sell your data. Data sent to Firebase and RevenueCat is encrypted in transit, and sensitive values on your phone are kept in encrypted storage. In the app, Manage > Account > Delete account removes your account record; it doesn't remove medication data on your phone, which goes when you clear the app's data or uninstall it. DoseAlert is a reminder tool, not a medical device, and doesn't give medical advice. Always follow your healthcare provider's instructions.",
  },
  {
    slug: "grocery-companion",
    name: "Grocery Companion",
    shortDescription: "Shared shopping lists, pantry, recipes and meal plans for your household.",
    android: {
      packageName: "com.hubert24hrs.grocerycompanion",
      storeUrl: "https://play.google.com/store/apps/details?id=com.hubert24hrs.grocerycompanion",
    },
    inAppDeletionPath: "Settings > Delete account",
    // Grocery Companion Pro is a Google Play / App Store subscription.
    hasSubscriptions: true,
    // Matches the app's own policy (grocery-companion-hub.web.app/privacy, 30 Oct 2026).
    dataNotes:
      "Grocery Companion is a shopping list, pantry, recipe and meal planning app for households. Without an account, your lists, pantry, recipes, meal plans, spending history and preferences stay only on your phone, and Settings > Delete data on this device removes them. If you create an account, Google Firebase stores your email address (your password is handled by Firebase Authentication and is never visible to us) and your household's content, such as lists, pantry items with quantities, locations, expiry dates and barcodes, recipes, meal plans, and the prices and stores you enter, so it syncs between your devices and the people you invite. Members of a household can see each other's email addresses. RevenueCat and Google Play or the App Store handle Pro subscriptions; we never see your card or bank details. The camera is used only to scan barcodes and images never leave your phone; when a barcode isn't recognised, only the barcode number is sent to Open Food Facts. Starter recipe photos load from Unsplash, which sees your IP address. There are no ads, analytics or tracking SDKs, and we don't sell your data. Data is encrypted in transit and at rest. Settings > Delete account (or grocery-companion-hub.web.app/delete-account) immediately deletes your account, your subscription record and every household you own. It doesn't cancel a Pro subscription; cancel that in Google Play or the App Store.",
  },
  {
    slug: "food-omniscan",
    name: "Food omniScan: Food Scanner",
    shortDescription:
      "Scan packaged food to understand ingredients, nutrition, allergens and recalls.",
    android: {
      packageName: "app.foodomniscan.food_omniscan",
      storeUrl: "https://play.google.com/store/apps/details?id=app.foodomniscan.food_omniscan",
    },
    inAppDeletionPath: "Profile > Privacy & data > Delete account",
    hasSubscriptions: true,
    // Matches the app's own policy (hubert24hrs.github.io/Food_OmniScan/privacy, 4 Nov 2026).
    dataNotes:
      "Food omniScan explains the ingredients, nutrition, allergens and recalls of packaged food. We collect your account details (email address, display name, country and a securely hashed password); the eater profiles you choose to create, with allergies, diet preferences, ingredients to avoid and goals; what you do in the app, such as scans, saved products, shopping lists, pantry, budget, food diary, water and weight entries, recipes, meal plans and product reviews; photos you choose to send for the AI to read; questions you ask the assistant; your subscription plan and renewal date; and IP addresses and request logs for security. Barcode scanning and on-device text reading stay on your phone. Allergies and diet preferences can reveal health information, so we store them only with your consent and use them only to check foods for you. Questions and photos go to Google's Gemini API to generate answers and aren't used by us to train models. Product lookups send only the barcode to Open Food Facts and USDA FoodData Central. Payments go through Google Play, the App Store, Stripe or Paystack, with RevenueCat for app-store receipts; we never see card numbers. Reviews you post are shown without your name. There are no third-party ads or advertising identifiers, and we don't sell personal data. You can export everything from Profile > Privacy & data. Deleting your account there removes your personal data immediately, and backups are overwritten within 30 days; product photos that moderators approved stay as anonymous product data. Accounts are for people aged 13 and over. Food omniScan gives general nutrition information and is not a medical device or medical advice.",
  },
  {
    slug: "ezike-oba",
    name: "Ezike Oba",
    shortDescription: "The community platform for the people of Igbo-Eze North, Enugu State.",
    android: {
      packageName: "com.ezikeoba.app",
      storeUrl: "https://play.google.com/store/apps/details?id=com.ezikeoba.app",
    },
    inAppDeletionPath: "Settings > Delete account",
    // Paid adverts and project contributions are one-off Paystack payments, not subscriptions.
    hasSubscriptions: false,
    // Matches the app's own policy (doko-delta.vercel.app/privacy, 20 Oct 2026).
    dataNotes:
      "Ezike Oba is a community platform for the people of Igbo-Eze North Local Government Area, Enugu State. We collect your account details (email address and a password stored only as a one-way hash, or your Google name, email and photo if you sign in with Google); the profile you choose to add; what you post, including comments, reactions, photos, events, job and marketplace listings, community issue reports and any locations you attach; your direct and group messages; verified-badge applications; and, if you pay for an advert or contribute to a community project, a record of the amount and its reference. Card and bank details are entered with Paystack and never reach us. Posts and profiles are seen only by whoever their visibility setting allows, private group posts only by members, and private messages only by the people in the conversation; staff can't read them, and a withdrawn message is erased. Phone numbers on listings are shown only to signed-in members. Community issue reports are public by design. Supabase stores the data and photos, Vercel hosts the website, and questions you type to the Oba AI assistant may be sent to Google Gemini, so don't put private information in them. There are no advertising trackers or ads SDKs, and we don't sell personal information. Removed posts are kept hidden so moderation decisions can be reviewed, and payment records are kept as long as the law requires. Settings > Delete account in the app erases your personal details and sign-in; what you wrote stays under \"Former member\" so other people's conversations still make sense. Under the Nigeria Data Protection Act 2023 you can ask to see, correct or delete your information.",
  },
];

/** The contents of /app-ads.txt. Null serves a 404. */
export const appAdsTxt: string | null = null;
