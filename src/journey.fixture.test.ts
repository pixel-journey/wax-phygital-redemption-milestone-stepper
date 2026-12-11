import { describe, expect, it } from "vitest";
import { isFixtureOnly, staticJourney } from "./journey";

describe("isFixtureOnly", () => {
  it("is true for the six offline titles", () => {
    const row = staticJourney();
    expect(row.fromChain).toBe(false);
    expect(row.milestones).toHaveLength(6);
    expect(isFixtureOnly(row)).toBe(true);
  });
});
