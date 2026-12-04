/**
 * site-pages.ts — Site-wide page discovery tools.
 *
 * These tools let any LLM client discover ALL pages on hellogrowthcrm.com,
 * organized by section. Combined with fetch_page_content, every page on the
 * site is reachable through the MCP.
 *
 * SYNCED_AT 2026-12-04 — counts and slugs extracted from the live sitemaps.
 */

import { z } from "zod";
import { defineTool, fail, ok } from "./tool-types.js";

const SITE = "https://hellogrowthcrm.com";

/* ── Site section registry ──────────────────────────────────────────────────── */

interface SiteSection {
  label: string;
  description: string;
  count: number;
  urlPattern: string;
  sitemap: string;
  /** Tool name that provides detailed data for this section, if any. */
  detailTool?: string;
}

const SITE_SECTIONS: Record<string, SiteSection> = {
  pages: {
    label: "Marketing & Landing Pages",
    description: "Top-level marketing pages including home, about, pricing, AI CRM, WhatsApp CRM, best-CRM, and hundreds of keyword landing pages.",
    count: 2295,
    urlPattern: "/{slug}",
    sitemap: "pages-sitemap.xml",
  },
  features: {
    label: "Feature Pages",
    description: "Product feature pages organized by category (AI, automation, communication, analytics, etc.) with /for/{industry} variants for 40+ industries.",
    count: 879,
    urlPattern: "/features/{category}/{slug}",
    sitemap: "features-sitemap.xml",
    detailTool: "features_list",
  },
  "feature-guides": {
    label: "Feature Guides",
    description: "In-depth feature guides with use-cases, capabilities, and industry-specific guides (construction, ecommerce, education, etc.).",
    count: 43,
    urlPattern: "/feature-guide/{slug}",
    sitemap: "features-sitemap.xml",
    detailTool: "guides_list",
  },
  products: {
    label: "Product Pages",
    description: "Product module pages (/product/{slug}) for lead management, pipeline, dialer, WhatsApp, automation, etc.",
    count: 59,
    urlPattern: "/product/{slug}",
    sitemap: "features-sitemap.xml",
    detailTool: "products_list",
  },
  compare: {
    label: "Comparison Pages",
    description: "319 competitor comparison pages: HelloGrowthCRM vs X and X vs Y (HubSpot, Salesforce, Zoho, Pipedrive, etc.).",
    count: 319,
    urlPattern: "/compare/{slug}",
    sitemap: "compare-sitemap.xml",
    detailTool: "content_list_comparisons",
  },
  blog: {
    label: "Blog Posts",
    description: "7,420 blog articles covering CRM, sales, AI, industry guides, and more.",
    count: 7420,
    urlPattern: "/blog/{slug}",
    sitemap: "blog-sitemap.xml",
    detailTool: "blog_list",
  },
  "keyword-pages": {
    label: "Keyword/SEO Pages",
    description: "2,670 keyword-targeted pages including blog posts and SEO landing pages.",
    count: 2670,
    urlPattern: "/blog/{slug}",
    sitemap: "keyword-pages-sitemap.xml",
  },
  integrations: {
    label: "Integration Pages",
    description: "213 integration catalog pages (Slack, HubSpot, Zapier, etc.) across 55 categories.",
    count: 213,
    urlPattern: "/integrations/{slug}",
    sitemap: "integrations-sitemap.xml",
    detailTool: "integrations_list",
  },
  tools: {
    label: "Free Tools & Calculators",
    description: "233 free interactive tools: ROI calculators, lead scoring, email generators, invoice tools, SEO tools, and India finance calculators.",
    count: 233,
    urlPattern: "/tools/{slug}",
    sitemap: "tools-sitemap.xml",
    detailTool: "content_list_tools",
  },
  industries: {
    label: "Industry Pages",
    description: "670 industry-specific CRM pages across 460 industries and 19 categories, with country-localized variants.",
    count: 670,
    urlPattern: "/industries/{slug} or /{country}/industries/{slug}",
    sitemap: "industries-sitemap.xml",
    detailTool: "content_list_industries",
  },
  alternatives: {
    label: "Alternative & Switch Pages",
    description: "159 alternative-to and switch-from competitor pages.",
    count: 159,
    urlPattern: "/alternatives/{slug}",
    sitemap: "alternatives-sitemap.xml",
    detailTool: "alternatives_list",
  },
  country: {
    label: "Country/Market Pages",
    description: "821 country-localized pages across 27 country hubs (IN, USA, UK, AU, Canada, UAE, Singapore, NZ, NL, MY, NG, ZA, and more).",
    count: 821,
    urlPattern: "/{countryCode}/{page}",
    sitemap: "country-sitemap.xml",
    detailTool: "countries_list",
  },
  content: {
    label: "Content Hub",
    description: "668 content pages: 215 topic clusters, 165 glossary terms, 117 use cases, 93 templates, 70 guides, 4 resources, 4 other.",
    count: 668,
    urlPattern: "/topic/{slug}, /glossary/{slug}, /use-cases/{slug}, /templates/{cat}/{slug}, /guides/{slug}, /resources/{slug}",
    sitemap: "content-sitemap.xml",
  },
  "agentic-ai": {
    label: "Agentic AI Pages",
    description: "18 AI agent pages: hub, autonomy levels, 8 dedicated agents, 8 extended agents, 4 competitor comparisons.",
    count: 18,
    urlPattern: "/agentic-ai/{slug}",
    sitemap: "agentic-ai-sitemap.xml",
    detailTool: "agents_list",
  },
  help: {
    label: "Help Center / Knowledge Base",
    description: "79 help articles and knowledge base entries organized by category.",
    count: 79,
    urlPattern: "/help/{category}/{slug} or /knowledge-base/{slug}",
    sitemap: "help-sitemap.xml",
    detailTool: "help_list_articles",
  },
  videos: {
    label: "Video Pages",
    description: "27 product demo and tutorial video pages.",
    count: 27,
    urlPattern: "/videos/{slug}",
    sitemap: "video-sitemap.xml",
    detailTool: "media_list_videos",
  },
};

/* ── Detailed page slugs for sections not covered by other tools ────────────── */

const TOPICS: string[] = [
  "all","topic-affordable-crm-software","topic-ai-call-summarization","topic-ai-call-transcription-crm","topic-ai-chatbot-for-crm","topic-ai-churn-prediction","topic-ai-contact-enrichment","topic-ai-conversion-prediction","topic-ai-crm-for-small-business","topic-ai-crm-platform","topic-ai-crm-software","topic-ai-customer-insights","topic-ai-data-enrichment","topic-ai-deal-forecasting","topic-ai-email-drafting-crm","topic-ai-for-sales-teams","topic-ai-lead-scoring-crm","topic-ai-lead-scoring-software","topic-ai-pipeline-management","topic-ai-powered-crm","topic-ai-powered-crm-software","topic-ai-powered-lead-management","topic-ai-predictive-analytics-crm","topic-ai-revenue-forecasting","topic-ai-sales-assistant","topic-ai-sales-automation","topic-ai-sales-crm","topic-ai-sales-forecasting","topic-ai-sales-tool","topic-ai-voice-agent-crm","topic-automated-crm","topic-automated-lead-management","topic-automated-sales-follow-up","topic-b2b-crm","topic-b2b-lead-management","topic-b2b-sales-crm","topic-best-crm-for-growing-teams","topic-best-crm-for-sales-reps","topic-best-crm-for-small-teams","topic-best-free-crm","topic-budget-crm-for-startups","topic-bulk-email-crm","topic-bulk-whatsapp-crm","topic-call-center-crm","topic-call-recording-crm","topic-call-tracking-crm","topic-chatbot-crm-integration","topic-cloud-based-crm","topic-cold-email-automation","topic-contact-management-crm","topic-contact-management-software","topic-cpq-crm","topic-crm-analytics-dashboard","topic-crm-automation-platform","topic-crm-chatbot","topic-crm-customer-retention","topic-crm-dashboard","topic-crm-data-import","topic-crm-deal-pipeline","topic-crm-email-automation","topic-crm-email-integration","topic-crm-field-sales","topic-crm-for-accountants","topic-crm-for-agencies","topic-crm-for-architects","topic-crm-for-auto-dealers","topic-crm-for-coaching-centers","topic-crm-for-construction","topic-crm-for-consultants","topic-crm-for-contractors","topic-crm-for-d2c-brands","topic-crm-for-education","topic-crm-for-financial-advisors","topic-crm-for-fitness","topic-crm-for-healthcare","topic-crm-for-hotels","topic-crm-for-import-export","topic-crm-for-insurance-agents","topic-crm-for-interior-designers","topic-crm-for-jewellers","topic-crm-for-law-firms","topic-crm-for-logistics","topic-crm-for-manufacturers","topic-crm-for-ngos","topic-crm-for-pharma","topic-crm-for-professional-services","topic-crm-for-real-estate","topic-crm-for-recruitment","topic-crm-for-retail","topic-crm-for-saas","topic-crm-for-salons","topic-crm-for-schools","topic-crm-for-solar-companies","topic-crm-for-startups","topic-crm-for-travel-agencies","topic-crm-for-wedding-planners","topic-crm-gst-invoicing","topic-crm-integration-platform","topic-crm-lead-capture","topic-crm-lead-enrichment","topic-crm-lead-routing","topic-crm-lead-scoring","topic-crm-mobile-app","topic-crm-multi-channel-outreach","topic-crm-pipeline-management","topic-crm-proposal-builder","topic-crm-quote-builder","topic-crm-reporting-tool","topic-crm-roi-calculator","topic-crm-sales-automation","topic-crm-sales-forecasting","topic-crm-sms-marketing","topic-crm-task-management","topic-crm-team-inbox","topic-crm-territory-management","topic-crm-web-forms","topic-crm-whatsapp-api","topic-crm-whatsapp-business","topic-crm-whatsapp-integration","topic-crm-with-built-in-dialer","topic-crm-with-calling","topic-crm-with-email-marketing","topic-crm-with-invoicing","topic-crm-with-whatsapp","topic-crm-workflow-automation","topic-custom-crm-dashboard","topic-customer-journey-crm","topic-customer-onboarding-crm","topic-deal-tracking-crm","topic-digital-sales-room","topic-drip-campaign-crm","topic-email-sequence-crm","topic-email-tracking-crm","topic-enterprise-crm","topic-exhibition-lead-capture","topic-facebook-leads-crm","topic-field-sales-tracking-app","topic-free-crm-for-startups","topic-google-lead-sync-crm","topic-gps-sales-tracking","topic-indiamart-crm","topic-insurance-crm","topic-invoice-crm","topic-ivr-crm","topic-justdial-crm","topic-knowledge-base-crm","topic-lead-assignment-crm","topic-lead-capture-crm","topic-lead-distribution-crm","topic-lead-management-crm","topic-lead-management-software","topic-lead-nurturing-crm","topic-lead-scoring-software","topic-marketing-automation-crm","topic-mobile-crm","topic-multi-pipeline-crm","topic-omnichannel-crm","topic-online-crm","topic-outbound-sales-crm","topic-pipeline-forecasting-crm","topic-predictive-sales-analytics","topic-property-management-crm","topic-quotation-management-crm","topic-real-estate-crm","topic-referral-tracking-crm","topic-revenue-operations-platform","topic-round-robin-lead-assignment","topic-sales-acceleration-platform","topic-sales-cadence-tool","topic-sales-coaching-crm","topic-sales-commission-tracker","topic-sales-crm","topic-sales-dialer-crm","topic-sales-email-automation","topic-sales-enablement-crm","topic-sales-gamification-crm","topic-sales-intelligence-crm","topic-sales-performance-management","topic-sales-pipeline-crm","topic-sales-playbook-crm","topic-sales-quota-tracking","topic-sales-sequence-automation","topic-sales-territory-mapping","topic-simple-crm","topic-small-business-crm","topic-smart-crm","topic-sms-crm","topic-task-management-crm","topic-team-collaboration-crm","topic-telecalling-crm","topic-territory-management-crm","topic-visitor-tracking-crm","topic-voice-of-customer-crm","topic-web-form-lead-capture","topic-whatsapp-broadcast-crm","topic-whatsapp-business-crm","topic-whatsapp-catalog-crm","topic-whatsapp-crm","topic-whatsapp-marketing-crm","topic-whatsapp-sales-automation","topic-workflow-automation-crm",
];

const USE_CASES: string[] = [
  "account-management","call-coaching","contact-organization","customer-onboarding","customer-retention","customer-retention-for-accounting","customer-retention-for-automotive","customer-retention-for-construction","customer-retention-for-education","customer-retention-for-finance","customer-retention-for-healthcare","customer-retention-for-hospitality","customer-retention-for-insurance","customer-retention-for-legal","customer-retention-for-logistics","customer-retention-for-manufacturing","customer-retention-for-marketing-agencies","customer-retention-for-professional-services","customer-retention-for-real-estate","customer-retention-for-recruitment","customer-retention-for-retail","customer-retention-for-travel","deal-tracking","email-automation","email-sequences","follow-up-automation","follow-up-management","hubspot-migration","inbound-lead-management","lead-generation","lead-management","lead-management-crm","lead-management-software","lead-nurture","lead-nurture-for-accounting","lead-nurture-for-automotive","lead-nurture-for-construction","lead-nurture-for-education","lead-nurture-for-finance","lead-nurture-for-healthcare","lead-nurture-for-hospitality","lead-nurture-for-insurance","lead-nurture-for-legal","lead-nurture-for-logistics","lead-nurture-for-manufacturing","lead-nurture-for-marketing-agencies","lead-nurture-for-professional-services","lead-nurture-for-real-estate","lead-nurture-for-recruitment","lead-nurture-for-retail","lead-nurture-for-travel","marketing-automation","marketing-automation-for-accounting","marketing-automation-for-automotive","marketing-automation-for-construction","marketing-automation-for-education","marketing-automation-for-finance","marketing-automation-for-healthcare","marketing-automation-for-hospitality","marketing-automation-for-insurance","marketing-automation-for-legal","marketing-automation-for-logistics","marketing-automation-for-manufacturing","marketing-automation-for-marketing-agencies","marketing-automation-for-professional-services","marketing-automation-for-real-estate","marketing-automation-for-recruitment","marketing-automation-for-retail","marketing-automation-for-travel","outbound-calling","pipeline-management","pipeline-management-for-accounting","pipeline-management-for-automotive","pipeline-management-for-construction","pipeline-management-for-education","pipeline-management-for-finance","pipeline-management-for-healthcare","pipeline-management-for-hospitality","pipeline-management-for-insurance","pipeline-management-for-legal","pipeline-management-for-logistics","pipeline-management-for-manufacturing","pipeline-management-for-marketing-agencies","pipeline-management-for-professional-services","pipeline-management-for-real-estate","pipeline-management-for-recruitment","pipeline-management-for-retail","pipeline-management-for-travel","quote-management","quote-to-cash","revenue-operations","revops-for-startups","sales-automation","sales-automation-for-accounting","sales-automation-for-automotive","sales-automation-for-construction","sales-automation-for-education","sales-automation-for-finance","sales-automation-for-healthcare","sales-automation-for-hospitality","sales-automation-for-insurance","sales-automation-for-legal","sales-automation-for-logistics","sales-automation-for-manufacturing","sales-automation-for-marketing-agencies","sales-automation-for-professional-services","sales-automation-for-real-estate","sales-automation-for-recruitment","sales-automation-for-retail","sales-automation-for-travel","sales-forecasting","sales-reporting","team-collaboration","telecalling-crm","territory-planning","whatsapp-marketing","win-loss-analysis",
];

const LEGAL_PAGES = [
  { slug: "accessibility", title: "Accessibility Statement" },
  { slug: "aup", title: "Acceptable Use Policy" },
  { slug: "cookie-policy", title: "Cookie Policy" },
  { slug: "data-rights", title: "Data Rights" },
  { slug: "data-rights/request", title: "Data Rights Request" },
  { slug: "do-not-sell", title: "Do Not Sell My Personal Information" },
  { slug: "dpa", title: "Data Processing Agreement" },
  { slug: "msa", title: "Master Service Agreement" },
  { slug: "privacy-policy", title: "Privacy Policy" },
  { slug: "refunds", title: "Refund Policy" },
  { slug: "sla", title: "Service Level Agreement" },
  { slug: "terms-of-service", title: "Terms of Service" },
  { slug: "vulnerability-disclosure", title: "Vulnerability Disclosure Policy" },
];

const DOWNLOADS = [
  { slug: "ai-features-brochure", title: "AI Features Brochure" },
  { slug: "calling-crm-brochure", title: "Calling CRM Brochure" },
  { slug: "education-crm-brochure", title: "Education CRM Brochure" },
  { slug: "field-sales-crm-brochure", title: "Field Sales CRM Brochure" },
  { slug: "general-overview-brochure", title: "General Overview Brochure" },
  { slug: "insurance-crm-brochure", title: "Insurance CRM Brochure" },
  { slug: "logistics-crm-brochure", title: "Logistics CRM Brochure" },
  { slug: "postman-collection", title: "Postman API Collection" },
  { slug: "real-estate-crm-brochure", title: "Real Estate CRM Brochure" },
  { slug: "revops-service-brochure", title: "RevOps Service Brochure" },
  { slug: "switch-guide-brochure", title: "Switch Guide Brochure" },
  { slug: "whatsapp-crm-brochure", title: "WhatsApp CRM Brochure" },
];

const CASE_STUDY_PAGES = [
  { slug: "b2b-saas-trial-conversion", title: "B2B SaaS Trial Conversion" },
  { slug: "dental-clinic-chain-no-shows", title: "Dental Clinic Chain — Reducing No-Shows" },
  { slug: "executive-search-dual-desk", title: "Executive Search — Dual Desk Tracking" },
  { slug: "growbridge-agency", title: "GrowBridge Agency" },
  { slug: "meridian-financial", title: "Meridian Financial" },
  { slug: "personal-injury-firm-intake", title: "Personal Injury Firm — Intake Pipeline" },
  { slug: "real-estate-brokerage-follow-up", title: "Real Estate Brokerage — Follow-Up Automation" },
  { slug: "techspark-solutions", title: "TechSpark Solutions" },
];

const GROWTHOS_PAGES = [
  { slug: "callos", title: "CallOS — Built-In Dialer Operating System", description: "CRM-native dialer with power dialing, call recording, AI call summaries, and coaching." },
  { slug: "emailos", title: "EmailOS — Email Automation Operating System", description: "Sequences, templates, tracking, deliverability, and AI email writing." },
  { slug: "forecastos", title: "ForecastOS — Revenue Forecasting Operating System", description: "AI-powered pipeline forecasting, quota tracking, and deal velocity analytics." },
  { slug: "leados", title: "LeadOS — Lead Management Operating System", description: "Lead capture, scoring, routing, enrichment, and lifecycle management." },
  { slug: "whatsappos", title: "WhatsAppOS — WhatsApp CRM Operating System", description: "WhatsApp Business API, team inbox, broadcast, automation, and catalog." },
];

const WHY_PAGES = [
  { slug: "", title: "Why HelloGrowthCRM", description: "Overview of why teams choose HelloGrowthCRM." },
  { slug: "close-more-deals", title: "Close More Deals", description: "How HelloGrowthCRM helps teams close more deals." },
  { slug: "follow-up-automation", title: "Follow-Up Automation", description: "Automated follow-up sequences across email, WhatsApp, and SMS." },
  { slug: "replace-spreadsheets", title: "Replace Spreadsheets", description: "Move from spreadsheets to a proper CRM without disruption." },
  { slug: "stop-losing-leads", title: "Stop Losing Leads", description: "Lead capture and routing that ensures no lead falls through the cracks." },
];

const PILLAR_PAGES = [
  { slug: "ai-crm", title: "AI CRM — Pillar Guide", description: "Comprehensive guide to AI-powered CRM features and benefits." },
  { slug: "sales-pipeline-management", title: "Sales Pipeline Management — Pillar Guide", description: "Complete guide to building and managing a sales pipeline." },
  { slug: "whatsapp-crm-india", title: "WhatsApp CRM India — Pillar Guide", description: "In-depth guide to WhatsApp CRM for the Indian market." },
];

const SERVICES_PAGES = [
  { slug: "managed-crm-service", title: "Managed CRM Service", description: "Full-service CRM setup, migration, and ongoing management." },
  { slug: "managed-revops", title: "Managed RevOps", description: "Dedicated RevOps specialists who manage pipeline hygiene, follow-ups, and reporting." },
];

const RESOURCE_PAGES = [
  { slug: "", title: "Resources Hub", description: "Central hub for all HelloGrowthCRM resources." },
  { slug: "crm-checklist", title: "CRM Selection Checklist", description: "Checklist for evaluating and selecting a CRM." },
  { slug: "original-research", title: "Original Research", description: "Data-driven research and industry reports." },
  { slug: "sales-playbook", title: "Sales Playbook", description: "Downloadable sales playbook resource." },
];

const AUTHOR_PAGES = [
  { slug: "harnish-shah", title: "Harnish Shah", description: "Co-founder articles and insights." },
  { slug: "rushabh-shah", title: "Rushabh Shah", description: "Co-founder articles and insights." },
  { slug: "team", title: "Team", description: "Articles by the HelloGrowthCRM team." },
];

const EXPERIENCE_PAGES = [
  { slug: "shared-revops", title: "Shared RevOps Experience", description: "Interactive experience showcasing the shared RevOps service model." },
];

const MIGRATE_PAGES = [
  { slug: "concierge", title: "Concierge Migration", description: "White-glove migration service with dedicated onboarding specialist." },
];

const STANDALONE_PAGES = [
  { slug: "about", title: "About", description: "Company story, team, and mission." },
  { slug: "academy", title: "Academy", description: "Learning center for CRM and sales training." },
  { slug: "ai-credits", title: "AI Credits", description: "AI credit usage and pricing details." },
  { slug: "analytics", title: "Analytics", description: "Analytics and reporting overview." },
  { slug: "audit", title: "Trust & Audit", description: "Security audit and compliance information." },
  { slug: "automation", title: "Automation", description: "Workflow and sales automation overview." },
  { slug: "white-label-crm", title: "White-Label CRM", description: "Partner white-label program for selling CRM under your brand." },
  { slug: "ai-crm", title: "AI CRM", description: "AI-powered CRM overview and capabilities." },
  { slug: "ai-sales-agent", title: "AI Sales Agent", description: "AI sales agent overview." },
  { slug: "ai-sdr", title: "AI SDR", description: "AI-powered Sales Development Representative." },
  { slug: "app", title: "App Dashboard", description: "CRM application dashboard." },
  { slug: "benefits", title: "Benefits", description: "Key benefits of using HelloGrowthCRM." },
  { slug: "best-crm-software", title: "Best CRM Software", description: "Best CRM software comparison guide." },
];

/* ── Slug-to-title helper ──────────────────────────────────────────────────── */

function slugToTitle(slug: string): string {
  return slug
    .replace(/^topic-/, "")
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/* ── Tools ──────────────────────────────────────────────────────────────────── */

export const siteGetPageIndex = defineTool({
  schema: z.object({}),
  definition: {
    name: "site_get_page_index",
    description:
      "Returns the complete site taxonomy of hellogrowthcrm.com: every page section with its count, URL pattern, sitemap source, and which MCP tool provides detailed data. Use this to discover what content exists on the site. Total: ~16,400 pages across 15 sitemaps.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  async handle(_args) {
    const sections = Object.entries(SITE_SECTIONS).map(([key, s]) => ({
      section: key,
      label: s.label,
      description: s.description,
      pageCount: s.count,
      urlPattern: `${SITE}${s.urlPattern}`,
      sitemap: `${SITE}/${s.sitemap}`,
      detailTool: s.detailTool ?? null,
    }));

    const totalPages = sections.reduce((sum, s) => sum + s.pageCount, 0);

    return ok({
      site: SITE,
      syncedAt: "2026-12-04",
      totalPages,
      sectionCount: sections.length,
      sections,
      note: "Use the detailTool (if set) for structured data about that section. Use fetch_page_content to read any page's actual content. Use site_list_pages to list all pages in a section.",
    });
  },
});

type ListableSection =
  | "topics" | "use-cases" | "legal" | "downloads" | "case-studies"
  | "growthos" | "why" | "pillar" | "services" | "resources" | "authors"
  | "experience" | "migrate" | "standalone";

const SECTION_DATA: Record<ListableSection, { basePath: string; items: Array<{ slug: string; title?: string; description?: string }> }> = {
  topics: { basePath: "/topic", items: TOPICS.map((s) => ({ slug: s, title: slugToTitle(s) })) },
  "use-cases": { basePath: "/use-cases", items: USE_CASES.map((s) => ({ slug: s, title: slugToTitle(s) })) },
  legal: { basePath: "/legal", items: LEGAL_PAGES },
  downloads: { basePath: "/downloads", items: DOWNLOADS },
  "case-studies": { basePath: "/case-studies", items: CASE_STUDY_PAGES },
  growthos: { basePath: "/growthos", items: GROWTHOS_PAGES },
  why: { basePath: "/why-hellogrowthcrm", items: WHY_PAGES },
  pillar: { basePath: "/pillar", items: PILLAR_PAGES },
  services: { basePath: "/services", items: SERVICES_PAGES },
  resources: { basePath: "/resources", items: RESOURCE_PAGES },
  authors: { basePath: "/authors", items: AUTHOR_PAGES },
  experience: { basePath: "/experience", items: EXPERIENCE_PAGES },
  migrate: { basePath: "/migrate", items: MIGRATE_PAGES },
  standalone: { basePath: "", items: STANDALONE_PAGES },
};

export const siteListPages = defineTool({
  schema: z.object({
    section: z
      .enum(["topics", "use-cases", "legal", "downloads", "case-studies", "growthos", "why", "pillar", "services", "resources", "authors", "experience", "migrate", "standalone"] as const)
      .describe("Which page section to list."),
    search: z
      .string()
      .optional()
      .describe("Filter by keyword in slug or title (case-insensitive)."),
  }),
  definition: {
    name: "site_list_pages",
    description:
      "List all pages in a specific section of hellogrowthcrm.com that is not covered by a dedicated detail tool. Sections: topics (215 SEO topic clusters), use-cases (117 use case pages), legal (13 legal pages), downloads (12 brochures), case-studies (8 real case studies), growthos (5 sub-product pages), why (5 'why us' pages), pillar (3 pillar guides), services (2 service pages), resources (4 resource pages), authors (3 author pages), experience (1), migrate (1), standalone (13 top-level pages like about, academy, ai-credits).",
    inputSchema: {
      type: "object",
      properties: {
        section: {
          type: "string",
          enum: ["topics", "use-cases", "legal", "downloads", "case-studies", "growthos", "why", "pillar", "services", "resources", "authors", "experience", "migrate", "standalone"],
        },
        search: { type: "string" },
      },
      required: ["section"],
      additionalProperties: false,
    },
  },
  async handle(args) {
    const data = SECTION_DATA[args.section as ListableSection];
    if (!data) return fail(`Unknown section "${args.section}".`);

    let items = data.items;
    if (args.search) {
      const q = args.search.toLowerCase();
      items = items.filter(
        (i) =>
          i.slug.toLowerCase().includes(q) ||
          (i.title ?? "").toLowerCase().includes(q) ||
          (i.description ?? "").toLowerCase().includes(q),
      );
    }

    return ok({
      section: args.section,
      basePath: data.basePath,
      count: items.length,
      pages: items.map((i) => ({
        slug: i.slug,
        title: i.title ?? slugToTitle(i.slug),
        description: i.description ?? null,
        url: `${SITE}${data.basePath}${i.slug ? `/${i.slug}` : ""}`,
      })),
      tip: "Use fetch_page_content to read any page's actual content.",
    });
  },
});
