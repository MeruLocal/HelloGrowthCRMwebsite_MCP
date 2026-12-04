/**
 * website-mirror.ts
 * ────────────────────────────────────────────────────────────────────────────
 * Centralized, typed mirror of hellogrowthcrm.com's source-of-truth SEO/content
 * data. The WEBSITE is the source of truth; this file is a downstream copy that
 * the MCP tools expose to LLM clients.
 *
 * SYNC POLICY
 *   When the website changes any of the source files below, re-extract the
 *   matching block here and bump SYNCED_AT. Never edit these values to differ
 *   from the website — that would re-introduce drift.
 *
 * PROVENANCE (hellocrmwebsite/src/…)
 *   COMPANY ............ lib/seo/site.ts (SITE) + lib/brand.ts
 *   CONTACTS ........... lib/contact-matrix.ts + lib/support-hours.ts
 *   COUNTRIES .......... lib/country-industry-categories.ts + lib/home-market.ts
 *   COUNTRY_PRICING .... lib/pricing-{usa,uk,au,canada,uae,singapore,nz,india}-data.ts
 *                        + lib/market-pricing.ts
 *   MANAGED_REVOPS ..... lib/managed-revops-content.ts (MANAGED_REVOPS_CONTENT)
 *   PRODUCTS ........... lib/product-feature-pages.ts (PRODUCT_FEATURE_PAGES)
 *   HREFLANG ........... lib/hreflang.ts (getHreflangTags)
 *   SITEMAPS ........... app/robots.ts SITEMAPS + app/*-sitemap.xml routes
 *   SCHEMA ............. lib/seo/schema.ts (orgSchema, softwareAppSchema, …)
 *   ENTITY_FACTS ....... lib/seo/site.ts (SITE.entityFacts, canonicalEntitySentence)
 *   PRICING ............ lib/pricing-constants.ts (THE per-seat list prices)
 *   FREE_PLAN .......... lib/free-plan.ts (FREE_PLAN + its labels)
 *   INTEGRATIONS ....... lib/integrations-catalog-data.ts (publicCount, categories)
 *   HREFLANG ........... recorded, not re-implemented — see hreflang-clusters.ts
 *
 * SYNCED FROM
 *   MeruLocal/hellocrmwebsite @ 6eb729a73 (master, 2026-12-04).
 *   The previous sync was 2026-08-06; four months of website change landed in
 *   this one, including a new USD annual price, UK/UAE moving to USD billing,
 *   India's GST-inclusive presentation, the real integration count, the entity
 *   fact block, and a country mesh that grew from 8 markets to 27 hubs.
 */

import {
  BLOG_CLUSTER,
  HUB_CLUSTER,
  PAGE_FAMILY_CLUSTERS,
  type ClusterMember,
} from "./hreflang-clusters.js";

export const SYNCED_AT = "2026-12-04";
export const WEBSITE_SOURCE_OF_TRUTH = "https://hellogrowthcrm.com";

/* ── Company / Organization (lib/seo/site.ts + lib/brand.ts) ─────────────────── */

export const COMPANY = {
  name: "HelloGrowthCRM",
  /** Operating legal entity (Delaware, USA). */
  legalName: "Soor LLC",
  /** India operating entity. Spelled as SITE.entityFacts spells it. */
  indiaLegalEntity: "Meru Technosoft Pvt Ltd",
  url: WEBSITE_SOURCE_OF_TRUTH,
  twitter: "@hellogrowthcrm",
  /**
   * Incorporation date of the OPERATING entity, Meru Technosoft Pvt Ltd
   * (CIN U62090GJ2025PTC157977, incorporated 16 Jan 2025).
   *
   * Was "2022-01-01" here until this sync — a founding year with no registry
   * document behind it, served to answer engines as fact for months. The
   * website's own claims ledger now pins it and forbids restoring an earlier
   * year without an incorporation record. Product v1.0.0 shipped 2026-01-01.
   *
   * NOTE: the website no longer emits foundingDate on the Soor LLC
   * #organization node at all (lib/seo/schema.ts dropped it); its site-wide
   * graph puts it on the India subOrganization, where it belongs.
   */
  foundingDate: "2025-01-16",
  defaultDescription:
    "AI-powered CRM for small business sales teams with lead scoring, built-in dialer, WhatsApp/SMS, email automation, forecasting, and optional Managed RevOps.",
  /**
   * Canonical AI-friendly brand description (AEO/GEO entity anchor) —
   * mirror of SITE.entityDescription in lib/seo/site.ts. Emitted as
   * Organization.description in the site-wide JSON-LD.
   */
  entityDescription:
    "HelloGrowthCRM is an AI-powered CRM for small and mid-sized sales teams that combines lead management, a built-in dialer, WhatsApp/SMS, email automation, quotes and invoicing, and AI insights with optional Managed RevOps specialists who run follow-up, pipeline hygiene, and weekly reporting.",
  alternateNames: ["HelloGrowthCRM", "Soor LLC"],
  /** Brand-level alternateName (BRAND_ALIASES). The solid form is the canonical
   *  `name`, so only true alternates belong here — the website had both entries
   *  set to the solid form, emitting a duplicate alternateName on four nodes. */
  brandAliases: ["Hello Growth CRM"],
  /**
   * THE canonical entity sentence (SITE.canonicalEntitySentence). Quote it;
   * never restate it in your own words.
   *
   * It exists because four descriptions on the website disagreed about the two
   * facts an answer engine most wants: where the company is, and who it is for.
   * /llm-info said US-primary, llms-full.txt said India-primary, About said
   * Ahmedabad-built, and the Organization node said "built by Soor LLC in the
   * USA". Two real legal entities were split across nodes with their
   * relationship never stated, so engines hedged or dropped the brand.
   */
  canonicalEntitySentence:
    "HelloGrowthCRM is operated by Meru Technosoft Pvt Ltd (Ahmedabad, India) under its US parent Soor LLC (Delaware, USA), providing AI-powered CRM software for SMB sales teams.",
  /**
   * The canonical fact block behind that sentence (SITE.entityFacts). Every
   * surface that states a company fact reads from here, so the facts cannot
   * drift apart again. Mirror of the website's values, not a restatement.
   */
  entityFacts: {
    brandName: "HelloGrowthCRM",
    legalEntityIndia: "Meru Technosoft Pvt Ltd",
    /** Registry-verifiable CIN of the Indian operating entity. */
    legalEntityIndiaRegistrationId: "U62090GJ2025PTC157977",
    /** US parent, and the entity named on the SOC 2 Type II report. */
    legalEntityUS: "Soor LLC",
    relationship:
      "Meru Technosoft Pvt Ltd is the Indian operating entity; Soor LLC (Delaware, USA) is its parent company.",
    /** Where the product is actually built and operated from. */
    headquarters: "Ahmedabad, Gujarat, India",
    registeredOfficeUS: "Lewes, Delaware, USA",
    audience: "Small and mid-sized business sales teams, typically 5–200 employees",
    category: "AI-powered CRM (customer relationship management) software",
    /** Incorporation of Meru Technosoft — NOT of Soor LLC. */
    founded: "2025-01-16",
    productLaunched: "2026-01",
    /** Markets served, primary FIRST. The order is the answer to "where does
     *  HelloGrowthCRM operate?" and is meaningful — do not sort it. */
    markets: [
      "India",
      "United Arab Emirates",
      "Singapore",
      "Australia",
      "United Kingdom",
      "United States",
      "Canada",
    ],
    primaryMarket: "India",
  },
  /** Registered office (Organization.address). */
  address: {
    streetAddress: "16192 Coastal Hwy",
    addressLocality: "Lewes",
    addressRegion: "DE",
    postalCode: "19958",
    addressCountry: "US",
  },
  /**
   * Organization.sameAs profiles — exact order and values of SITE.sameAs.
   *
   * Fixed 2026-08-06: sameAs[0] was the LinkedIn *admin dashboard* URL
   * (/company/112020713/admin/dashboard/), a logged-in-only page that was being
   * published as a public entity profile. The website has always used the public
   * vanity URL. The Software Advice entry was also stale — the old
   * "/crm/hellogrowthcrm-profile/" slug 404s; the live profile is keyed by the
   * Gartner Digital Markets numeric listing ID (corrected on the site 2026-07-13).
   */
  /**
   * Organization.sameAs — the set the website publishes SITE-WIDE, read from
   * lib/seo/site-wide-graph.ts (the graph emitted on every page), in its order.
   *
   * The website carries TWO sameAs lists and neither contains the other:
   * lib/seo/site-wide-graph.ts (14 entries, emitted on every page) and a
   * 10-entry list in lib/seo/site.ts used by schema.ts orgSchema(). The
   * site-wide list omits Instagram and Facebook; the site.ts list omits GitHub,
   * YouTube, AlternativeTo, Slashdot, TechnologyAdvice and the Microsoft
   * listing. This mirror holds the UNION — every profile the website publishes
   * somewhere — in site-wide order, with the two site.ts-only entries last and
   * marked. Taking either list alone would drop real profiles.
   *
   * History worth keeping: sameAs[0] was once the LinkedIn *admin dashboard*
   * URL (a logged-in-only page published as a public entity profile), the
   * Software Advice entry pointed at a slug that 404s, and GitHub carried
   * /hellogrowthcrm, which also 404s. A dead URL here is worse than an absent
   * one — sameAs is the signal engines use to consolidate an entity, and a 404
   * breaks exactly the link it was added to make.
   */
  sameAs: [
    "https://www.linkedin.com/company/hellogrowthcrm/",
    "https://x.com/hellogrowthcrm",
    "https://github.com/hellocrmmerufintech-star",
    "https://www.producthunt.com/products/hellogrowthcrm",
    "https://www.g2.com/products/hellogrowthcrm/reviews",
    "https://www.capterra.com/p/10037980/HelloGrowthCRM/",
    "https://www.getapp.com/customer-management-software/a/hellogrowthcrm/",
    "https://www.softwareadvice.com/product/539392-HelloGrowthCRM/",
    "https://alternativeto.net/software/hellogrowthcrm/about/",
    "https://slashdot.org/software/p/HelloGrowthCRM/alternatives",
    "https://technologyadvice.com/products/hellogrowthcrm/",
    // Microsoft's unified marketplace — the same catalogue AppSource and Azure
    // Marketplace read from, so this one URL covers the whole Microsoft surface.
    // Published by "Meru Technosoft"; product slug merutechnosoft.hellogrowthcrm.
    "https://marketplace.microsoft.com/en-us/product/merutechnosoft.hellogrowthcrm",
    "https://play.google.com/store/apps/details?id=com.hellogrowthcrm.app",
    // Channel-ID form, matching the emitted graph exactly. NOTE: brand.ts
    // exports the @handle form (youtube.com/@HelloGrowthCRM) while the emitted
    // graph uses this channel-ID URL — two spellings of one channel on the
    // website, which is the exact drift sameAs exists to prevent. Mirrored as
    // emitted; worth fixing on the website.
    "https://www.youtube.com/channel/UCpYkLyZFgFn3V958VhlJ-4Q",
    // Published via lib/seo/site.ts orgSchema() only, not the site-wide graph.
    "https://www.instagram.com/hellogrowthcrm",
    "https://www.facebook.com/profile.php?id=61588263746188",
  ],
  brand: {
    /**
     * Rebranded palette (website 2026-08→10): one blue, with BRAND_PURPLE_HEX
     * kept as an alias of it so older call sites keep compiling. The old
     * #6344E7 / #2B38A5 pair is gone from the site.
     */
    blueHex: "#0066FF",
    purpleHex: "#0066FF",
    greenHex: "#218F5F",
    logoLight: "/HelloGrowthCRM_LIGHT_560.webp",
    logoDark: "/HelloGrowthCRM_DARK_560.webp",
    /** 324w srcset variants — the header renders ≤323 CSS px. */
    logoLight324: "/HelloGrowthCRM_LIGHT_324.webp",
    logoDark324: "/HelloGrowthCRM_DARK_324.webp",
    logoWidth: 560,
    logoHeight: 97,
    /** Square mark (the favicon artwork) for places too small for the wordmark. */
    iconPath: "/favicon-192x192.png",
    x: "https://x.com/hellogrowthcrm",
    github: "https://github.com/hellocrmmerufintech-star",
    linkedin: "https://www.linkedin.com/company/hellogrowthcrm/",
    /** Channel-ID form, matching sameAs — two spellings of one channel is the rot this prevents. */
    youtube: "https://www.youtube.com/channel/UCpYkLyZFgFn3V958VhlJ-4Q",
    instagram: "https://www.instagram.com/hellogrowthcrm",
    facebook: "https://www.facebook.com/profile.php?id=61588263746188",
    productHunt: "https://www.producthunt.com/products/hellogrowthcrm",
    /** Review-site profiles verified live on the website 2026-07-13. */
    alternativeTo: "https://alternativeto.net/software/hellogrowthcrm/about/",
    slashdot: "https://slashdot.org/software/p/HelloGrowthCRM/alternatives",
    technologyAdvice: "https://technologyadvice.com/products/hellogrowthcrm/",
    softwareAdvice: "https://www.softwareadvice.com/product/539392-HelloGrowthCRM/",
    /** Verified live on the website 2026-09-07. */
    microsoftMarketplace:
      "https://marketplace.microsoft.com/en-us/product/merutechnosoft.hellogrowthcrm",
  },
  /**
   * Site-wide default and home <title> (SITE_DEFAULT_TITLE). Changed
   * 2026-10-14 from a WhatsApp-led title to full-suite positioning.
   */
  defaultTitle: "HelloGrowthCRM — AI CRM for Small Business Sales Teams",
} as const;

/* ── Support hours (lib/support-hours.ts — ops-editable source of truth) ─────── */

export interface SupportHours {
  label: string;
  short: string;
  long: string;
  timeZone: string;
  spec: { dayOfWeek: string[]; opens: string; closes: string };
}

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const MON_TO_SAT = [...WEEKDAYS, "Saturday"];

/**
 * Mirror of SUPPORT_HOURS. The US window is 9 AM–6 PM Eastern, NOT the
 * "9am–5pm EST" this file previously claimed — the mirror was advertising a
 * shorter support window than the website does.
 */
export const SUPPORT_HOURS: Record<"IN" | "US" | "CA" | "GLOBAL", SupportHours> = {
  IN: {
    label: "India support hours",
    short: "Mon–Sat, 10 AM–7 PM IST",
    long: "Monday–Saturday, 10:00 AM–7:00 PM IST",
    timeZone: "Asia/Kolkata",
    spec: { dayOfWeek: MON_TO_SAT, opens: "10:00", closes: "19:00" },
  },
  US: {
    label: "US support hours",
    short: "Mon–Fri, 9 AM–6 PM ET (6 AM–3 PM PT)",
    long: "Monday–Friday, 9:00 AM–6:00 PM Eastern (6:00 AM–3:00 PM Pacific)",
    timeZone: "America/New_York",
    spec: { dayOfWeek: WEEKDAYS, opens: "09:00", closes: "18:00" },
  },
  CA: {
    label: "Canada support hours",
    short: "Mon–Fri, 9 AM–6 PM ET (6 AM–3 PM PT)",
    long: "Monday–Friday, 9:00 AM–6:00 PM Eastern (6:00 AM–3:00 PM Pacific)",
    timeZone: "America/Toronto",
    spec: { dayOfWeek: WEEKDAYS, opens: "09:00", closes: "18:00" },
  },
  GLOBAL: {
    label: "Support hours",
    short: "Mon–Fri, 9 AM–6 PM ET (6 AM–3 PM PT)",
    long: "Monday–Friday, 9:00 AM–6:00 PM Eastern (6:00 AM–3:00 PM Pacific)",
    timeZone: "America/New_York",
    spec: { dayOfWeek: WEEKDAYS, opens: "09:00", closes: "18:00" },
  },
};

/** Mirrors getSupportHours(): IN→IN, CA→CA, US/empty→US, anything else→GLOBAL. */
export function getSupportHours(countryCode?: string | null): SupportHours {
  const c = (countryCode ?? "").toUpperCase();
  if (c === "IN") return SUPPORT_HOURS.IN;
  if (c === "CA") return SUPPORT_HOURS.CA;
  if (c === "US" || !c) return SUPPORT_HOURS.US;
  return SUPPORT_HOURS.GLOBAL;
}

/* ── Regional contacts (lib/contact-matrix.ts) ───────────────────────────────── */

export interface RegionalContact {
  region: string;
  label: string;
  phoneE164: string;
  phoneDisplay: string;
  addressLabel: string;
  addressLines: string[];
  hours: string;
}

export const CONTACTS: RegionalContact[] = [
  {
    region: "IN",
    label: "India support",
    phoneE164: "+917069083968",
    phoneDisplay: "+91 70690 83968",
    addressLabel: "Ahmedabad, India",
    addressLines: [
      "902, 903, Shivalik Complex, Panchvati Cir, opp. Bank of Baroda nr",
      "Panchavati Society, Ambawadi, Ahmedabad, Gujarat 380006, India",
    ],
    hours: SUPPORT_HOURS.IN.short,
  },
  {
    region: "US",
    label: "US support",
    phoneE164: "+14433121840",
    phoneDisplay: "+1 443 312-1840",
    addressLabel: "Lewes, Delaware, USA",
    addressLines: ["16192 Coastal Hwy", "Lewes, DE 19958, USA"],
    hours: SUPPORT_HOURS.US.short,
  },
  {
    // GLOBAL_CONTACT on the website: same desk and address as US, different
    // label. Previously absent, so non-US/non-IN callers were told "US support".
    region: "GLOBAL",
    label: "Global support",
    phoneE164: "+14433121840",
    phoneDisplay: "+1 443 312-1840",
    addressLabel: "Lewes, Delaware, USA",
    addressLines: ["16192 Coastal Hwy", "Lewes, DE 19958, USA"],
    hours: SUPPORT_HOURS.US.short,
  },
];

/** Mirrors getRegionalContact(): IN→India, US/empty→US, anything else→Global. */
export function getRegionalContact(countryCode?: string | null): RegionalContact {
  const normalized = (countryCode ?? "").toUpperCase();
  if (normalized === "IN") return CONTACTS[0]!;
  if (!normalized || normalized === "US") return CONTACTS[1]!;
  return CONTACTS[2]!;
}

/* ── Country market contexts (lib/country-industry-categories.ts) ────────────── */

export interface CountryMarket {
  code: string;
  market: string;
  label: string;
  routePrefix: string;
  currency: string;
  currencySymbol: string;
  inLanguage: string;
  channels: string[];
  cities: string[];
  compliance: string;
  taxRef: string;
}

export const COUNTRIES: CountryMarket[] = [
  { code: "in", market: "india", label: "India", routePrefix: "/in", currency: "INR", currencySymbol: "₹", inLanguage: "en-IN", channels: ["WhatsApp", "IndiaMART", "Phone"], cities: ["Mumbai", "Bengaluru", "Delhi", "Pune", "Chennai", "Hyderabad", "Ahmedabad"], compliance: "GST, MSME and ICAI deadlines", taxRef: "GST" },
  { code: "usa", market: "usa", label: "United States", routePrefix: "/usa", currency: "USD", currencySymbol: "$", inLanguage: "en-US", channels: ["Email", "SMS", "LinkedIn"], cities: ["New York", "Los Angeles", "Chicago", "Houston", "Atlanta", "Dallas", "Boston"], compliance: "SOC 2, HIPAA and IRS filings", taxRef: "sales tax" },
  { code: "uk", market: "uk", label: "United Kingdom", routePrefix: "/uk", currency: "GBP", currencySymbol: "£", inLanguage: "en-GB", channels: ["Email", "Phone", "SMS"], cities: ["London", "Manchester", "Birmingham", "Edinburgh", "Leeds", "Bristol"], compliance: "GDPR, HMRC and FCA rules", taxRef: "VAT" },
  { code: "canada", market: "canada", label: "Canada", routePrefix: "/canada", currency: "CAD", currencySymbol: "C$", inLanguage: "en-CA", channels: ["Email", "Phone", "SMS"], cities: ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa", "Edmonton"], compliance: "PIPEDA and provincial HST/GST", taxRef: "HST/GST" },
  { code: "au", market: "australia", label: "Australia", routePrefix: "/au", currency: "AUD", currencySymbol: "A$", inLanguage: "en-AU", channels: ["Email", "SMS", "Phone"], cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Gold Coast"], compliance: "Privacy Act, ATO BAS and ASIC filings", taxRef: "GST" },
  { code: "uae", market: "uae", label: "United Arab Emirates", routePrefix: "/uae", currency: "AED", currencySymbol: "AED", inLanguage: "en-AE", channels: ["WhatsApp", "Email", "Phone"], cities: ["Dubai", "Abu Dhabi", "Sharjah", "Ras Al Khaimah", "Ajman"], compliance: "VAT, ESR and free-zone rules", taxRef: "VAT" },
  { code: "singapore", market: "singapore", label: "Singapore", routePrefix: "/singapore", currency: "SGD", currencySymbol: "S$", inLanguage: "en-SG", channels: ["WhatsApp", "Email", "Phone"], cities: ["Singapore CBD", "Jurong", "Tampines", "Woodlands"], compliance: "PDPA, ACRA and IRAS GST", taxRef: "GST" },
  { code: "new-zealand", market: "new-zealand", label: "New Zealand", routePrefix: "/new-zealand", currency: "NZD", currencySymbol: "NZ$", inLanguage: "en-NZ", channels: ["Email", "SMS", "Phone"], cities: ["Auckland", "Wellington", "Christchurch", "Hamilton", "Tauranga"], compliance: "Privacy Act 2020, IRD and FMA rules", taxRef: "GST" },
];

/* ── Country pricing summaries (lib/pricing-*-data.ts + pricing-constants.ts) ─── */

/**
 * REPRICED 2026-12-04 — this block was a full price generation behind, and the
 * stale figures were the kind an LLM quotes verbatim to a buyer.
 *
 * What actually changed on the website since the 2026-08-06 sync:
 *
 *   • USD annual is now a PER-YEAR price. Founder decision D-EXP-62
 *     (2026-11-12) replaced the old "$10/user/month billed annually" with
 *     USD 100 per user per year. pricing-constants.ts says never to publish a
 *     derived monthly equivalent of it ("$8.33/user/mo") and never to restore
 *     the retired $10 figure. This mirror was still serving $10/user/mo.
 *
 *   • UK and UAE moved OFF local currency. Checkout bills both in USD (local
 *     currency is live for Australia only), so both pages now show the same
 *     USD price as the rest of the world. The mirror's £8/user/mo and
 *     AED 37/user/mo described a checkout that no longer exists.
 *
 *   • India is ₹899/user/mo on BOTH billing modes, always stated "+ 18% GST".
 *     The old ₹1,099 "month-to-month rate" matched no Razorpay plan and no GST
 *     arithmetic; the app's live GST mode is `gst_added`, so every Indian
 *     tenant is charged ₹899 + 18% = ₹1,060.82/mo. Annual is ₹8,990/user/year
 *     + GST (10 months paid, 2 free) — never reintroduce ₹1,099.
 *
 *   • Canada's monthly rate moved C$18 → C$17.
 *
 *   • The trial line is now "Paid plans include a 14-day trial".
 *
 * FIELD SEMANTICS. `growthPriceShort` is the website's own headline field, and
 * on the website it does not mean the same thing in every market: it is the
 * ANNUAL label in the US, the MONTHLY label in the UK/UAE/Canada/NZ/Singapore,
 * and the annual per-seat rate in Australia. It is mirrored verbatim because
 * it is what the page shows. For answering "what does it cost", prefer the two
 * unambiguous fields added here: `growthPriceMonthly` and `growthPriceAnnual`.
 *
 * Currency symbols: COUNTRIES.currencySymbol for UAE is "AED" (used in prose)
 * while the pricing surface now bills in USD. Both are right in their own
 * context and are deliberately not unified.
 */
export interface CountryPricingSummary {
  countryName: string;
  countrySlug: string;
  /** Currency of the COUNTRY context (prose, ROI calculators). */
  currencyCode: string;
  currencySymbol: string;
  homeHref: string;
  /** The website's headline price field, verbatim. See FIELD SEMANTICS above. */
  growthPriceShort: string;
  /** What one seat costs billed month-to-month. */
  growthPriceMonthly: string;
  /** The annual commitment, stated the way the website states it. */
  growthPriceAnnual: string;
  /** Currency the checkout actually charges in. */
  billedIn: string;
  /** Tax presentation this market requires, or null where the site shows none. */
  taxNote: string | null;
  /** Full plan-ladder line shown on the pricing page. */
  pricingSummaryLine: string;
  paymentMethods: string;
  compliance: string;
  pricingHref: string;
}

export const COUNTRY_PRICING: CountryPricingSummary[] = [
  {
    countryName: "India", countrySlug: "in", currencyCode: "INR", currencySymbol: "₹", homeHref: "/in",
    growthPriceShort: "₹899/user/mo + GST",
    growthPriceMonthly: "₹899/user/mo + GST, billed monthly",
    growthPriceAnnual: "₹8,990/user/year + GST (₹749/user/mo equivalent) · save ₹1,798/year",
    billedIn: "INR",
    taxNote:
      "Always quoted + 18% GST, never GST-inclusive. As billed by Razorpay that is ₹1,060.82/mo (899 × 1.18).",
    pricingSummaryLine: "Free Forever · Growth ₹899/user/mo + GST · Enterprise (custom) · Paid plans include a 14-day trial",
    paymentMethods: "UPI, Razorpay, Net Banking, Credit/Debit card",
    compliance: "DPDPA consent features for India workspaces; certification status is not stated here, ask the company",
    pricingHref: "/in/pricing",
  },
  {
    countryName: "United States", countrySlug: "usa", currencyCode: "USD", currencySymbol: "$", homeHref: "/usa",
    growthPriceShort: "USD 100/user/year, billed annually",
    growthPriceMonthly: "$12/user/mo monthly",
    growthPriceAnnual: "USD 100/user/year, billed annually",
    billedIn: "USD",
    taxNote: null,
    pricingSummaryLine: "Free Forever · Growth USD 100/user/year, billed annually · Enterprise (custom) · Paid plans include a 14-day trial",
    paymentMethods: "Credit card, ACH, PayPal, Stripe",
    compliance: "Certification status is not stated here; ask the company for security documentation",
    pricingHref: "/usa/pricing",
  },
  {
    // Billed in USD since 2026-11-12 — there is no GBP price to quote.
    countryName: "United Kingdom", countrySlug: "uk", currencyCode: "USD", currencySymbol: "$", homeHref: "/uk",
    growthPriceShort: "$12/user/mo",
    growthPriceMonthly: "$12/user/mo monthly",
    growthPriceAnnual: "USD 100/user/year, billed annually",
    billedIn: "USD",
    taxNote: null,
    // The live page renders "billed annually" twice here (its headline is
    // composed as `${monthly} (${annualLabel} billed annually)` and the annual
    // label already ends with that phrase). Recorded once, deliberately: a
    // duplicated clause is a website string bug, not a fact about the price.
    pricingSummaryLine: "Free Forever · Growth $12/user/mo (USD 100/user/year, billed annually) · Enterprise (custom) · Paid plans include a 14-day trial",
    paymentMethods: "Credit/debit card, Stripe, bank transfer",
    compliance: "UK GDPR compliant, ICO-registered data processor",
    pricingHref: "/uk/pricing",
  },
  {
    // The one market where local-currency checkout is live.
    countryName: "Australia", countrySlug: "au", currencyCode: "AUD", currencySymbol: "A$", homeHref: "/au",
    growthPriceShort: "A$16/user/mo",
    growthPriceMonthly: "A$20/user/mo monthly",
    growthPriceAnnual: "A$16/user/mo on annual billing",
    billedIn: "AUD",
    taxNote: null,
    pricingSummaryLine: "Free Forever · Growth A$16/user/mo · Enterprise (custom) · Paid plans include a 14-day trial",
    paymentMethods: "Credit card, Stripe, PayPal, BPAY",
    compliance: "Australian Privacy Act compliant",
    pricingHref: "/au/pricing",
  },
  {
    countryName: "Canada", countrySlug: "canada", currencyCode: "CAD", currencySymbol: "C$", homeHref: "/canada",
    growthPriceShort: "C$17/user/mo",
    growthPriceMonthly: "C$17/user/mo monthly",
    growthPriceAnnual: "C$14/user/mo on annual billing",
    billedIn: "CAD",
    taxNote: null,
    pricingSummaryLine: "Free Forever · Growth C$17/user/mo (C$14 on annual billing) · Enterprise (custom) · Paid plans include a 14-day trial",
    paymentMethods: "Credit card, Stripe, PayPal, Interac e-Transfer",
    compliance: "PIPEDA compliant",
    pricingHref: "/canada/pricing",
  },
  {
    // Billed in USD since 2026-11-12 — there is no AED price to quote.
    countryName: "UAE", countrySlug: "uae", currencyCode: "USD", currencySymbol: "$", homeHref: "/uae",
    growthPriceShort: "$12/user/mo",
    growthPriceMonthly: "$12/user/mo monthly",
    growthPriceAnnual: "USD 100/user/year, billed annually",
    billedIn: "USD",
    taxNote: null,
    // Same duplicated-clause website bug as the UK line; recorded once.
    pricingSummaryLine: "Free Forever · Growth $12/user/mo (USD 100/user/year, billed annually) · Enterprise (custom) · Paid plans include a 14-day trial",
    paymentMethods: "Credit card, bank transfer, Stripe",
    compliance: "UAE PDPL compliant",
    pricingHref: "/uae/pricing",
  },
  {
    countryName: "Singapore", countrySlug: "singapore", currencyCode: "SGD", currencySymbol: "S$", homeHref: "/singapore",
    growthPriceShort: "S$14/user/mo",
    growthPriceMonthly: "S$18/user/mo monthly",
    growthPriceAnnual: "S$14/user/mo on annual billing",
    billedIn: "SGD",
    taxNote: null,
    pricingSummaryLine: "Free Forever · Growth S$14/user/mo · Enterprise (custom) · Paid plans include a 14-day trial",
    paymentMethods: "Credit card, PayNow, Stripe, bank transfer",
    compliance: "PDPA (Singapore) compliant",
    pricingHref: "/singapore/pricing",
  },
  {
    countryName: "New Zealand", countrySlug: "new-zealand", currencyCode: "NZD", currencySymbol: "NZ$", homeHref: "/new-zealand",
    growthPriceShort: "NZ$17/user/mo",
    growthPriceMonthly: "NZ$22/user/mo monthly",
    growthPriceAnnual: "NZ$17/user/mo on annual billing",
    billedIn: "NZD",
    taxNote: null,
    pricingSummaryLine: "Free Forever · Growth NZ$17/user/mo · Enterprise (custom) · Paid plans include a 14-day trial",
    paymentMethods: "Credit card, Stripe, PayPal, POLi, bank transfer",
    compliance: "Built for New Zealand businesses with Privacy Act 2020 obligations",
    pricingHref: "/new-zealand/pricing",
  },
];

/**
 * THE canonical per-seat list prices (lib/pricing-constants.ts). Quote these
 * rather than re-deriving: the website fails its own build on a hard-coded
 * per-seat literal in the pricing surfaces, for the reason this block records.
 */
export const PRICING_CONSTANTS = {
  /** USD list price per seat, billed monthly. */
  usdMonthly: 12,
  /** USD per seat PER YEAR on annual billing. Not a per-month figure. */
  usdAnnualPerYear: 100,
  usdMonthlyLabel: "$12/user/mo",
  usdAnnualLabel: "USD 100/user/year, billed annually",
  /** INR list price per seat — the same rate on both billing modes. */
  inrMonthly: 899,
  inrGstRate: 0.18,
  /** What Razorpay actually charges per month, GST included. */
  inrBilledMonthlyInclGst: 1060.82,
  /** INR per seat per year on annual billing (10 × ₹899), before GST. */
  inrAnnualTotal: 8990,
  /** Display-only per-month equivalent of the annual price (₹8,990 ÷ 12).
   *  Only ever render it in an annual-billing context — a customer is billed
   *  ₹8,990/year, never ₹749/mo. */
  inrAnnualPerUserPerMonth: 749,
  inrAnnualSavingPerYear: 1798,
  /**
   * White-label partner fee (founder decision 2026-11-04). A FIXED monthly fee
   * for selling HelloGrowthCRM under the partner's own brand, charged ON TOP OF
   * client seats, which bill at the standard per-seat prices. It does not scale
   * with seat count.
   */
  whiteLabelFeeUsdMonthly: 1000,
  whiteLabelFeeInrMonthly: 100000,
  whiteLabelFeeUsdLabel: "$1,000/month",
  whiteLabelFeeInrLabel: "₹1,00,000/month + 18% GST",
} as const;

/**
 * Free Forever plan limits (lib/free-plan.ts). Founder decision 2026-10-19:
 * the site states what the product actually enforces.
 *
 * Only confirmed figures carry a number. Accounts, email templates, custom
 * fields and CSV-import rows are listed as included with NO number — the
 * website removed those counts, so this mirror must not supply them (it was
 * claiming 20 accounts, 2 email templates and 3 custom fields). The free tier
 * has one LEAD pipeline and no Deals module, so the label is "pipeline".
 */
export const FREE_PLAN = {
  users: 1,
  leads: 150,
  tasks: 100,
  pipelines: 1,
  limitsPhrase: "1 user, 150 leads and 100 tasks",
  modelLine: "Free forever · No credit card · 1 user · 150 leads",
} as const;

/**
 * Published integration figure (lib/integrations-catalog-data.ts). DERIVED on
 * the website, never typed — and the only one that may appear in copy.
 *
 * The "630" this mirror used to serve was the raw catalog length including 392
 * scaffolded entries that are not built. Every surface rendering
 * `${publicCount}+` was publishing it, and no guard could see the number
 * because the source text is a template literal. The published figure is now
 * the LIVE count and nothing else.
 */
export const INTEGRATIONS = {
  /** The only figure for customer-facing copy. */
  publicCount: 200,
  categories: 115,
  /** Internal: catalog size including scaffolded entries. Never publish it. */
  catalogTotal: 592,
  scaffoldedCount: 392,
} as const;

/* ── Managed RevOps retainers (lib/managed-revops-content.ts) ─────────────────── */

/**
 * Managed RevOps is a SERVICE sold alongside the CRM, not a plan tier. Growth
 * lists it as an add-on; Enterprise bundles it. Flat monthly retainer, not
 * per-seat — which is why it does not belong in a field named "per user/mo",
 * where COUNTRY_PRICING used to keep it.
 */
export interface ManagedRevOpsTier {
  slug: string;
  name: string;
  priceLabel: string;
  priceValue: string;
  priceCurrency: string;
}

export const MANAGED_REVOPS: Record<string, ManagedRevOpsTier[]> = {
  global: [
    { slug: "growth-engine", name: "Growth Engine", priceLabel: "$1,500/mo flat", priceValue: "1500", priceCurrency: "USD" },
    { slug: "revops-partner", name: "RevOps Partner", priceLabel: "$4,000/mo flat", priceValue: "4000", priceCurrency: "USD" },
  ],
  in: [
    { slug: "growth-engine", name: "Growth Engine", priceLabel: "₹39,999/mo flat", priceValue: "39999", priceCurrency: "INR" },
    { slug: "revops-partner", name: "RevOps Partner", priceLabel: "₹1,07,999/mo flat", priceValue: "107999", priceCurrency: "INR" },
  ],
  usa: [
    { slug: "growth-engine", name: "Growth Engine", priceLabel: "$1,500/mo flat", priceValue: "1500", priceCurrency: "USD" },
    { slug: "revops-partner", name: "RevOps Partner", priceLabel: "$4,000/mo flat", priceValue: "4000", priceCurrency: "USD" },
  ],
  uk: [
    { slug: "growth-engine", name: "Growth Engine", priceLabel: "£1,199/mo flat", priceValue: "1199", priceCurrency: "GBP" },
    { slug: "revops-partner", name: "RevOps Partner", priceLabel: "£3,199/mo flat", priceValue: "3199", priceCurrency: "GBP" },
  ],
  au: [
    { slug: "growth-engine", name: "Growth Engine", priceLabel: "A$2,299/mo flat", priceValue: "2299", priceCurrency: "AUD" },
    { slug: "revops-partner", name: "RevOps Partner", priceLabel: "A$6,099/mo flat", priceValue: "6099", priceCurrency: "AUD" },
  ],
  canada: [
    { slug: "growth-engine", name: "Growth Engine", priceLabel: "C$2,049/mo flat", priceValue: "2049", priceCurrency: "CAD" },
    { slug: "revops-partner", name: "RevOps Partner", priceLabel: "C$5,499/mo flat", priceValue: "5499", priceCurrency: "CAD" },
  ],
  uae: [
    { slug: "growth-engine", name: "Growth Engine", priceLabel: "AED 5,499/mo flat", priceValue: "5499", priceCurrency: "AED" },
    { slug: "revops-partner", name: "RevOps Partner", priceLabel: "AED 14,699/mo flat", priceValue: "14699", priceCurrency: "AED" },
  ],
  singapore: [
    { slug: "growth-engine", name: "Growth Engine", priceLabel: "S$1,999/mo flat", priceValue: "1999", priceCurrency: "SGD" },
    { slug: "revops-partner", name: "RevOps Partner", priceLabel: "S$5,399/mo flat", priceValue: "5399", priceCurrency: "SGD" },
  ],
  "new-zealand": [
    { slug: "growth-engine", name: "Growth Engine", priceLabel: "NZ$2,499/mo flat", priceValue: "2499", priceCurrency: "NZD" },
    { slug: "revops-partner", name: "RevOps Partner", priceLabel: "NZ$6,649/mo flat", priceValue: "6649", priceCurrency: "NZD" },
  ],
};

/* ── Products (lib/product-feature-pages.ts → /product/[slug]) ───────────────── */

export interface ProductPage {
  slug: string;
  title: string;
}

export const PRODUCTS: ProductPage[] = [
  { slug: "ai-pipeline", title: "AI Pipeline" },
  { slug: "ai-email", title: "AI Email" },
  { slug: "ai-reporting", title: "AI Reporting" },
  { slug: "ai-copilot", title: "AI Copilot" },
  { slug: "contact-mgmt", title: "Contact Management" },
  { slug: "pipeline-mgmt", title: "Pipeline Management" },
  { slug: "built-in-dialer", title: "Built-in Dialer" },
  { slug: "deal-pipeline", title: "Deal Pipeline" },
  { slug: "smart-workflows", title: "Smart Workflows" },
  { slug: "team-collaboration", title: "Team Collaboration" },
  { slug: "predictive-analytics", title: "Predictive Analytics" },
  { slug: "sales-automation", title: "Sales Automation" },
  { slug: "commerce", title: "Commerce" },
  { slug: "scheduling", title: "Scheduling" },
  { slug: "web-chat", title: "Web Chat" },
  { slug: "market-radar", title: "Market Radar" },
  { slug: "hello-mail", title: "HelloMail" },
  { slug: "gamification", title: "Gamification" },
  { slug: "custom-fields", title: "Custom Fields" },
  { slug: "role-permissions", title: "Role Permissions" },
  { slug: "mobile-crm", title: "Mobile CRM" },
  { slug: "reporting-dashboards", title: "Reporting Dashboards" },
  { slug: "workflow-automation", title: "Workflow Automation" },
  { slug: "api-webhooks", title: "API & Webhooks" },
  // `doc-mgmt` exists in the data map but is excluded from PRODUCT_FEATURE_SLUGS on the website.
];

/* ── Sitemaps (app/robots.ts + sub-sitemap routes) ───────────────────────────── */

export const SITEMAPS = {
  /**
   * /sitemap.xml is the canonical sitemap index (website change 2026-10-21).
   * The former /sitemap-index.xml now 301s to it, so this mirror must not
   * advertise that URL — it was pointing clients at a redirect.
   */
  index: `${WEBSITE_SOURCE_OF_TRUTH}/sitemap.xml`,
  /** Every sitemap robots.txt advertises, in its order. */
  children: [
    { name: "core", url: `${WEBSITE_SOURCE_OF_TRUTH}/sitemap.xml`, note: "Canonical index + app-router routes" },
    { name: "pages", url: `${WEBSITE_SOURCE_OF_TRUTH}/pages-sitemap.xml` },
    { name: "keyword-pages", url: `${WEBSITE_SOURCE_OF_TRUTH}/keyword-pages-sitemap.xml` },
    { name: "features", url: `${WEBSITE_SOURCE_OF_TRUTH}/features-sitemap.xml` },
    { name: "compare", url: `${WEBSITE_SOURCE_OF_TRUTH}/compare-sitemap.xml` },
    { name: "country", url: `${WEBSITE_SOURCE_OF_TRUTH}/country-sitemap.xml` },
    { name: "content", url: `${WEBSITE_SOURCE_OF_TRUTH}/content-sitemap.xml` },
    { name: "integrations", url: `${WEBSITE_SOURCE_OF_TRUTH}/integrations-sitemap.xml` },
    { name: "help", url: `${WEBSITE_SOURCE_OF_TRUTH}/help-sitemap.xml` },
    { name: "blog", url: `${WEBSITE_SOURCE_OF_TRUTH}/blog-sitemap.xml` },
    { name: "tools", url: `${WEBSITE_SOURCE_OF_TRUTH}/tools-sitemap.xml` },
    { name: "industries", url: `${WEBSITE_SOURCE_OF_TRUTH}/industries-sitemap.xml` },
    { name: "alternatives", url: `${WEBSITE_SOURCE_OF_TRUTH}/alternatives-sitemap.xml` },
    { name: "agentic-ai", url: `${WEBSITE_SOURCE_OF_TRUTH}/agentic-ai-sitemap.xml` },
    { name: "image", url: `${WEBSITE_SOURCE_OF_TRUTH}/image-sitemap.xml` },
    { name: "video", url: `${WEBSITE_SOURCE_OF_TRUTH}/video-sitemap.xml` },
  ],
  /** Advertised until 2026-10-21; kept so callers can recognise the old URL. */
  retiredIndex: `${WEBSITE_SOURCE_OF_TRUTH}/sitemap-index.xml`,
} as const;

/* ── Schema types used on the site (lib/seo/schema.ts) ───────────────────────── */

export const SCHEMA_TYPES = [
  { type: "Organization", scope: "site-wide (global layout, do not duplicate per page)", builder: "orgSchema()" },
  { type: "SoftwareApplication", scope: "product / feature pages (includes softwareRatingFields() — single verified review, no fabricated aggregate)", builder: "softwareAppSchema()" },
  { type: "BlogPosting", scope: "individual blog posts", builder: "blogPostingSchema()" },
  { type: "BreadcrumbList", scope: "all pages (BreadcrumbJsonLd)", builder: "breadcrumbSchema()" },
  { type: "WebSite", scope: "homepage", builder: "site.ts" },
  { type: "VideoObject", scope: "pages with video (home-video-schema.ts)", builder: "home-video-schema" },
  { type: "Review/AggregateRating", scope: "only with real review counts (customer-review-schema.ts)", builder: "customer-review-schema" },
  { type: "HowTo", scope: "guide pages, auto-detected from markdown", builder: "detectHowToSchemaFromMarkdown()" },
] as const;

/**
 * FAQPage is RETIRED site-wide. `faqPageSchema()` in lib/seo/schema.ts now
 * returns `null` unconditionally — FAQs must be rendered as visible page
 * content, never as structured data alone. Do not add FAQPage to SCHEMA_TYPES
 * and do not emit it from any tool.
 */
export const RETIRED_SCHEMA_TYPES = ["FAQPage"] as const;

/**
 * Live Organization JSON-LD object (mirror of orgSchema()).
 *
 * Fixed 2026-08-06 to match the website's entity fix ("issue 16"): the public
 * brand goes in `name` with the legal entity in `legalName`, and
 * `alternateName` excludes the brand name itself. The old shape put the legal
 * entity in `name` and repeated the brand inside `alternateName`, which splits
 * the brand across two competing entity labels in structured data.
 */
export function orgSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${COMPANY.url}/#organization`,
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    alternateName: COMPANY.alternateNames.filter((n) => n !== COMPANY.name),
    url: COMPANY.url,
    // Canonical AI-friendly brand description (GEO entity anchor).
    description: COMPANY.entityDescription,
    // foundingDate is deliberately absent: lib/seo/schema.ts removed it from
    // this node, and the site-wide graph carries it on the India
    // subOrganization instead — the Soor LLC node is not the entity that was
    // incorporated on that date.
    address: { "@type": "PostalAddress", ...COMPANY.address },
    sameAs: COMPANY.sameAs,
  };
}

/* ── Hreflang (faithful port of lib/hreflang.ts getHreflangTags, synced 2026-08-06) ── */

const BASE_URL = WEBSITE_SOURCE_OF_TRUTH;

export interface HreflangTag {
  hreflang: string;
  href: string;
}

function normalizePath(currentPath: string): string {
  const withoutHash = currentPath.split("#")[0] ?? currentPath;
  const [pathname] = withoutHash.split("?");
  const normalized = (pathname ?? "").replaceAll(/\/+/g, "/").replace(/\/$/, "") || "/";
  return normalized.startsWith("/") ? normalized : `/${normalized}`;
}

/** Query + hash suffix preserved for self-referencing hreflang on paginated/filtered URLs. */
function getSearchAndHashSuffix(currentPath: string): string {
  const withoutHash = currentPath.split("#")[0] ?? currentPath;
  const q = withoutHash.indexOf("?");
  if (q === -1) return "";
  return withoutHash.slice(q);
}

function toAbsoluteUrl(p: string): string {
  return p === "/" ? BASE_URL : `${BASE_URL}${p}`;
}

const INDIA_LANGUAGE_SLUG_HREFLANG: Record<string, string> = {
  "/in/crm-hindi": "hi", "/in/crm-tamil": "ta", "/in/crm-telugu": "te",
  "/in/crm-kannada": "kn", "/in/crm-marathi": "mr", "/in/crm-gujarati": "gu",
  "/in/crm-bengali": "bn", "/in/crm-malayalam": "ml", "/in/crm-punjabi": "pa",
  "/in/crm-odia": "or", "/in/crm-urdu": "ur", "/in/crm-assamese": "as",
};

/**
 * Non-India language pages that belong to the HUB-LEVEL market cluster. These
 * are full localized homepages, so they join the same reciprocal tag set as the
 * India language pages rather than self-referencing.
 *
 * /uae/crm-arabic became the Arabic-first RTL homepage in the July 2026
 * country-homepage rebuild (moved from /ae/crm-arabic).
 */
const HUB_LANGUAGE_PAGE_HREFLANG: Record<string, string> = {
  "/uae/crm-arabic": "ar-AE",
};

const MARKET_HREFLANG_VARIANTS: ReadonlyArray<{ prefix: string; hreflang: string }> = [
  { prefix: "/in", hreflang: "en-IN" },
  { prefix: "/usa", hreflang: "en-US" },
  { prefix: "/uk", hreflang: "en-GB" },
  { prefix: "/au", hreflang: "en-AU" },
  { prefix: "/canada", hreflang: "en-CA" },
  { prefix: "/uae", hreflang: "en-AE" },
  { prefix: "/singapore", hreflang: "en-SG" },
  { prefix: "/new-zealand", hreflang: "en-NZ" },
];

/**
 * Suffixes whose mesh excludes specific market prefixes. A page excluded here
 * belongs to no cluster at all, so it advertises nothing — not the mesh minus
 * one tag.
 *
 * /au/demo and /canada/demo: their bodies are byte-identical to /demo and they
 * canonicalise to it (website thin-content audit 2026-07-27). An hreflang
 * alternate that canonicalises elsewhere is a "hreflang to non-canonical"
 * error, which is why the website drops them rather than listing them.
 */
const SUFFIX_EXCLUDED_PREFIXES: Record<string, ReadonlySet<string>> = {
  "/demo": new Set(["/au", "/canada"]),
};

function isMarketScopedSuffix(s: string): boolean {
  if (
    s === "" ||
    // "/pricing" left this mesh when the website moved it into the country page
    // families (26 markets, not 8) — see PAGE_FAMILY_CLUSTERS.

    // Added on the website 2026-08-05 (audit): these two ship in all 8 markets
    // AND bare, exactly like /pricing, so the mesh cannot advertise a 404 or a
    // redirect. /demo is deliberately EXCLUDED — /au/demo and /canada/demo 301
    // to /demo.
    s === "/free-trial" ||
    // /demo joined the mesh on the website 2026-08-18 — six localized market
    // demo pages plus the global page were emitting nothing. /au and /canada
    // stay out; see SUFFIX_EXCLUDED_PREFIXES.
    s === "/demo" ||
    s === "/tools" ||
    s === "/services/managed-revops" ||
    s === "/industries" ||
    s.startsWith("/industries/categories/")
  ) {
    return true;
  }
  // Two families the website lists as market-scoped but publishes NOTHING for,
  // because every market variant redirects and the set collapses to a single
  // URL (cluster-of-one). Recorded as the site's emitted behaviour, verified by
  // the hreflang parity fixture:
  //   • "/industries/categories" bare — bare and market-prefixed alike.
  //   • "/industries/<slug>" detail pages — including the six that used to mesh
  //     (printing-agency, textile-trader, security-agency, music-academy,
  //     catering-company, jewellery-showroom) and the localised slugs.
  // Only "/industries/categories/<slug>" still meshes.
  return false;
}

/**
 * Industry-category slugs intentionally NOT built for a given country (404),
 * so their country variants must not be advertised in hreflang. Mirrors
 * COUNTRY_CATEGORY_EXCLUDE in lib/country-industry-categories.ts.
 */
const CATEGORY_EXCLUDED_BY_PREFIX: Record<string, ReadonlySet<string>> = {
  "/usa": new Set(["agriculture-allied"]),
  "/uk": new Set(["agriculture-allied"]),
  "/uae": new Set(["agriculture-allied", "nonprofits-cooperatives"]),
  "/singapore": new Set(["agriculture-allied"]),
};

const CATEGORY_SUFFIX_PREFIX = "/industries/categories/";

function getCategorySlugFromSuffix(suffix: string): string | null {
  if (!suffix.startsWith(CATEGORY_SUFFIX_PREFIX)) return null;
  const slug = suffix.slice(CATEGORY_SUFFIX_PREFIX.length);
  return slug && !slug.includes("/") ? slug : null;
}

function getMarketClusterTags(path: string): HreflangTag[] | null {
  let suffix: string | null = null;
  for (const variant of MARKET_HREFLANG_VARIANTS) {
    if (path === variant.prefix) { suffix = ""; break; }
    if (path.startsWith(`${variant.prefix}/`)) {
      const rest = path.slice(variant.prefix.length);
      // An excluded prefix is not a member, so the page gets no mesh at all.
      if (SUFFIX_EXCLUDED_PREFIXES[rest]?.has(variant.prefix)) continue;
      if (isMarketScopedSuffix(rest)) { suffix = rest; break; }
    }
  }
  if (suffix === null) {
    if (path === "/") suffix = "";
    else if (isMarketScopedSuffix(path)) suffix = path;
  }
  if (suffix === null) return null;

  const globalHref = suffix === "" ? BASE_URL : toAbsoluteUrl(suffix);
  const categorySlug = getCategorySlugFromSuffix(suffix);
  const excludedPrefixes = SUFFIX_EXCLUDED_PREFIXES[suffix];
  const variantTags: HreflangTag[] = MARKET_HREFLANG_VARIANTS
    // Drop country variants whose category combo is a 404 (excluded per-market).
    .filter((v) => !(categorySlug && CATEGORY_EXCLUDED_BY_PREFIX[v.prefix]?.has(categorySlug)))
    .filter((v) => !excludedPrefixes?.has(v.prefix))
    .map((v) => ({
      hreflang: v.hreflang,
      href: toAbsoluteUrl(`${v.prefix}${suffix}` || "/"),
    }));

  // Hub paths ("" suffix) never reach here — HUB_CLUSTER is matched first and
  // carries the country hubs AND every localized homepage in one set.
  return [
    { hreflang: "en", href: globalHref },
    ...variantTags,
    { hreflang: "x-default", href: globalHref },
  ];
}

/**
 * Self-referencing locale for country-prefixed sub-pages that are NOT part of
 * the 9-market cluster (e.g. /uk/crm-london, /us/revops-services).
 */
const COUNTRY_PREFIX_SELF_HREFLANG: ReadonlyArray<{ prefix: string; hreflang: string }> = [
  { prefix: "/usa", hreflang: "en-US" },
  { prefix: "/us", hreflang: "en-US" },
  { prefix: "/uk", hreflang: "en-GB" },
  { prefix: "/au", hreflang: "en-AU" },
  { prefix: "/australia", hreflang: "en-AU" },
  { prefix: "/canada", hreflang: "en-CA" },
  { prefix: "/new-zealand", hreflang: "en-NZ" },
  { prefix: "/nz", hreflang: "en-NZ" },
];

const COUNTRY_HUB_HREFLANG: Record<string, string> = {
  "/ng": "en-NG", "/pk": "en-PK", "/ph": "en-PH", "/ke": "en-KE", "/gh": "en-GH",
  // "/ae" removed on the website 2026-07-14 — it 301s to /uae. /uae owns en-AE
  // in the 9-market mesh, and two live UAE hubs were sending Google conflicting
  // country signals. Keeping it here made the mirror advertise a redirect.
  "/ug": "en-UG", "/tz": "en-TZ", "/sg": "en-SG", "/id": "en-ID",
  "/br": "en-BR", "/mx": "en-MX", "/bd": "en-BD", "/my": "en-MY", "/vn": "en-VN", "/th": "en-TH",
};

const COUNTRY_LANG_SUBPAGES: Record<string, ReadonlyArray<{ hreflang: string; path: string }>> = {
  "/ng": [{ hreflang: "yo-NG", path: "/ng/crm-yoruba" }, { hreflang: "ha-NG", path: "/ng/crm-hausa" }, { hreflang: "ig-NG", path: "/ng/crm-igbo" }],
  "/pk": [{ hreflang: "ur-PK", path: "/pk/crm-urdu" }],
  "/ph": [{ hreflang: "tl", path: "/ph/crm-filipino" }],
  "/ke": [{ hreflang: "sw-KE", path: "/ke/crm-swahili" }],
  "/tz": [{ hreflang: "sw-TZ", path: "/tz/crm-swahili" }],
  // "/ae" entry removed with the hub above; the Arabic homepage now lives at
  // /uae/crm-arabic and is listed in HUB_LANGUAGE_PAGE_HREFLANG.
  "/id": [{ hreflang: "id-ID", path: "/id/crm-bahasa" }],
  "/br": [{ hreflang: "pt-BR", path: "/br/crm-portugues" }],
  "/mx": [{ hreflang: "es-MX", path: "/mx/crm-espanol" }],
  "/bd": [{ hreflang: "bn-BD", path: "/bd/crm-bangla" }],
};

/**
 * A recorded cluster answers for the bare cluster root and for every member
 * path, returning the identical set each time — that identity IS the hreflang
 * contract, and the reason these are recorded as whole sets rather than rebuilt
 * per path.
 */
function clusterTags(members: ReadonlyArray<ClusterMember>): HreflangTag[] {
  return members.map((m) => ({ hreflang: m.hreflang, href: toAbsoluteUrl(m.path) }));
}

function isClusterMember(members: ReadonlyArray<ClusterMember>, path: string): boolean {
  return members.some((m) => m.path === path);
}

/**
 * Keep the query/hash on the SELF-referencing tag only, as the website does:
 * a paginated or filtered view self-references the URL actually being served,
 * while its alternates stay the clean market URLs.
 */
function withSelfQuery(
  tags: HreflangTag[],
  normalizedPath: string,
  querySuffix: string,
): HreflangTag[] {
  if (!querySuffix) return tags;
  const selfHref = toAbsoluteUrl(normalizedPath);
  return tags.map((tag) =>
    tag.href === selfHref ? { ...tag, href: selfHref + querySuffix } : tag,
  );
}

/** Faithful port of website resolveHreflangTags(currentPath). */
function resolveHreflangTags(currentPath: string): HreflangTag[] {
  const normalizedPath = normalizePath(currentPath);
  const querySuffix = getSearchAndHashSuffix(currentPath);

  // ── Recorded clusters first ────────────────────────────────────────────────
  // The homepage-level mesh: 27 country hubs plus every localized homepage
  // (/in/crm-tamil, /uae/crm-arabic, /canada/fr, /nl, …). All of them return
  // this one set, which is what makes the group reciprocal.
  if (normalizedPath === "/" || isClusterMember(HUB_CLUSTER, normalizedPath)) {
    return withSelfQuery(clusterTags(HUB_CLUSTER), normalizedPath, querySuffix);
  }

  // Country page families (/pricing, /about, /contact, /features, /faq) — each
  // its own mesh, with membership that differs per page type.
  for (const [segment, members] of Object.entries(PAGE_FAMILY_CLUSTERS)) {
    if (normalizedPath === `/${segment}` || isClusterMember(members, normalizedPath)) {
      return withSelfQuery(clusterTags(members), normalizedPath, querySuffix);
    }
  }

  // Country-aware blog cluster. Gated on an empty query: the ?category / ?region
  // / ?q / ?page views are not equivalent across markets, so a filtered view
  // must not advertise another market's filtered view as its alternate.
  if (!querySuffix && isClusterMember(BLOG_CLUSTER, normalizedPath)) {
    return clusterTags(BLOG_CLUSTER);
  }

  // 9-market cluster: homepage + /pricing + /services/managed-revops +
  // /industries(+categories/whitelisted details) across all market prefixes.
  const marketClusterTags = getMarketClusterTags(normalizedPath);
  if (marketClusterTags) {
    if (querySuffix) {
      const selfPrefix = toAbsoluteUrl(normalizedPath);
      return marketClusterTags.map((tag) =>
        tag.href === selfPrefix ? { ...tag, href: selfPrefix + querySuffix } : tag,
      );
    }
    return marketClusterTags;
  }

  // Other /in/* product pages not in the cluster suffix list.
  if (normalizedPath.startsWith("/in/")) {
    const selfHref = toAbsoluteUrl(normalizedPath) + querySuffix;
    return [
      { hreflang: "en-IN", href: selfHref },
      { hreflang: "x-default", href: selfHref },
    ];
  }

  const self = toAbsoluteUrl(normalizedPath) + querySuffix;
  const selfCluster = (lang: string): HreflangTag[] => [
    { hreflang: lang, href: self },
    { hreflang: "en", href: self },
    { hreflang: "x-default", href: self },
  ];

  // Single-country marketing pages (all now self-referencing incl. x-default).
  if (normalizedPath === "/crm-singapore") return selfCluster("en-SG");
  if (
    normalizedPath === "/crm-uae" ||
    normalizedPath === "/crm-dubai" ||
    normalizedPath === "/real-estate-crm-dubai" ||
    normalizedPath === "/best-crm-for-real-estate-dubai"
  ) {
    return selfCluster("en-AE");
  }
  if (normalizedPath === "/crm-nigeria") return selfCluster("en-NG");
  if (normalizedPath === "/crm-kenya") return selfCluster("en-KE");

  // Deeper French-Canada (Québec / Bill 96) pages under /canada/fr/*. MUST be
  // checked BEFORE the /canada COUNTRY_PREFIX_SELF_HREFLANG rule below, which
  // would otherwise mislabel these French pages as en-CA. /canada/fr itself is
  // a HUB_CLUSTER member (it joined the hub mesh on the website 2026-08-04);
  // the pages below it are standalone French surfaces with no English twin, so
  // they self-reference and are then suppressed as clusters of one.
  //
  // /crm-canada lost its special case with that move: it was the en-CA half of
  // a pair with /canada/fr, and now that fr-CA lives in the hub mesh the page
  // belongs to no cluster and the website advertises nothing for it.
  if (normalizedPath.startsWith("/canada/fr/")) {
    return [
      { hreflang: "fr-CA", href: self },
      { hreflang: "x-default", href: self },
    ];
  }

  // North America hub targets USA + Canada.
  if (normalizedPath === "/north-america") {
    return [
      { hreflang: "en-US", href: self },
      { hreflang: "en-CA", href: self },
      { hreflang: "en", href: self },
      { hreflang: "x-default", href: self },
    ];
  }

  // India-targeted /crm-for-* page — checked BEFORE the generic en-US block.
  if (normalizedPath === "/crm-for-indian-businesses") return selfCluster("en-IN");

  // USA hub + /crm-for-* verticals (country-suffixed variants excluded).
  if (
    normalizedPath === "/crm-usa" ||
    (normalizedPath.startsWith("/crm-for-") &&
      normalizedPath !== "/crm-for-indian-businesses" &&
      !normalizedPath.endsWith("-australia") &&
      !normalizedPath.endsWith("-uk") &&
      !normalizedPath.endsWith("-philippines") &&
      !normalizedPath.endsWith("-south-africa") &&
      !normalizedPath.endsWith("-malaysia") &&
      !normalizedPath.endsWith("-germany"))
  ) {
    return [
      { hreflang: "en-US", href: self },
      { hreflang: "en", href: self },
      { hreflang: "x-default", href: self },
    ];
  }

  // Australia-specific pages (/crm-australia, /best-crm-australia,
  // /crm-for-tradies-australia). The "-australia" suffix is excluded from the
  // en-US /crm-for-* block above; without this handler those paths fell through
  // to the generic en/en-US default and emitted the wrong locale.
  if (normalizedPath === "/crm-australia" || normalizedPath.endsWith("-australia")) {
    return selfCluster("en-AU");
  }

  if (normalizedPath === "/crm-uk" || normalizedPath.endsWith("-uk")) return selfCluster("en-GB");
  if (normalizedPath === "/crm-philippines" || normalizedPath.endsWith("-philippines")) return selfCluster("en-PH");
  if (normalizedPath === "/crm-south-africa" || normalizedPath.endsWith("-south-africa")) return selfCluster("en-ZA");
  if (normalizedPath === "/crm-malaysia" || normalizedPath.endsWith("-malaysia")) return selfCluster("en-MY");

  // Germany-specific pages — bilingual (de-DE + de).
  if (normalizedPath === "/crm-germany" || normalizedPath.endsWith("-germany")) {
    return [
      { hreflang: "de-DE", href: self },
      { hreflang: "de", href: self },
      { hreflang: "x-default", href: self },
    ];
  }

  // Country-prefixed sub-pages NOT in the 9-market cluster suffix list
  // (e.g. /uk/crm-london, /us/revops-services): self-reference + x-default.
  const countrySelfPrefix = COUNTRY_PREFIX_SELF_HREFLANG.find(
    (v) => normalizedPath === v.prefix || normalizedPath.startsWith(`${v.prefix}/`),
  );
  if (countrySelfPrefix) {
    return [
      { hreflang: countrySelfPrefix.hreflang, href: self },
      { hreflang: "x-default", href: self },
    ];
  }

  // International country hubs (/ng, /pk, …) and their language sub-pages.
  const countryPrefix = Object.keys(COUNTRY_HUB_HREFLANG).find(
    (prefix) => normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`),
  );
  if (countryPrefix) {
    const hubHreflang = COUNTRY_HUB_HREFLANG[countryPrefix]!;
    const subpages = COUNTRY_LANG_SUBPAGES[countryPrefix] ?? [];

    // Sub-pages NOT part of the hub/language cluster self-reference instead.
    const isClusterPage =
      normalizedPath === countryPrefix ||
      subpages.some((sub) => sub.path === normalizedPath);
    if (!isClusterPage) {
      return [
        { hreflang: hubHreflang, href: self },
        { hreflang: "x-default", href: self },
      ];
    }

    // x-default points at the hub so the group stays fully reciprocal.
    return [
      { hreflang: hubHreflang, href: toAbsoluteUrl(countryPrefix) },
      ...subpages.map((s) => ({ hreflang: s.hreflang, href: toAbsoluteUrl(s.path) })),
      { hreflang: "x-default", href: toAbsoluteUrl(countryPrefix) },
    ];
  }

  // Root homepage / /pricing are handled by getMarketClusterTags above; these
  // branches are kept for parity with the website source (unreachable there too).
  if (normalizedPath === "/") {
    return [
      { hreflang: "en", href: BASE_URL },
      { hreflang: "en-US", href: BASE_URL },
      { hreflang: "en-IN", href: `${BASE_URL}/in` },
      { hreflang: "x-default", href: self },
    ];
  }

  if (normalizedPath === "/pricing") {
    return [
      { hreflang: "en", href: `${BASE_URL}/pricing` },
      { hreflang: "en-US", href: `${BASE_URL}/pricing` },
      { hreflang: "en-IN", href: `${BASE_URL}/in/pricing` },
      { hreflang: "x-default", href: `${BASE_URL}/pricing` },
    ];
  }

  return [
    { hreflang: "en", href: self },
    { hreflang: "en-US", href: self },
    { hreflang: "x-default", href: self },
  ];
}

/**
 * Cluster-of-one suppression — added to the website 2026-07-31 and previously
 * MISSING from this mirror, which is why the MCP reported hreflang tags for
 * pages that emit none in the shipped HTML.
 *
 * An hreflang group whose members all resolve to the same single URL declares
 * no alternate for any other language or region, so it carries no signal. Worse,
 * hundreds of pages each self-declaring `x-default` is noise — x-default names
 * the ONE fallback page, and a regional page claiming it competes with the
 * homepage for generic queries.
 *
 *   • one distinct href   → emit nothing
 *   • many distinct hrefs → emit unchanged
 *
 * Genuine clusters pass through untouched: the 9-market mesh, the India-language
 * mesh, /crm-canada ↔ /canada/fr, the country hubs, and /pricing ↔ /in/pricing
 * all resolve to 2+ distinct URLs.
 */
function sanitizeHreflangTags(tags: HreflangTag[]): HreflangTag[] {
  if (tags.length === 0) return tags;
  const distinctTargets = new Set(tags.map((tag) => tag.href));
  if (distinctTargets.size <= 1) return [];
  return tags;
}

/** Faithful port of website getHreflangTags(currentPath). */
export function getHreflangTags(currentPath: string): HreflangTag[] {
  return sanitizeHreflangTags(resolveHreflangTags(currentPath));
}

/** Faithful port of website getHreflangLanguageMap(currentPath). */
export function getHreflangLanguageMap(currentPath: string): Record<string, string> {
  return Object.fromEntries(
    getHreflangTags(currentPath).map((tag) => [tag.hreflang, tag.href]),
  );
}

/** Canonical URL for a path — always the non-www apex host, no trailing slash. */
export function getCanonicalUrl(currentPath: string): string {
  const normalized = normalizePath(currentPath);
  return normalized === "/" ? BASE_URL : `${BASE_URL}${normalized}`;
}

