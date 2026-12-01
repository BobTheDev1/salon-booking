import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { dayHoursText } from "./lib/opening-hours.ts";

// The salon's about sentence and opening hours show on every public page (sign-in, booking…) WITHOUT signing in
// and WITHOUT the database, so a preview link shows them too.
const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

test("the main sign-in page shows Sunday hours from the salon settings", () => {
  assert.match(read("./components/owner-login.tsx"), /dayHoursText\(salon\.opening_hours\.Sunday\)/);
  assert.equal(dayHoursText("09:00-22:00"), "9 AM–10 PM");
  assert.equal(dayHoursText("09:30-12:15"), "9:30 AM–12:15 PM");
  assert.equal(dayHoursText("closed"), "Closed");
});

test("public pages show the about sentence and opening hours from salon.json, with no database call", () => {
  const info = read("./components/salon-info.tsx");
  assert.match(info, /from "\.\.\/\.\.\/salon\.json"/);
  assert.match(info, /salon\.about/);
  assert.match(info, /openingHoursText\(salon\.opening_hours\)/);
  assert.doesNotMatch(info, /fetch\(|\/api\//, "salon-info must not call the server");
  // Mounted around the whole app, so every page (and any new customer page) gets it.
  assert.match(read("./main.tsx"), /<SalonInfo \/>/);
  // Hidden only while the owner's pages are open.
  assert.match(read("./styles.css"), /html\[data-owner\] #salon-info\s*{\s*display:\s*none/);
  assert.match(read("./app.tsx"), /setAttribute\("data-owner"/);
  const salon = JSON.parse(read("../salon.json"));
  assert.ok(salon.about.length > 0 && Object.keys(salon.opening_hours).length === 7);
});
