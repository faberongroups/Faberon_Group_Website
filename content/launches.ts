import { apps } from "@/config/apps";
import type { CaseStudyDownload } from "@/content/case-studies";
import { featuredCaseStudy } from "@/content/case-studies";

/** One app in the swipeable strip under the hero highlights. */
export type Launch = {
  slug: string;
  name: string;
  tagline: string;
  icon: string;
  /** Small label above the name. */
  status: string;
  live: boolean;
  /** Store button and QR code; absent while the app isn't public yet. */
  download?: CaseStudyDownload;
  /** Where "See the project" goes: the case study when there is one, else the app's entry on /apps. */
  href: string;
};

// Play Store QR codes that exist in /public. An app without one shows the store button only.
const qrCodes: Record<string, string> = {
  "suskii-errands": "/work/suskii-errands/play-qr.svg",
  "grocery-companion": "/work/grocery-companion/play-qr.svg",
  "food-omniscan": "/work/food-omniscan/play-qr.svg",
  "ezike-oba": "/work/ezike-oba/play-qr.svg",
};

// The featured project leads; the other published apps follow in the order of config/apps.ts,
// with apps that aren't public yet last.
export const launches: Launch[] = apps
  .map((app): Launch => {
    const featured = featuredCaseStudy?.slug === app.slug ? featuredCaseStudy : undefined;
    const storeUrl = app.android?.storeUrl;
    return {
      slug: app.slug,
      name: app.name,
      tagline: featured?.tagline ?? app.shortDescription,
      icon: `/work/${app.slug}/icon.webp`,
      status: featured ? "Latest launch · Live now" : storeUrl ? "Live on Google Play" : "Coming soon to Google Play",
      live: Boolean(storeUrl),
      download: storeUrl ? { store: "google-play", url: storeUrl, qr: qrCodes[app.slug] } : undefined,
      href: featured ? `/work/${featured.slug}` : `/apps#${app.slug}`,
    };
  })
  .sort((a, b) => {
    const rank = (launch: Launch) => (launch.slug === featuredCaseStudy?.slug ? 0 : launch.live ? 1 : 2);
    return rank(a) - rank(b);
  });
