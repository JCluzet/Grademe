import { describe, expect, it } from "vitest";

import { cooldownMessage, remainingCooldown } from "./cooldown";

describe("cooldownMessage", () => {
  it.each([
    [135_000, "2 minutes and 15 seconds"],
    [60_100, "1 minute and 1 second"],
    [60_000, "1 minute"],
    [45_000, "45 seconds"],
    [80, "1 second"],
  ] as const)("rounds %i ms up to %s", (duration, label) => {
    expect(cooldownMessage(duration)).toBe(`You can grade again in ${label}.`);
  });

  it("clears the notice when grading is available", () => {
    const end = "2026-06-14T18:30:00.000Z";
    const now = Date.parse(end);
    expect(remainingCooldown(end, now - 1)).toBe(1);
    expect(cooldownMessage(remainingCooldown(end, now))).toBe("");
    expect(remainingCooldown(end, now + 1)).toBe(0);
    expect(remainingCooldown(null, now)).toBe(0);
  });
});
