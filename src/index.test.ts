import { test } from "node:test";
import assert from "node:assert/strict";
import { normName, fuzzyMatchName } from "./index.ts";

test("normName strips diacritics, case, punctuation, hyphens", () => {
  assert.equal(normName("Élise Perry"), "elise perry");
  assert.equal(normName("Wyatt-Hodge"), "wyatthodge");
  assert.equal(normName("  S.  Mandhana  "), "s mandhana");
});

test("strategy 1 — exact normalized match", () => {
  assert.equal(fuzzyMatchName("Sophie Ecclestone", ["Sophie Ecclestone", "Nat Sciver"]), "Sophie Ecclestone");
});

test("strategy 2 — surname + first initial", () => {
  assert.equal(fuzzyMatchName("S Mandhana", ["Smriti Mandhana", "Shafali Verma"]), "Smriti Mandhana");
  assert.equal(fuzzyMatchName("A Canning", ["Ava Canning", "Ash Gardner"]), "Ava Canning");
});

test("strategy 3 — surname prefix (married/hyphenated)", () => {
  assert.equal(fuzzyMatchName("N Sciver", ["Nat Sciver-Brunt", "Sophie Ecclestone"]), "Nat Sciver-Brunt");
});

test("strategy 4 — full-name prefix either direction", () => {
  assert.equal(fuzzyMatchName("Renuka Singh", ["Renuka Singh Thakur", "Deepti Sharma"]), "Renuka Singh Thakur");
  assert.equal(fuzzyMatchName("Chamari", ["Chamari Athapaththu", "Harmanpreet Kaur"]), "Chamari Athapaththu");
});

test("strategy 5 — surname unique in candidate set", () => {
  assert.equal(fuzzyMatchName("WK Dilhari", ["Kaveesha Dilhari", "Inoka Ranaweera"]), "Kaveesha Dilhari");
});

test("ambiguity returns null, never a guess", () => {
  // two "patel" surnames, no disambiguating initial → null, not a silent pick
  assert.equal(fuzzyMatchName("Patel", ["Sunny Patel", "Smit Patel"]), null);
  assert.equal(fuzzyMatchName("X Nobody", ["Alpha Beta", "Gamma Delta"]), null);
});

test("empty candidate set returns null", () => {
  assert.equal(fuzzyMatchName("Anyone", []), null);
});
