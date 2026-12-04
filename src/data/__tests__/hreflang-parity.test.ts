import { describe, expect, it } from "vitest";
import fixture from "./hreflang-parity.fixture.json";
import { getHreflangTags } from "../website-mirror.js";

/**
 * Parity against the website itself.
 *
 * The fixture is not hand-written expectations: it is the output of
 * hellocrmwebsite's own `getHreflangTags` (src/lib/hreflang.ts), executed over
 * this path corpus against its real country registry and routes manifest, and
 * recorded verbatim. A failure here means the mirror and the website disagree
 * about what the site publishes — which is the only thing this mirror exists
 * to get right.
 *
 * Re-record both the fixture and src/data/hreflang-clusters.ts on every sync.
 */
describe(`hreflang parity with hellocrmwebsite @ ${fixture.website_commit}`, () => {
  const paths = Object.entries(fixture.paths as Record<string, number>);

  it("covers the whole recorded corpus", () => {
    expect(paths.length).toBeGreaterThan(250);
    expect(fixture.clusters.length).toBeGreaterThan(0);
  });

  it.each(paths)("emits the website's exact tag set for %s", (path, clusterIndex) => {
    const expected = (fixture.clusters as string[][])[clusterIndex]!;
    const actual = getHreflangTags(path)
      .map((tag) => `${tag.hreflang} ${tag.href}`)
      .sort();
    expect(actual).toEqual(expected);
  });
});
