import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    // Vitest's 5s default is too tight for the tests that re-import the whole
    // server graph: market-facts-uk.test.ts calls vi.resetModules() +
    // import("../index.js") per fixture case, and product-truth-consistency
    // shells out to a script. Measured on a dev machine: the first such import
    // costs 6.6s (later ones ~0.3s, the transform being cached) and
    // product-truth-consistency takes 7.6s — both over 5s, so they tipped over
    // as the bundled mirrors grew with a routine website resync. Nothing about
    // the assertions changed; only how long the runner waits for a slow import.
    testTimeout: 20_000,
    // media_list_videos merges the live YouTube Atom feed at request time. Tests
    // must not depend on the network (or on what was uploaded this week), so the
    // live fetch is switched off for the whole suite; parseYouTubeFeed and the
    // merge are covered with fixtures instead.
    env: { MCP_DISABLE_LIVE_YOUTUBE: "true" },
    include: ["src/**/*.{test,spec}.ts", "scripts/__tests__/**/*.{test,spec}.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "text-summary", "html", "lcov"],
      reportsDirectory: "coverage",
      include: ["src/**/*.ts"],
      exclude: [
        "src/**/*.{test,spec}.ts",
        "src/index.ts",
        "src/server.ts",
      ],
    },
  },
});
