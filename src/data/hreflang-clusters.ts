/**
 * hreflang-clusters.ts — RECORDED from the website's own hreflang resolver.
 *
 * Source:  hellocrmwebsite src/lib/hreflang.ts (getHreflangTags) at commit
 *          6eb729a73, executed against its real country registry,
 *          language-page tables and generated routes manifest.
 * Method:  the resolver was run over a 261-path corpus and its emitted tag
 *          sets captured verbatim. These tables are a RECORDING of what the
 *          site publishes, not a re-implementation of how it decides — which
 *          is precisely what let the previous hand-port fall 19 country hubs,
 *          the blog cluster and two language homepages behind the site.
 *
 * DO NOT hand-edit. Re-record when the website's mesh changes; the parity
 * fixture in src/data/__tests__/hreflang-parity.fixture.json is the check.
 *
 * Each cluster is a complete, reciprocal tag set: every member path returns
 * the SAME set, which is what makes the group valid to a crawler.
 */

export interface ClusterMember {
  hreflang: string;
  path: string;
}

/**
 * Hub cluster — the homepage-level mesh: 27 country hubs and 28 localized
 * homepages, plus generic `en` and `x-default`. Every member returns this set,
 * so /in/crm-tamil, /uae/crm-arabic, /canada/fr and /nl are all reciprocal
 * with /, /usa, /ng and the rest of the hubs.
 */
export const HUB_CLUSTER: ReadonlyArray<ClusterMember> = [
  { hreflang: "ar-AE", path: "/uae/crm-arabic" },
  { hreflang: "ar-EG", path: "/eg/crm-arabic" },
  { hreflang: "ar-SA", path: "/sa/crm-arabic" },
  { hreflang: "as", path: "/in/crm-assamese" },
  { hreflang: "bn", path: "/in/crm-bengali" },
  { hreflang: "bn-BD", path: "/bd/crm-bangla" },
  { hreflang: "en", path: "/" },
  { hreflang: "en-AE", path: "/uae" },
  { hreflang: "en-AU", path: "/au" },
  { hreflang: "en-BD", path: "/bd" },
  { hreflang: "en-BR", path: "/br" },
  { hreflang: "en-CA", path: "/canada" },
  { hreflang: "en-DE", path: "/de" },
  { hreflang: "en-EG", path: "/eg" },
  { hreflang: "en-GB", path: "/uk" },
  { hreflang: "en-GH", path: "/gh" },
  { hreflang: "en-ID", path: "/id" },
  { hreflang: "en-IE", path: "/ie" },
  { hreflang: "en-IN", path: "/in" },
  { hreflang: "en-KE", path: "/ke" },
  { hreflang: "en-MX", path: "/mx" },
  { hreflang: "en-MY", path: "/my" },
  { hreflang: "en-NG", path: "/ng" },
  { hreflang: "en-NZ", path: "/new-zealand" },
  { hreflang: "en-PH", path: "/ph" },
  { hreflang: "en-PK", path: "/pk" },
  { hreflang: "en-SA", path: "/sa" },
  { hreflang: "en-SG", path: "/singapore" },
  { hreflang: "en-TH", path: "/th" },
  { hreflang: "en-TZ", path: "/tz" },
  { hreflang: "en-UG", path: "/ug" },
  { hreflang: "en-US", path: "/usa" },
  { hreflang: "en-VN", path: "/vn" },
  { hreflang: "en-ZA", path: "/za" },
  { hreflang: "es-MX", path: "/mx/crm-espanol" },
  { hreflang: "fr-CA", path: "/canada/fr" },
  { hreflang: "gu", path: "/in/crm-gujarati" },
  { hreflang: "ha-NG", path: "/ng/crm-hausa" },
  { hreflang: "hi", path: "/in/crm-hindi" },
  { hreflang: "id-ID", path: "/id/crm-bahasa" },
  { hreflang: "ig-NG", path: "/ng/crm-igbo" },
  { hreflang: "kn", path: "/in/crm-kannada" },
  { hreflang: "ml", path: "/in/crm-malayalam" },
  { hreflang: "mr", path: "/in/crm-marathi" },
  { hreflang: "nl-NL", path: "/nl" },
  { hreflang: "or", path: "/in/crm-odia" },
  { hreflang: "pa", path: "/in/crm-punjabi" },
  { hreflang: "pt-BR", path: "/br/crm-portugues" },
  { hreflang: "sw-KE", path: "/ke/crm-swahili" },
  { hreflang: "sw-TZ", path: "/tz/crm-swahili" },
  { hreflang: "ta", path: "/in/crm-tamil" },
  { hreflang: "te", path: "/in/crm-telugu" },
  { hreflang: "tl", path: "/ph/crm-filipino" },
  { hreflang: "ur", path: "/in/crm-urdu" },
  { hreflang: "ur-PK", path: "/pk/crm-urdu" },
  { hreflang: "x-default", path: "/" },
  { hreflang: "yo-NG", path: "/ng/crm-yoruba" },
];

/**
 * Country page families. Each page type ships its own mesh under
 * /<market>/<segment>, with the bare /<segment> carrying `en` + `x-default`.
 *
 * These are NOT derivable from the hub list — membership differs per type:
 * /contact advertises en-US at /us/contact (not /usa/contact), and /features
 * ships in one fewer market than /pricing. Recorded per type for that reason.
 */
export const PAGE_FAMILY_CLUSTERS: Record<string, ReadonlyArray<ClusterMember>> = {
  pricing: [
    { hreflang: "en", path: "/pricing" },
    { hreflang: "en-AE", path: "/uae/pricing" },
    { hreflang: "en-AU", path: "/au/pricing" },
    { hreflang: "en-BD", path: "/bd/pricing" },
    { hreflang: "en-BR", path: "/br/pricing" },
    { hreflang: "en-CA", path: "/canada/pricing" },
    { hreflang: "en-EG", path: "/eg/pricing" },
    { hreflang: "en-GB", path: "/uk/pricing" },
    { hreflang: "en-GH", path: "/gh/pricing" },
    { hreflang: "en-ID", path: "/id/pricing" },
    { hreflang: "en-IE", path: "/ie/pricing" },
    { hreflang: "en-IN", path: "/in/pricing" },
    { hreflang: "en-KE", path: "/ke/pricing" },
    { hreflang: "en-MX", path: "/mx/pricing" },
    { hreflang: "en-MY", path: "/my/pricing" },
    { hreflang: "en-NG", path: "/ng/pricing" },
    { hreflang: "en-NZ", path: "/new-zealand/pricing" },
    { hreflang: "en-PH", path: "/ph/pricing" },
    { hreflang: "en-PK", path: "/pk/pricing" },
    { hreflang: "en-SA", path: "/sa/pricing" },
    { hreflang: "en-SG", path: "/singapore/pricing" },
    { hreflang: "en-TH", path: "/th/pricing" },
    { hreflang: "en-TZ", path: "/tz/pricing" },
    { hreflang: "en-UG", path: "/ug/pricing" },
    { hreflang: "en-US", path: "/usa/pricing" },
    { hreflang: "en-VN", path: "/vn/pricing" },
    { hreflang: "en-ZA", path: "/za/pricing" },
    { hreflang: "x-default", path: "/pricing" },
  ],
  about: [
    { hreflang: "en", path: "/about" },
    { hreflang: "en-AE", path: "/uae/about" },
    { hreflang: "en-AU", path: "/au/about" },
    { hreflang: "en-BD", path: "/bd/about" },
    { hreflang: "en-BR", path: "/br/about" },
    { hreflang: "en-CA", path: "/canada/about" },
    { hreflang: "en-EG", path: "/eg/about" },
    { hreflang: "en-GB", path: "/uk/about" },
    { hreflang: "en-GH", path: "/gh/about" },
    { hreflang: "en-ID", path: "/id/about" },
    { hreflang: "en-IE", path: "/ie/about" },
    { hreflang: "en-IN", path: "/in/about" },
    { hreflang: "en-KE", path: "/ke/about" },
    { hreflang: "en-MX", path: "/mx/about" },
    { hreflang: "en-MY", path: "/my/about" },
    { hreflang: "en-NG", path: "/ng/about" },
    { hreflang: "en-NZ", path: "/new-zealand/about" },
    { hreflang: "en-PH", path: "/ph/about" },
    { hreflang: "en-PK", path: "/pk/about" },
    { hreflang: "en-SA", path: "/sa/about" },
    { hreflang: "en-SG", path: "/singapore/about" },
    { hreflang: "en-TH", path: "/th/about" },
    { hreflang: "en-TZ", path: "/tz/about" },
    { hreflang: "en-UG", path: "/ug/about" },
    { hreflang: "en-US", path: "/usa/about" },
    { hreflang: "en-VN", path: "/vn/about" },
    { hreflang: "en-ZA", path: "/za/about" },
    { hreflang: "x-default", path: "/about" },
  ],
  contact: [
    { hreflang: "en", path: "/contact" },
    { hreflang: "en-AE", path: "/uae/contact" },
    { hreflang: "en-AU", path: "/au/contact" },
    { hreflang: "en-BD", path: "/bd/contact" },
    { hreflang: "en-BR", path: "/br/contact" },
    { hreflang: "en-CA", path: "/canada/contact" },
    { hreflang: "en-EG", path: "/eg/contact" },
    { hreflang: "en-GB", path: "/uk/contact" },
    { hreflang: "en-GH", path: "/gh/contact" },
    { hreflang: "en-ID", path: "/id/contact" },
    { hreflang: "en-IE", path: "/ie/contact" },
    { hreflang: "en-IN", path: "/in/contact" },
    { hreflang: "en-KE", path: "/ke/contact" },
    { hreflang: "en-MX", path: "/mx/contact" },
    { hreflang: "en-MY", path: "/my/contact" },
    { hreflang: "en-NG", path: "/ng/contact" },
    { hreflang: "en-NZ", path: "/new-zealand/contact" },
    { hreflang: "en-PH", path: "/ph/contact" },
    { hreflang: "en-PK", path: "/pk/contact" },
    { hreflang: "en-SA", path: "/sa/contact" },
    { hreflang: "en-SG", path: "/singapore/contact" },
    { hreflang: "en-TH", path: "/th/contact" },
    { hreflang: "en-TZ", path: "/tz/contact" },
    { hreflang: "en-UG", path: "/ug/contact" },
    { hreflang: "en-US", path: "/us/contact" },
    { hreflang: "en-VN", path: "/vn/contact" },
    { hreflang: "en-ZA", path: "/za/contact" },
    { hreflang: "x-default", path: "/contact" },
  ],
  features: [
    { hreflang: "en", path: "/features" },
    { hreflang: "en-AE", path: "/uae/features" },
    { hreflang: "en-AU", path: "/au/features" },
    { hreflang: "en-BD", path: "/bd/features" },
    { hreflang: "en-BR", path: "/br/features" },
    { hreflang: "en-CA", path: "/canada/features" },
    { hreflang: "en-EG", path: "/eg/features" },
    { hreflang: "en-GB", path: "/uk/features" },
    { hreflang: "en-GH", path: "/gh/features" },
    { hreflang: "en-ID", path: "/id/features" },
    { hreflang: "en-IE", path: "/ie/features" },
    { hreflang: "en-KE", path: "/ke/features" },
    { hreflang: "en-MX", path: "/mx/features" },
    { hreflang: "en-MY", path: "/my/features" },
    { hreflang: "en-NG", path: "/ng/features" },
    { hreflang: "en-NZ", path: "/new-zealand/features" },
    { hreflang: "en-PH", path: "/ph/features" },
    { hreflang: "en-PK", path: "/pk/features" },
    { hreflang: "en-SA", path: "/sa/features" },
    { hreflang: "en-SG", path: "/singapore/features" },
    { hreflang: "en-TH", path: "/th/features" },
    { hreflang: "en-TZ", path: "/tz/features" },
    { hreflang: "en-UG", path: "/ug/features" },
    { hreflang: "en-US", path: "/usa/features" },
    { hreflang: "en-VN", path: "/vn/features" },
    { hreflang: "en-ZA", path: "/za/features" },
    { hreflang: "x-default", path: "/features" },
  ],
  faq: [
    { hreflang: "en", path: "/faq" },
    { hreflang: "en-AE", path: "/uae/faq" },
    { hreflang: "en-AU", path: "/au/faq" },
    { hreflang: "en-BD", path: "/bd/faq" },
    { hreflang: "en-BR", path: "/br/faq" },
    { hreflang: "en-CA", path: "/canada/faq" },
    { hreflang: "en-EG", path: "/eg/faq" },
    { hreflang: "en-GB", path: "/uk/faq" },
    { hreflang: "en-GH", path: "/gh/faq" },
    { hreflang: "en-ID", path: "/id/faq" },
    { hreflang: "en-IE", path: "/ie/faq" },
    { hreflang: "en-IN", path: "/in/faq" },
    { hreflang: "en-KE", path: "/ke/faq" },
    { hreflang: "en-MX", path: "/mx/faq" },
    { hreflang: "en-MY", path: "/my/faq" },
    { hreflang: "en-NG", path: "/ng/faq" },
    { hreflang: "en-NZ", path: "/new-zealand/faq" },
    { hreflang: "en-PH", path: "/ph/faq" },
    { hreflang: "en-PK", path: "/pk/faq" },
    { hreflang: "en-SA", path: "/sa/faq" },
    { hreflang: "en-SG", path: "/singapore/faq" },
    { hreflang: "en-TH", path: "/th/faq" },
    { hreflang: "en-TZ", path: "/tz/faq" },
    { hreflang: "en-UG", path: "/ug/faq" },
    { hreflang: "en-US", path: "/usa/faq" },
    { hreflang: "en-VN", path: "/vn/faq" },
    { hreflang: "en-ZA", path: "/za/faq" },
    { hreflang: "x-default", path: "/faq" },
  ],
};

/**
 * Country-aware blog cluster (website change 2026-10-22). The global /blog and
 * the 8 market blog hubs are regional variants of one archive. Only the CLEAN
 * hubs join — the query-param views (?category / ?region / ?q / ?page) are not
 * equivalent across markets, so the resolver gates this on an empty query.
 */
export const BLOG_CLUSTER: ReadonlyArray<ClusterMember> = [
  { hreflang: "en", path: "/blog" },
  { hreflang: "en-AE", path: "/uae/blog" },
  { hreflang: "en-AU", path: "/au/blog" },
  { hreflang: "en-CA", path: "/canada/blog" },
  { hreflang: "en-GB", path: "/uk/blog" },
  { hreflang: "en-IN", path: "/in/blog" },
  { hreflang: "en-NZ", path: "/new-zealand/blog" },
  { hreflang: "en-SG", path: "/singapore/blog" },
  { hreflang: "en-US", path: "/usa/blog" },
  { hreflang: "x-default", path: "/blog" },
];
