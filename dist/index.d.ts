/**
 * cricket-identity — shared player-name matching for the cricket projects.
 *
 * SINGLE SOURCE OF TRUTH. This file used to be hand-mirrored across:
 *   wwc-draft:              lib/fuzzy-name-match.ts
 *   cricket-auction-helper: src/lib/fuzzy-name-match.ts
 * with a "copy verbatim when you change one" rule — which let the two drift and
 * caused real mismatches. Both apps now consume this package instead
 * (github:nishantsingodia/cricket-identity); each keeps a 1-line re-export shim
 * so existing import paths keep working. Edit the algorithm HERE only, then
 * bump the version and reinstall in the consumers.
 *
 * The points feed (wwc-points-bot) does its name matching in Python and is NOT a
 * consumer of this package; keep the two behaviours aligned via shared fixtures.
 */
/**
 * Normalize a player name for comparison:
 *   - NFKD decompose + strip combining diacritics  (handles "Élise" → "elise")
 *   - lowercase
 *   - strip everything except [a-z ] — removes hyphens (joining for surname-prefix
 *     matching: "Wyatt-Hodge" → "wyatthodge"), apostrophes, dots, digits
 *   - collapse whitespace
 */
export declare function normName(s: string): string;
/**
 * Given a player name and an array of candidate names, return the best-matching
 * candidate (returned as the original un-normalized string) or null.
 *
 * Callers do NOT need to pre-normalize — both sides are normalized internally
 * with the same normName function, guaranteeing consistency.
 *
 * Strategies (in descending confidence):
 *
 *   1. Exact normalized match
 *      "Sophie Ecclestone" ↔ "Sophie Ecclestone" ✓
 *
 *   2. Surname + first initial
 *      "A Canning" ↔ "Ava Canning"  (surname "canning", initial "a")
 *      "S Mandhana" ↔ "Smriti Mandhana"
 *
 *   3. Surname prefix + initial — married / hyphenated name changes
 *      "Wyatt" ↔ "Wyatt-Hodge"   (norm: "wyatt" prefix of "wyatthodge")
 *      "Sciver" ↔ "Sciver-Brunt" (norm: "sciver" prefix of "sciverbrunt")
 *      Guard: min(len_a, len_b) >= 4 — prevents short-surname false positives
 *
 *   4. Full-name prefix either direction
 *      "Renuka Singh" ↔ "Renuka Singh Thakur"
 *      "Chamari" ↔ "Chamari Athapaththu"
 *
 *   5. Surname unique in candidate set
 *      "WK Dilhari" ↔ "Kaveesha Dilhari" when she's the only "dilhari"
 *
 * Edge cases handled:
 *   - Diacritics: "Élise" matches "Elise" (NFKD strip)
 *   - Hyphenated first names: "Sarah-Jane" → "sarahjane" (strip, not space)
 *   - Dutch/South Asian prefixes ("van der", "bin"): last-word surname extraction
 *     works correctly since surnameOf returns the final word
 *   - Mononyms: "Chamari" → strategy 4 prefix fires against "Chamari Athapaththu"
 *   - Returns null (not a guess) when multiple candidates match a strategy —
 *     ambiguity is surfaced, not silently resolved
 */
export declare function fuzzyMatchName(name: string, candidates: string[]): string | null;
//# sourceMappingURL=index.d.ts.map