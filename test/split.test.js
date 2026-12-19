import test from "node:test";
import assert from "node:assert";
import { validateSplit } from "../src/split.js";
test("valid split totals", () => {
  const p = validateSplit([{name:"A",amount:"12.5"},{name:"B",amount:"7.5"}]);
  assert.equal(p.total, "20.0000000"); assert.equal(p.count, 2);
});
test("rejects single recipient and bad amount", () => {
  assert.throws(() => validateSplit([{name:"A",amount:"1"}]));
  assert.throws(() => validateSplit([{name:"A",amount:"0"},{name:"B",amount:"1"}]));
});
