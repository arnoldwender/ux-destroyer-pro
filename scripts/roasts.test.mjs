import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const hookSrc = fs.readFileSync(
  path.resolve(process.cwd(), "src/store/useAntiPatterns.ts"),
  "utf8"
);

test("useAntiPatterns defines all 10 interactive anti-patterns without localStorage writes", () => {
  assert.equal(/localStorage\.setItem/.test(hookSrc), false);
  const ids = hookSrc.match(/^\s*id:\s*'[a-z]+'/gm) ?? [];
  assert.equal(ids.length, 10);
});
