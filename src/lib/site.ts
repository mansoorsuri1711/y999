/**
 * Y999 site-wide brand, SEO, and route config.
 * Domain: y9999games.com.pk
 */

export const SITE_URL = "https://y9999games.com.pk";
export const SITE_NAME = "Y999";
export const SITE_DOMAIN = "y9999games.com.pk";
export const SUPPORT_EMAIL = "support@y9999games.com.pk";

/** External register / APK entry used by Download buttons (except download page → home) */
export const DOWNLOAD_APP_URL =
  process.env.NEXT_PUBLIC_DOWNLOAD_URL ||
  "https://88av1389.cc/register?code=7R5HVXD2K4";


export const APP = {
  name: "Y999",
  version: "v1.8",
  size: "7.04MB",
  os: "Android 5.0+",
  category: "GameApplication",
  ratingValue: "4.5",
  ratingCount: "500000",
  downloads: "1M+",
  price: "0",
  currency: "PKR",
  languages: "English",
  updated: "September 2026",
} as const;

export const ROUTES = {
  home: "/",
  download: "/download-y999",
  deposit: "/deposit-money-in-y999",
  withdraw: "/withdraw-money-from-y999",
  pc: "/y999-for-pc",
  about: "/about-us",
  blog: "/blog",
  contact: "/contact-us",
  privacy: "/privacy",
  disclaimer: "/disclaimer",
} as const;

export const BLOG_POSTS = [
  {
    slug: "is-y999-safe-real-or-fake-pakistan",
    title: "Is Y999 Safe, Real or Fake in Pakistan?",
    description:
      "Honest look at Y999 safety signals, payment methods, fake APK risks, and how Pakistani players can stay careful.",
    datePublished: "2026-09-08",
    dateModified: "2026-09-08",
    readMins: 9,
  },
  {
    slug: "y999-account-create-and-login",
    title: "How to Create a Y999 Account and Login",
    description:
      "Step-by-step Y999 registration and login for Android in Pakistan, plus fixes for OTP and password issues.",
    datePublished: "2026-09-08",
    dateModified: "2026-09-08",
    readMins: 8,
  },
  {
    slug: "y999-referral-code-and-bonuses",
    title: "Y999 Referral Code and Bonuses Explained",
    description:
      "How Y999 welcome, login, deposit, and referral bonuses work — and how to use invite codes without wasting rewards.",
    datePublished: "2026-09-08",
    dateModified: "2026-09-08",
    readMins: 8,
  },
  {
    slug: "y999-tips-common-mistakes-to-avoid",
    title: "Y999 Tips: Common Mistakes to Avoid",
    description:
      "Practical Y999 gameplay tips for Pakistani players — bankroll habits, table choice, and mistakes that drain PKR fast.",
    datePublished: "2026-09-08",
    dateModified: "2026-09-08",
    readMins: 7,
  },
] as const;

export const LASTMOD = "2026-09-08"; // bump when shipping major content updates

export type SitemapPage = {
  path: string;
  changefreq: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
  lastmod?: string;
  images?: { loc: string; title: string; caption: string }[];
};

export const SITEMAP_PAGES: SitemapPage[] = [
  {
    path: "/",
    changefreq: "daily",
    priority: 1.0,
    images: [
      {
        loc: `${SITE_URL}/y999.webp`,
        title: "Y999 Game APK Logo Pakistan",
        caption: "Official Y999 app icon for Android download in Pakistan",
      },
      {
        loc: `${SITE_URL}/y999-game.webp`,
        title: "Y999 Gameplay Screenshot",
        caption: "Y999 multi-game lobby with slots and card games",
      },
      {
        loc: `${SITE_URL}/y999-pakistan.webp`,
        title: "Y999 Pakistan App Screen",
        caption: "Y999 interface tailored for Pakistani players",
      },
      {
        loc: `${SITE_URL}/y999-deposit-money.webp`,
        title: "Y999 Deposit Screen",
        caption: "Deposit money into Y999 with JazzCash or EasyPaisa",
      },
      {
        loc: `${SITE_URL}/y999-account.webp`,
        title: "Y999 Account Screen",
        caption: "Create and manage your Y999 player account",
      },
      {
        loc: `${SITE_URL}/y999-referral-program.webp`,
        title: "Y999 Referral Program",
        caption: "Y999 refer and earn rewards for inviting friends",
      },
    ],
  },
  { path: ROUTES.download, changefreq: "weekly", priority: 0.95 },
  { path: ROUTES.deposit, changefreq: "weekly", priority: 0.9 },
  { path: ROUTES.withdraw, changefreq: "weekly", priority: 0.9 },
  { path: ROUTES.pc, changefreq: "monthly", priority: 0.8 },
  { path: ROUTES.about, changefreq: "monthly", priority: 0.6 },
  { path: ROUTES.blog, changefreq: "weekly", priority: 0.85 },
  ...BLOG_POSTS.map((p) => ({
    path: `${ROUTES.blog}/${p.slug}`,
    changefreq: "monthly" as const,
    priority: 0.75,
  })),
  { path: ROUTES.contact, changefreq: "monthly", priority: 0.5 },
  { path: ROUTES.privacy, changefreq: "yearly", priority: 0.3 },
  { path: ROUTES.disclaimer, changefreq: "yearly", priority: 0.3 },
];
