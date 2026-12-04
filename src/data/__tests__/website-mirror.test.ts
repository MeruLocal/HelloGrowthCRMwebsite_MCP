import { describe, expect, it } from "vitest";
import {
  COMPANY,
  CONTACTS,
  COUNTRIES,
  COUNTRY_PRICING,
  MANAGED_REVOPS,
  PRODUCTS,
  SITEMAPS,
  SCHEMA_TYPES,
  RETIRED_SCHEMA_TYPES,
  SUPPORT_HOURS,
  SYNCED_AT,
  getRegionalContact,
  getSupportHours,
  getCanonicalUrl,
  getHreflangTags,
  getHreflangLanguageMap,
  orgSchema,
} from "../website-mirror.js";

describe("static data integrity", () => {
  it("exposes a stable sync date and source of truth", () => {
    expect(SYNCED_AT).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(COMPANY.url).toBe("https://hellogrowthcrm.com");
  });

  it("ships eight country markets each with a matching pricing row", () => {
    expect(COUNTRIES).toHaveLength(8);
    for (const c of COUNTRIES) {
      const pricing = COUNTRY_PRICING.find((p) => p.countrySlug === c.code);
      expect(pricing, `pricing for ${c.code}`).toBeTruthy();
    }
  });

  it("has a non-empty product catalogue and sitemap children", () => {
    expect(PRODUCTS.length).toBeGreaterThan(10);
    expect(SITEMAPS.children.length).toBeGreaterThan(0);
    expect(SCHEMA_TYPES.length).toBeGreaterThan(0);
    // IN, US and GLOBAL desks (GLOBAL mirrors GLOBAL_CONTACT on the website).
    expect(CONTACTS).toHaveLength(3);
  });

  it("never advertises FAQPage — it is retired site-wide", () => {
    expect(RETIRED_SCHEMA_TYPES).toContain("FAQPage");
    expect(SCHEMA_TYPES.map((s) => s.type)).not.toContain("FAQPage");
  });

  it("publishes only public profile URLs in sameAs", () => {
    for (const url of COMPANY.sameAs) {
      expect(url, `${url} must not be a logged-in-only URL`).not.toMatch(/\/admin\//);
    }
    // The LinkedIn entry is the public vanity URL, not the numeric admin page.
    expect(COMPANY.sameAs[0]).toBe("https://www.linkedin.com/company/hellogrowthcrm/");
    // Software Advice moved to the numeric Gartner listing ID; the old slug 404s.
    expect(COMPANY.sameAs).toContain(
      "https://www.softwareadvice.com/product/539392-HelloGrowthCRM/",
    );
    // 2026-08-31: this GitHub URL 404s. A dead entry in sameAs breaks the exact
    // entity link it was added to make, and does it silently.
    expect(COMPANY.sameAs).not.toContain("https://github.com/hellogrowthcrm");
    expect(COMPANY.sameAs).toContain("https://github.com/hellocrmmerufintech-star");
  });

  it("spells each social account the same way in sameAs and brand", () => {
    // The failure this guards is the one sameAs exists to prevent: the same
    // account written two different ways across surfaces. GitHub had it (a 404ing
    // URL in sameAs, a working one in brand) and YouTube acquired it when the
    // channel-ID form was added to sameAs while brand kept the @handle.
    expect(COMPANY.sameAs).toContain(COMPANY.brand.github);
    expect(COMPANY.sameAs).toContain(COMPANY.brand.youtube);
    expect(COMPANY.sameAs).toContain(COMPANY.brand.linkedin);
    expect(COMPANY.sameAs).toContain(COMPANY.brand.x);
  });
});

describe("COUNTRY_PRICING", () => {
  it("quotes the Growth CRM plan per user, not the Managed RevOps retainer", () => {
    const usa = COUNTRY_PRICING.find((p) => p.countrySlug === "usa")!;
    expect(usa.growthPriceShort).toBe("$10/user/mo");
    // Matches hellocrm billing: $10/mo monthly, $100/yr annual (migration 20260706032000).
    expect(usa.growthPriceMonthly).toBe("$10/user/mo monthly ($100/user/yr annual)");
    // Regression guard: the retainer figures must never reappear here.
    for (const row of COUNTRY_PRICING) {
      expect(row.growthPriceShort ?? "", `${row.countrySlug} looks like a retainer`).not.toMatch(
        /[\d,]{4,}/,
      );
    }
  });

  it("never republishes a retired price", () => {
    const everyPriceString = COUNTRY_PRICING.flatMap((row) => [
      row.growthPriceShort,
      row.growthPriceMonthly,
      row.growthPriceAnnual,
      row.pricingSummaryLine,
    ]).join(" ");
    // "₹1,099" matched no Razorpay plan and no GST arithmetic. It was served
    // by this mirror for months; pricing-constants.ts forbids it returning.
    expect(everyPriceString).not.toContain("₹1,099");
    // Never publish a derived monthly equivalent of the USD annual price.
    expect(everyPriceString).not.toContain("$8.33");
  });

  it("bills the UK and UAE in USD, with no local-currency price", () => {
    // UAE is billed in USD at $12/user/mo since 2026-11-12.
    const uae = COUNTRY_PRICING.find((p) => p.countrySlug === "uae")!;
    expect(uae.billedIn).toBe("USD");
    expect(uae.growthPriceShort).toBe("$12/user/mo");
    expect(uae.growthPriceShort).not.toMatch(/AED/);
    // UK price is null while publication gates are unmet (PLAN-HELLOG-0007).
    const uk = COUNTRY_PRICING.find((p) => p.countrySlug === "uk")!;
    expect(uk.billedIn).toBe("USD");
    expect(uk.growthPriceShort).toBeNull();
    expect(COUNTRY_PRICING.find((p) => p.countrySlug === "au")!.billedIn).toBe("AUD");
  });

  it("always presents the India price with GST added, never inclusive", () => {
    const india = COUNTRY_PRICING.find((p) => p.countrySlug === "in")!;
    expect(india.growthPriceShort).toContain("+ GST");
    expect(india.taxNote).toContain("18% GST");
    // ₹899 is the rate on BOTH billing modes — annual buys 2 free months, not
    // a lower monthly rate.
    expect(india.growthPriceMonthly).toContain("899");
    expect(india.growthPriceAnnual).toContain("8,990");
  });

  it("carries no Starter tier — the ladder is Free → Growth → Enterprise", () => {
    for (const row of COUNTRY_PRICING) {
      expect(row).not.toHaveProperty("starterPriceShort");
      expect(row.pricingSummaryLine).toContain("Free Forever");
      expect(row.pricingSummaryLine).toContain("Enterprise");
      expect(row.pricingSummaryLine).not.toContain("Starter");
    }
  });

  it("gives every market payment methods and a compliance note", () => {
    for (const row of COUNTRY_PRICING) {
      expect(row.paymentMethods.length).toBeGreaterThan(0);
      // UK compliance is null (withheld_unverified) by PLAN-HELLOG-0007; null is the only allowed gap.
      if (row.compliance === null) expect(row.countrySlug).toBe("uk");
      else expect(row.compliance.length).toBeGreaterThan(0);
    }
  });
});

describe("MANAGED_REVOPS", () => {
  it("holds the flat retainers at their current prices", () => {
    expect(MANAGED_REVOPS.usa).toEqual([
      { slug: "growth-engine", name: "Growth Engine", priceLabel: "$1,500/mo flat", priceValue: "1500", priceCurrency: "USD" },
      { slug: "revops-partner", name: "RevOps Partner", priceLabel: "$4,000/mo flat", priceValue: "4000", priceCurrency: "USD" },
    ]);
  });

  it("covers every country market plus a global default", () => {
    expect(MANAGED_REVOPS.global).toBeTruthy();
    for (const c of COUNTRIES) {
      expect(MANAGED_REVOPS[c.code], `revops tiers for ${c.code}`).toHaveLength(2);
    }
  });
});

describe("getRegionalContact", () => {
  it("returns the India desk for IN (any casing)", () => {
    expect(getRegionalContact("in").region).toBe("IN");
    expect(getRegionalContact("IN").region).toBe("IN");
  });
  it("returns the US desk for US and for an unset code", () => {
    expect(getRegionalContact("US").region).toBe("US");
    expect(getRegionalContact(undefined).region).toBe("US");
    expect(getRegionalContact(null).region).toBe("US");
  });
  it("returns the Global desk for any other country", () => {
    expect(getRegionalContact("fr").region).toBe("GLOBAL");
    expect(getRegionalContact("DE").label).toBe("Global support");
  });
});

describe("getSupportHours", () => {
  it("advertises the 9 AM-6 PM Eastern US window", () => {
    expect(getSupportHours("US").short).toBe("Mon–Fri, 9 AM–6 PM ET (6 AM–3 PM PT)");
    expect(SUPPORT_HOURS.US.spec.closes).toBe("18:00");
  });
  it("routes IN and CA to their own windows and everything else to GLOBAL", () => {
    expect(getSupportHours("IN").timeZone).toBe("Asia/Kolkata");
    expect(getSupportHours("CA").timeZone).toBe("America/Toronto");
    expect(getSupportHours("fr").label).toBe("Support hours");
  });
  it("keeps CONTACTS.hours in sync with SUPPORT_HOURS", () => {
    expect(CONTACTS[0].hours).toBe(SUPPORT_HOURS.IN.short);
    expect(CONTACTS[1].hours).toBe(SUPPORT_HOURS.US.short);
  });
});

describe("getCanonicalUrl", () => {
  it("returns the bare host for root", () => {
    expect(getCanonicalUrl("/")).toBe("https://hellogrowthcrm.com");
  });
  it("strips trailing slashes and collapses duplicate slashes", () => {
    expect(getCanonicalUrl("/pricing/")).toBe("https://hellogrowthcrm.com/pricing");
    expect(getCanonicalUrl("//in//pricing/")).toBe("https://hellogrowthcrm.com/in/pricing");
  });
  it("drops query strings and hash fragments", () => {
    expect(getCanonicalUrl("/blog/post?utm=1#top")).toBe("https://hellogrowthcrm.com/blog/post");
  });
});

describe("orgSchema", () => {
  it("puts the public brand in name and the legal entity in legalName", () => {
    const org = orgSchema();
    expect(org["@type"]).toBe("Organization");
    expect(org.name).toBe(COMPANY.name);
    expect(org.legalName).toBe(COMPANY.legalName);
    expect(Array.isArray(org.sameAs)).toBe(true);
  });

  it("never repeats the brand name inside alternateName", () => {
    const org = orgSchema();
    expect(org.alternateName).not.toContain(COMPANY.name);
    expect(org.alternateName).toContain(COMPANY.legalName);
  });
});

describe("getHreflangTags", () => {
  const langsOf = (path: string) => getHreflangTags(path).map((t) => t.hreflang);

  it("returns the India language cluster for /in and language slugs", () => {
    expect(langsOf("/in")).toContain("en-IN");
    expect(langsOf("/in")).toContain("hi");
    expect(langsOf("/in/crm-tamil")).toContain("ta");
  });

  it("lists the Arabic UAE homepage in the hub-level cluster", () => {
    expect(langsOf("/")).toContain("ar-AE");
    // /uae/crm-arabic returns the same full mesh — fully reciprocal.
    expect(langsOf("/uae/crm-arabic")).toContain("ar-AE");
    expect(langsOf("/uae/crm-arabic")).toContain("en-AE");
  });

  it("returns the global market cluster for market roots", () => {
    const langs = langsOf("/usa");
    expect(langs).toContain("en");
    expect(langs).toContain("en-US");
    expect(langs).toContain("x-default");
  });

  it("handles market-scoped suffixes like /uk/pricing", () => {
    expect(langsOf("/uk/pricing")).toContain("en-GB");
  });

  it("meshes /free-trial and /tools across all markets (site change 2026-08-05)", () => {
    // These two stayed in the 8-market mesh when /pricing moved out of it into
    // the 26-market country page families.
    expect(langsOf("/free-trial")).toContain("en-GB");
    expect(langsOf("/au/free-trial")).toContain("en-AU");
    expect(langsOf("/tools")).toContain("en-IN");
    expect(langsOf("/uk/tools")).toContain("en-US");
    // /demo is deliberately excluded — /au/demo 301s to /demo.
    expect(getHreflangTags("/au/demo")).toEqual([]);
  });

  it("drops per-market variants for category combos that 404", () => {
    const langs = langsOf("/industries/categories/agriculture-allied");
    expect(langs).toContain("en-IN");
    expect(langs).not.toContain("en-US");
    expect(langs).not.toContain("en-GB");
  });

  it("carries fr-CA in the hub mesh, not in a pair with /crm-canada", () => {
    // /canada/fr joined the hub-level cluster on the website 2026-08-04: it
    // previously paired with /crm-canada, but next.config.js now 301s
    // /crm-canada → /canada, and an hreflang target that redirects is dropped
    // by Google, which orphaned fr-CA entirely. Every hub now advertises it.
    const fr = getHreflangLanguageMap("/canada/fr");
    expect(fr["fr-CA"]).toBe("https://hellogrowthcrm.com/canada/fr");
    expect(fr["en-CA"]).toBe("https://hellogrowthcrm.com/canada");
    expect(fr["en-IN"]).toBe("https://hellogrowthcrm.com/in");

    const home = getHreflangLanguageMap("/");
    expect(home["fr-CA"]).toBe("https://hellogrowthcrm.com/canada/fr");
    expect(home["nl-NL"]).toBe("https://hellogrowthcrm.com/nl");

    // /crm-canada belongs to no cluster now, so the website advertises nothing.
    expect(getHreflangTags("/crm-canada")).toEqual([]);
  });

  it("meshes the full country-hub set, not just the 8 pricing markets", () => {
    const home = getHreflangLanguageMap("/");
    // 19 hubs beyond the 8 pricing markets were missing from this mirror
    // entirely until the 2026-12-04 sync.
    for (const [tag, path] of [
      ["en-NG", "/ng"], ["en-ZA", "/za"], ["en-IE", "/ie"], ["en-DE", "/de"],
      ["en-SA", "/sa"], ["en-EG", "/eg"], ["en-MY", "/my"], ["en-TH", "/th"],
    ] as const) {
      expect(home[tag], tag).toBe(`https://hellogrowthcrm.com${path}`);
    }
  });

  it("meshes the country-aware blog cluster, and only its clean hubs", () => {
    // Website change 2026-10-22. The query-param views are not equivalent
    // across markets, so a filtered view must not advertise another market's.
    const blog = getHreflangLanguageMap("/blog");
    expect(blog["en-IN"]).toBe("https://hellogrowthcrm.com/in/blog");
    expect(blog["x-default"]).toBe("https://hellogrowthcrm.com/blog");
    expect(getHreflangLanguageMap("/in/blog")).toEqual(blog);
    // A hub outside the 8 blog markets publishes no blog cluster.
    expect(getHreflangTags("/bd/blog")).toEqual([]);
  });

  it("meshes /demo except the two markets that canonicalise to it", () => {
    // /demo joined 2026-08-18; /au/demo and /canada/demo are byte-identical to
    // /demo and canonicalise to it, so they are excluded outright.
    expect(getHreflangLanguageMap("/demo")["en-IN"]).toBe("https://hellogrowthcrm.com/in/demo");
    expect(getHreflangTags("/au/demo")).toEqual([]);
    expect(getHreflangTags("/canada/demo")).toEqual([]);
  });

  it("suppresses deeper French pages that have no English twin", () => {
    // fr-CA + x-default both self-referencing = a cluster of one.
    expect(getHreflangTags("/canada/fr/tarifs")).toEqual([]);
  });

  it("resolves country-hub clusters with their language subpages", () => {
    expect(langsOf("/ng")).toEqual(
      expect.arrayContaining(["en-NG", "yo-NG", "ha-NG", "ig-NG", "x-default"]),
    );
  });

  it("no longer treats /ae as a hub — it 301s to /uae (site change 2026-07-14)", () => {
    expect(getHreflangTags("/ae")).toEqual([]);
    expect(getHreflangTags("/ae/crm-arabic")).toEqual([]);
  });

  it("returns the homepage and pricing clusters", () => {
    expect(langsOf("/")).toContain("en-IN");
    expect(langsOf("/pricing")).toContain("en-IN");
  });

  /**
   * Cluster-of-one suppression (site behaviour since 2026-07-31). A tag set in
   * which every tag resolves to the same URL declares no alternate for anyone,
   * so the site emits nothing at all. These pages still resolve to the right
   * LOCALE internally — the rule below only decides whether the set is worth
   * emitting.
   */
  describe("cluster-of-one suppression", () => {
    it.each([
      ["/crm-singapore"],
      ["/crm-uae"],
      ["/crm-dubai"],
      ["/real-estate-crm-dubai"],
      ["/crm-usa"],
      ["/crm-for-builders"],
      ["/crm-for-agencies-uk"],
      ["/crm-for-realtors-australia"],
      ["/crm-germany"],
      ["/random-page"],
    ])("emits nothing for %s", (path) => {
      expect(getHreflangTags(path)).toEqual([]);
    });

    it("leaves genuine multi-URL clusters untouched", () => {
      for (const path of ["/", "/pricing", "/usa", "/in/crm-hindi", "/ng", "/canada/fr"]) {
        expect(getHreflangTags(path).length, path).toBeGreaterThan(1);
      }
    });
  });
});
