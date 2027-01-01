# Plan — MCP: serve the full publicly-claimed feature catalogue from a pinned Product-Truth feature export  *(rev 3 — folds Sol r1 REJECT and Astra r2 ACCEPT_WITH_CHANGES: adds §2a cross-cutting contracts — unknown-value/availability, withdrawal-survives-rollback, exact-equality manifest, response-budget limits, one expected-diff oracle, publication boundary; D-SCOPE now a prerequisite)*

- **Plan id:** PLAN-HELLOG-0014 (allocated by `plan-id.mjs next` after PLAN-HELLOG-0013; `plan-id.mjs check` to be re-run after the branch is pushed — `next` could not fetch the trunk because the estate default remote name is `master` while this repo's trunk is `main`)
- **Branch:** `plan/hellog-0014-mcp-feature-catalogue-from-product-truth` · **Repo:** MeruLocal/HelloGrowthCRMwebsite_MCP · **Trunk:** `main` (head `486f30d`, verified `origin/HEAD -> origin/main`)
- **Mode:** PLAN (plan only, no code). Each BUILD is its own PR carrying `Implements: PLAN-HELLOG-0014 (PR-x)`.
- **Change tags:** `product`, `customer_visible`, `public_api`
- **Tier:** T2 — first reviewer, then fold, then second reviewer blind (default Sol → Astra). No human gate owed by the tier; **public deploy is separately gated** (see Freeze).
- **Owed (workflow.mjs obligations, 11):** intent, necessary_changes, premise_check, acceptance_criteria, blast_radius, caller_inventory, compatibility_test, competitor_scan, chatbot_kb, help_content, smoke_test
- **Restricted areas touched (G2):** none by this plan. Any child BUILD that edits pricing/compliance copy (`pricing.ts`, the money lines of `website-mirror.ts`) is **out of scope** and carries the founder's area-naming word verbatim if ever added. Prices and money copy remain the PT-B track (hellocrm #10308), held for the founder.
- **Freeze in force?** **Yes — deploy freeze.** PLAN-HELLOG-0003 (#102) release gate **G1–G5 blocks the public deploy** of every BUILD in this repo until that safety release ships. This plan is authored and its BUILDs may be built and proved **on a draft branch**; nothing here deploys to the live public MCP until G1–G5 clears **and** the founder approves the release.
- **Dependency:** a **feature-catalogue export** (descriptive cards for the claimed feature set) that does not exist yet. The existing PT-A export (`truth.mcp.json`) carries *facts* — limits, currencies, and exactly **2** feature-availability booleans (`features.task_boards.plans.*`) — not descriptions. See Premise #3 and Founder decision D-SRC.
- **Sibling / prior art:** PLAN-HELLOG-0011 (MCP product-truth *limits* consumer, on `main`); PLAN-HGC-0752 (hellocrm PT-A/B/C/D program); the v9.9 Product-Truth spreadsheet (founder, 2026-12-28).
- **Date:** 2027-01-01
- **Scope:** the **website-data MCP** (public mirror of website content; no tenant data). The CRM-side MCP is out of scope.

## 0. Intent

- **Claim.** The deployed MCP (v2.1.0) serves **~75 hand-maintained feature cards** (`src/tools/features.ts` `RAW_FEATURES`) out of **567 live features we publicly claim on the website** (Product-Truth v9.9, "On website = yes" ∩ live-on-PROD). Measured coverage against the live served corpus is ~38–47% depending on the cut (analysis 2026-12-24, MCP v2.1.0); **verticals are worst (~20%)**. AI assistants reading the MCP therefore get an incomplete picture of the product, and the catalogue is hand-typed, so it drifts and goes stale (`/health` = `degraded`, 12 content mirrors >7 days old as of 2026-12-24).
- **Mechanism.** Introduce a **pinned, generated feature catalogue** for the claimed feature set, built with the **same trust pattern the repo already uses for PT-A** (`scripts/build-product-truth.mjs` → `src/data/product-truth.ts`, sha256-pinned, `check:truth` ratchet in `verify`): a reviewed source export → a generator → a single generated data module → the `features_list`/`features_get` tools render a template over it → a ratchet fails the build if a hand edit drifts the catalogue. Start with the **on-website claimed set (~567)**; infra/internal/security rows stay out by design.
- **Observable.** `features_list` returns the claimed feature set (target count reconciled against v9.9, not 75); every card's plan flags and any availability come from the pin; industry/vertical features are represented (vertical coverage rises from ~20% toward parity with the claimed set); `check:truth` (or a sibling `check:features`) fails on a hand edit; `/health` feature-surface freshness stamp advances on each refresh.
- **Risk.** A public API that AI clients call. Mitigations: **no tool name, schema or output-field change** (additive rows only, G13); a recorded contract baseline of the deployed artifact compared before/after; prices and money copy untouched (PT-B); the deploy stays behind the G1–G5 freeze and a founder release. A wrong-but-green pin (source asserts only that it equals the declared catalogue) is mitigated by the reviewed-refresh-PR model PT-A already uses.

## 0a. Necessary changes (this PR only)

- [x] `docs/plans/2027-01-01-plan-hellog-0014-mcp-feature-catalogue-from-product-truth.md` — this plan

**Precondition before any child BUILD (Sol r1):** **D-SRC is settled** and the chosen source is shown to contain a **field-complete, publication-approved** card for each ID in an **exact versioned ID manifest** — every field (title, category, summary, bullets, plan flags, availability, country scope, lifecycle, learn-more URL) present or explicitly null with a recorded null-handling rule and a named publication approver. PR-A is not specified until this holds.

Child BUILD PRs, built later (each `Implements: PLAN-HELLOG-0014 (PR-x)`; paths to be verified on `main` at build time):
- [ ] **PR-A — source, schema & ID manifest.** A feature-catalogue export contract (card fields above) + JSON schema + an **exact versioned manifest of publishable IDs with explicit exclusions** + a **signed-off field-level mapping** from the source (null handling, provenance, approver) + a pinned sample under `test-data/feature-catalogue/<version>/`, sha256-pinned like PT-A. **Fail-closed:** any row with unknown/draft lifecycle or unknown scope is excluded, never published. Source per Founder decision **D-SRC**.
- [ ] **PR-B — generator + reader + ratchet.** `scripts/build-feature-catalogue.mjs` (mirrors `build-product-truth.mjs`) → a generated module; a single reader; `check:features` wired into `verify`/`prepublishOnly`; literal-ratchet so a hand-typed card fails the build.
- [ ] **PR-C — consume into the tools.** `features_list`/`features_get` (and the feature surfaces of `website-mirror.ts`) render from the generated catalogue; **legacy slug/alias map with collision detection**; zero-result contract from HELLOG-0003 respected (`not_available` ≠ "no entry"). **Before committing PR-C, measure a response budget** — serialized `features_list` size, latency and any client truncation at the full set; if the unchanged tool shape cannot carry it, a **contract-preserving** option (compact fields behind the same schema, or opt-in paging that defaults to today's behaviour) is chosen and re-reviewed, never a silent contract change. Ship a **rollback for a bad-but-green pin** (revert to the previous pinned version without restoring retired claims).
- [ ] **PR-D — reviewed manual re-pin + freshness (de-automated, Sol r1 CUT).** No scheduled automation initially: a **reviewed manual re-pin** PR plus `/health` reporting **source-as-of, expiry and overdue** behaviour for the feature catalogue, so staleness is visible and fails loud. (Does not repair the other 12 stale mirrors — those stay on their own tracks.)
- [ ] tests: one per acceptance criterion; contract baseline before/after.

## 0b. What we already know (G4)

| Source | What it said | What this plan does about it |
|---|---|---|
| PLAN-HELLOG-0011 (`main`) | a product-truth generator + pin + `check:truth` already exist, scoped to **plan limits** (PT-A) | reuse the pattern; do **not** rebuild it; extend it to descriptive features |
| pinned `truth.mcp.json` | carries `features` key but only **2** availability booleans (task_boards), not descriptions | a descriptive feature export is a new source (D-SRC); the fact store is not it |
| PLAN-HELLOG-0003 (#102) | LLM-visibility phase-1 release gate **G1–G5**; zero-result contract; `not_available` status | BUILDs respect the zero-result contract; deploy waits on G1–G5 |
| Coverage analysis 2026-12-24 (MCP v2.1.0) | 25→75 cards served vs 567 claimed; ~38–47%; verticals ~20%; integrations ~80% | sets the target and the acceptance counts |
| `/health` 2026-12-24 | `degraded`; 12 mirrors >7d stale; integrations the one fresh surface | PR-D adds feature-surface freshness + refresh |
| founder money-copy hold (PT-B, #10308) | prices/promotions held for the founder | out of scope; this plan defines no price |
| reviewer history (PLAN-HELLOG-0001) | two reviewers rejected a broad multi-package release ("too many moving parts") | scope kept to one capability, phased into small PRs on one proven pattern |

## 1. Premise (G8) — claim type: *missing feature* (product requirement + repository inventory; no running system required)

On `origin/main` @ `486f30d`:

| # | Claim | Evidence | True? |
|---|---|---|---|
| 1 | `features_list` serves a hand-maintained catalogue of ~75 cards | `src/tools/features.ts` `RAW_FEATURES` (75 objects); `// do not edit` absent — hand-authored | **yes** |
| 2 | The product claims ~567 live features on the website | Product-Truth v9.9 "HelloGrowthCRM features" tab: 567 rows with On-website=yes ∩ status live ∩ on-PROD | **yes** |
| 3 | A product-truth generator exists, but only for facts/limits — **not** a descriptive feature catalogue | `scripts/build-product-truth.mjs`, `src/data/product-truth.ts` (`// GENERATED`), `check:truth` in `package.json`; `truth.mcp.json.features` = 2 booleans | **yes — corrects the original "no generator" premise** |
| 4 | Public deploy is frozen behind G1–G5 | PLAN-HELLOG-0011 header; PLAN-HELLOG-0003 (#102) | **yes** |

The original premise handed to this run ("no generator; content hand-maintained") was **half true**: facts are generated; the *descriptive feature catalogue* is not. The plan is re-pointed accordingly. No premise is false in a way that drops the run.

## 2. What changes

Four small additive BUILDs, each its own PR, each on the one pattern PT-A already proved. **Additive only (G13):** rows are added; no tool name, schema or field is removed or narrowed; legacy slugs are kept.

- **PR-A — source & schema.** Define the feature-card contract and pin a first export covering the on-website claimed set (~567). No descriptions are invented here: they come from D-SRC.
- **PR-B — generator + ratchet.** `build-feature-catalogue.mjs` compiles the pin into a generated module; `check:features` in `verify`; a hand edit fails the build.
- **PR-C — consume.** Tools render from the generated catalogue; `website-mirror.ts` feature surfaces read the same module; HELLOG-0003 zero-result/`not_available` contract preserved.
- **PR-D — refresh job.** A reviewed re-pin cadence + `/health` feature-freshness, so the catalogue never silently expires.

Explicitly **out of scope:** prices and money copy (PT-B); tool transport/schema changes (HELLOG-0003 later phases); the ~316 infra/internal/security/no-area live rows (correctly not served); any public deploy (frozen).

## 2a. Cross-cutting contracts (Sol r1 + Astra r2 — settle before the PR they gate)

- **C1 · Unknown-value / availability contract (Astra "ONE THING").** Before PR-B, specify the *wire representation* of an unknown plan flag or availability, and the approved *provenance* for each availability field. A description's publication approval is **not** evidence of plan entitlement. AC-02 (omit where no PT-A fact), PR-A (field-complete), and §5 (only-added-rows) are reconciled by this rule: an unsupported flag is **represented as unknown, never asserted**, and any change to an existing card's asserted flag is an intended entry in the expected-diff oracle (C4), not a silent edit.
- **C2 · Withdrawal survives rollback.** A **versioned withdrawal/exclusion list** takes precedence over catalogue data and aliases across **all** surfaces (tools, `website-mirror.ts`, generated `llms`). Rolling back to an older pin MUST NOT resurrect a withdrawn claim. Test: an old pin containing a later-withdrawn feature, rolled forward/back, never serves it. This **narrows "additive only" (G13)**: withdrawal is the one allowed removal and follows the removal procedure.
- **C3 · Exact-equality manifest validation.** Generation **fails** (does not silently omit) if any approved-manifest ID is unpublishable (unknown lifecycle/scope); publishable-source IDs, approved-manifest IDs and generated IDs MUST be exactly equal; explicit exclusions MUST be disjoint from the manifest.
- **C4 · One expected-diff oracle.** A single machine-readable artifact — exact published IDs, each intended existing-card change, alias outcomes, response shapes — is the only oracle; AC-01/AC-04, §5 and the smoke test all read it (so they cannot disagree), and it covers `features_list`, `features_get`, `features_list_products` and the mirror-derived `llms` corpus.
- **C5 · Response-budget limits (not just measurements).** PR-C names supported client configs, **max response bytes, latency/concurrency targets and a truncation-detection test**. If the full set breaks the unchanged default response, the run **stops and re-reviews an explicit API change** — compaction/paging is not relabelled "contract-preserving".
- **C6 · Publication boundary (the real isolation boundary here — not CRM RLS).** Validate public fields and an **allowlist of URL schemes/hosts**; excluded or raw source fields (internal notes, private URLs, customer names) MUST NOT reach the generated module or the corpus. A spreadsheet export is untrusted input.
- **C7 · Release baseline.** Because BUILDs sit behind the G1–G5 freeze, the before/after contract baseline is re-captured against the **actual post-G1–G5 release candidate**, not only today's deployed artifact.

## 3. Acceptance criteria (frozen at P2 — all read the C4 expected-diff oracle)

- **AC-01** `features_list` returns **exactly the IDs in the versioned manifest** (PR-A), with every manifest ID present and no ID outside it — reconciliation lists any missing/extra ID, duplicates fail. No "≥ target". *(Negative: an infra/internal/unknown-lifecycle row is absent.)*
- **AC-02** Every served card's `free`/`growth` flags and any availability trace to a **provenance** (PT-A fact where one exists; otherwise the field is omitted, never asserted from a marketing claim); a planted hand edit fails `check:features`.
- **AC-03** Vertical/industry features are represented: served vertical count rises from the 2026-12-24 ~20% toward the manifest's vertical set (exact target in PR-A).
- **AC-04** **Per-slug before/after diff for every existing slug:** no existing card's slug, title, category, URL or `features_get` result changes unless the diff lists it as an intended, reviewed change; no slug/alias collision; `tools/list` and `features_list` response *shape* unchanged except added rows. *(Regression: `pricing_get_plans` output byte-identical.)*
- **AC-05** `/health` reports feature-catalogue **source-as-of, expiry and overdue**; the stamp advances after a re-pin and reads `overdue` past expiry.
- **AC-06** Measured `features_list` response budget recorded (serialized bytes, latency) and the unchanged API shown to carry the full set, or the contract-preserving fallback proven.

## 4. Blast radius & caller inventory

- **Files:** `src/tools/features.ts`, `src/data/website-mirror.ts` (feature surfaces only), new `scripts/build-feature-catalogue.mjs`, new generated data module, `package.json` (`verify`), `src/tools/llms-txt.ts` (corpus regenerates from the mirror — verify `generate_llms_txt`/`check_llms_txt` still pass; note the known `llms.txt` > `llms-full.txt` inversion observed 2026-12-24).
- **Callers:** `features_list`, `features_get`, `features_list_products`; `generate_llms_txt` (consumes the mirror); any registry/submission pack that embeds feature counts. External callers are AI assistants calling `features_list` — additive rows only, so no contract break.

## 5. Compatibility test

Capture the deployed artifact's `initialize`, `tools/list` (with schemas) and a `features_list` call before PR-C; after, the only diff is added catalogue rows. Legacy slugs resolve via `features_get`. Transport paths unchanged.

## 6. Competitor scan (owed by `product`) — AI-discoverability of the feature surface

Grounded in memory (competitors hub: Zoho, HubSpot, Kylas, GoHighLevel, Salesforce) and to be confirmed on both engines (Astra + one WebSearch agent per competitor) at build time:
- The differentiator here is **machine-readable completeness**: whether rivals expose a full, current feature surface to LLMs (MCP server / `llms.txt` / structured feature pages). HubSpot and Zoho publish extensive structured feature/docs pages that LLMs ingest; few expose a dedicated MCP. HelloGrowthCRM already *has* an MCP — the gap is that it under-serves our own catalogue, so a rival's richer HTML can out-rank our thinner machine surface in AI answers.
- **Honest position:** we are *ahead* on having an MCP at all, *behind* on catalogue completeness versus the big players' structured docs. This plan closes the completeness gap. *(Two-engine verification owed in the first BUILD that touches positioning copy.)*
- **Sol r1 note:** the competitor scan is context, not a gate — it does **not** establish catalogue correctness or release safety, which AC-01/AC-04 and the field-mapping do.

## 7. Chatbot KB & help content (owed by `customer_visible`)

- **Chatbot KB (P3c):** this change is MCP-internal (it changes what AI assistants read, not a product screen), so no in-product capability is added. The KB note records that the MCP now serves the full claimed catalogue and that `features_list` is the **approved public catalogue** for "what features does HelloGrowthCRM have" — **not** the product's entitlement authority nor a complete inventory of everything implemented (Astra r2); the onboarding bot needs no new screen pointer. Recorded in `adapters.json → chatbot_sources` at build time.
- **Help content:** none owed in-product; the "feature list" help article (if any references the MCP/llms surface) is checked for staleness in PR-C.

## 8. Smoke test (env: live MCP `mcp.hellogrowthcrm.com`, read-only; or local `npm run dev` for built PRs)

1. ⭐ Call `features_list`. **Expected:** the served IDs equal the C4 expected-diff manifest exactly (no missing, no extra, no duplicate), not 75. **(new)**
2. ⭐ Call `features_list` and filter to a vertical (e.g. "insurance"/"study abroad"). **Expected:** vertical cards present. **(new)**
3. Call `features_get` for a legacy slug served today (e.g. `dashboard`). **Expected:** still resolves (no regression). *(regression, untouched-path)*
4. ⭐ **Negative:** search `features_list` for an infra/internal feature on the do-not-publish list (e.g. "edge function runtime"). **Expected:** absent / `not_available`, never a fabricated card.
5. Plant `200 leads`-style hand edit in the generated module and run `npm run check:features`. **Expected:** build fails (ratchet). **(new)**
6. Call `pricing_get_plans`. **Expected:** byte-identical to pre-change (prices untouched, PT-B). *(regression)*
7. Fetch `/health`. **Expected:** feature-catalogue freshness stamp present and current. **(new)**

*Observed values are written into the evidence record at P4 of each BUILD, never into this plan.*

## 9. Founder decisions (genuinely the founder's — named, not made)

- **D-SRC — source of the descriptions.** Two options: **(a)** generate the catalogue from the **v9.9 Product-Truth spreadsheet** directly (fast; the sheet already has titles/areas/descriptions for 567), pinned by sha256; or **(b)** wait for / request a **hellocrm feature-catalogue export** in the PT program (PT-A/B/C/D family) so app, website and MCP share one upstream source. Recommendation: **(a) now, migrate to (b) when the PT program ships a feature export** — it unblocks immediately without new upstream work. *Founder's call.*
- **D-SCOPE — how wide (a settled *prerequisite*, alongside D-SRC — Astra r2: the three are materially different publication contracts).** On-website claimed set **~567** (recommended), all real customer-facing **~683**, or verticals-plus-top-gaps first **~150**. The manifest (C3) cannot be frozen until this is chosen. Recommendation: **~567**.
- **D-DEPLOY — release.** Even once built and green, public deploy waits on **G1–G5** and a founder release word. No deploy is requested by this plan.

## Review record

- Reviewers (user-selectable): **Sol → Astra (second blind)** [default]. To change: `state.mjs set --reviewers a,b`.
- _Sol (rev 1, plan `04355d60`):_ **REJECT.** Blockers: D-SRC undecided and no field-complete source proven (PR-A cannot be specified); AC-01 "≥ target" would pass duplicates/prohibited rows; "only added rows" unproven — need per-slug diff; ~567 cards need a measured response budget. Risks: marketing claim ≠ entitlement; "on website" filter is a weak publication boundary (fail-closed); re-pin timestamp ≠ fact freshness. Cut PR-D automation and the competitor-scan-as-gate.
- _Fold (rev 2, accepted):_ D-SRC made a **precondition** of PR-A; PR-A now owes an **exact versioned ID manifest + field-level mapping + approver + fail-closed lifecycle**; AC-01 rewritten to exact-manifest with reconciliation; AC-04 rewritten to **per-slug before/after diff + alias-collision**; AC-06 added (response budget); PR-C gains a response budget + bad-but-green rollback; PR-D **de-automated** to a reviewed manual re-pin with overdue `/health`; competitor scan marked non-gating. Rejected: none.
- _Astra (rev 2, blind, plan `b5beb466`):_ **ACCEPT_WITH_CHANGES** — resolves Sol's r1 REJECT. Blockers (all accepted, folded into rev 3 §2a): availability/unknown-value contract (C1); withdrawal-survives-rollback (C2); exact-equality manifest validation (C3); one expected-diff oracle reconciling AC-01/AC-04/§5/smoke (C4); response-budget pass/fail limits (C5). Risks/missing folded: publication boundary + URL allowlist (C6); release-candidate baseline (C7); derive expiry from source-as-of; §7 "approved public catalogue" wording; D-SCOPE a prerequisite. Cut (accepted): competitor research out of BUILDs; speculative paging/compaction out of committed scope; stale "refresh job" label removed.
- _Reconciliation:_ Sol REJECT → folded (rev 2) → Astra ACCEPT_WITH_CHANGES (resolves the REJECT). All Astra blockers accepted and folded into rev 3 §2a/§3/§7/§9; **none rejected.** Outstanding items are the three founder decisions (D-SRC, D-SCOPE, D-DEPLOY), which gate PR-A and are the founder's by design — not reviewer blockers. Plan is ready to freeze at P2; no BUILD starts until the founder settles D-SRC + D-SCOPE and G1–G5 clears.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
