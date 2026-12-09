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
    shortDescription: "Medication reminders and dose tracking that keep your health data on your phone.",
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
];

/** The contents of /app-ads.txt. Null serves a 404. */
export const appAdsTxt: string | null = null;
