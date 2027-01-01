import { it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { en, id } from "./copy";
import { sample } from "./sample";
it("covers both languages", () => {
  expect(Object.keys(en)).toEqual(Object.keys(id));
  expect(Object.values(id).every(Boolean)).toBe(true);
});
it("matches inventory summaries", () => {
  const s = sample(id);
  expect(s.counts.slice(1)).toEqual([s.soon.length, s.low.length]);
});
it("validates standalone manifest and PNG dimensions", () => {
  const m = JSON.parse(readFileSync("public/manifest.webmanifest", "utf8"));
  expect(m).toMatchObject({
    name: "Together",
    start_url: "/",
    display: "standalone",
    scope: "/",
  });
  for (const n of [192, 512]) {
    const icon = m.icons.find(
      (i: { sizes: string }) => i.sizes === n + "x" + n,
    );
    const bytes = readFileSync("public" + icon.src);
    expect(bytes.toString("ascii", 1, 4)).toBe("PNG");
    expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([n, n]);
  }
});
