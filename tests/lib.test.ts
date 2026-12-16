import assert from "node:assert/strict";
import test from "node:test";
import { talents } from "../src/data/talents.ts";
import { checkFile, photoRule, projectRule } from "../src/lib/files.ts";
import { createReference, emptyNomination, validateNomination } from "../src/lib/nomination.ts";
import { featuredEntry } from "../src/lib/month.ts";
import { emptyFilters, filterTalents, normalize } from "../src/lib/search.ts";

const valid = {
  ...emptyNomination, fullName: "اسم تجريبي كامل", gender: "female" as const, email: "a@example.com", institution: "كلية تجريبية", major: "هندسة", level: "السنة الأولى",
  field: "tech", track: "talents", title: "مشروع تجريبي", bio: "ن".repeat(40), description: "و".repeat(40), skills: "برمجة",
  agreePrivacy: true, agreeReview: true, agreeAccuracy: true, agreeConsent: true,
};
const names = (id: string) => id;

test("arabic normalisation folds spelling variants", () => {
  assert.equal(normalize("أحْمَد  هندسة"), normalize("احمد هندسه"));
});
test("search and filters combine", () => {
  assert.equal(filterTalents(talents, emptyFilters, names).length, talents.length);
  assert.deepEqual(filterTalents(talents, { ...emptyFilters, q: "اسماء" }, names).map((t) => t.slug), ["asma-marine-research"]);
  const both = filterTalents(talents, { ...emptyFilters, field: "engineering", track: "achievements" }, names);
  assert.ok(both.length > 0 && both.every((t) => t.field === "engineering" && t.track === "achievements"));
  assert.equal(filterTalents(talents, { ...emptyFilters, q: "لا يوجد شيء" }, names).length, 0);
});
test("valid nomination passes", () => assert.deepEqual(validateNomination(valid).errors, {}));
test("empty nomination reports required fields and consents", () => {
  const { errors, data } = validateNomination(emptyNomination);
  assert.equal(data, undefined);
  for (const k of ["fullName", "gender", "email", "field", "agreeConsent"] as const) assert.ok(errors[k], k);
  assert.equal(errors.phone, undefined);
});
test("nominating someone else requires the nominator", () => {
  const { errors } = validateNomination({ ...valid, nominationType: "other" });
  assert.ok(errors.nominatorName && errors.nominatorContact);
  assert.deepEqual(validateNomination({ ...valid, nominationType: "other", nominatorName: "مرشح", nominatorContact: "91234567" }).errors, {});
});
test("script URLs are rejected", () => {
  assert.ok(validateNomination({ ...valid, portfolioUrl: "javascript:alert(1)" }).errors.portfolioUrl);
});
test("files are judged by content, not name", async () => {
  const fake = new File(["<script>alert(1)</script>"], "photo.png", { type: "image/png" });
  assert.ok(await checkFile(fake, photoRule));
  const pdf = new File(["%PDF-1.7 demo content"], "p.pdf");
  assert.equal(await checkFile(pdf, projectRule), null);
  assert.ok(await checkFile(pdf, photoRule));
  assert.ok(await checkFile(new File([new Uint8Array(6 * 1024 * 1024)], "b.png"), photoRule));
});
test("reference format", () => assert.match(createReference(new Date("2026-06-01")), /^ONX-2026-[2-9A-HJ-NP-Z]{6}$/));
test("featured institution follows the month in Muscat time", () => {
  assert.equal(featuredEntry(new Date("2026-12-16T00:00:00Z")).institutionId, "mtc");
  assert.equal(featuredEntry(new Date("2026-12-31T21:00:00Z")).month, "2027-01"); // already January in Muscat
  assert.equal(featuredEntry(new Date("2030-01-01T00:00:00Z")).month, "2028-01");
});
