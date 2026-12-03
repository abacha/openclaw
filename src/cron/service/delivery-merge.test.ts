import { describe, expect, it } from "vitest";
import { mergeCronDelivery } from "./delivery-merge.js";

describe("mergeCronDelivery prefix", () => {
  it("sets, keeps and clears the delivery prefix", () => {
    const created = mergeCronDelivery(undefined, { prefix: "  [nightly]  " }, "announce");
    expect(created?.prefix).toBe("[nightly]");

    const kept = mergeCronDelivery(created, { bestEffort: true }, "announce");
    expect(kept?.prefix).toBe("[nightly]");

    const cleared = mergeCronDelivery(kept, { prefix: null }, "announce");
    expect(cleared?.prefix).toBeUndefined();
  });

  it("drops the prefix when the job switches to webhook delivery", () => {
    const next = mergeCronDelivery(
      { mode: "announce", prefix: "[nightly]" },
      { mode: "webhook", to: "https://example.test/hook" },
      "announce",
    );
    expect(next?.prefix).toBeUndefined();
  });
});
