import { describe, expect, it } from "vitest";
import { MemoryAdapter, Repository, emptyStore, parseStore } from "@/lib/store/repository";
import { STORE_VERSION, storeDocumentSchema } from "@/lib/types";
import { seedDemo } from "@/domains/workspace/seed";
import { atTime } from "@/lib/clock";

describe("repository", () => {
  it("round-trips a document", () => {
    const adapter = new MemoryAdapter();
    const repo = new Repository(adapter);
    const doc = emptyStore();
    repo.save(doc);
    expect(repo.load().version).toBe(STORE_VERSION);
  });

  it("returns empty store for corrupt json", () => {
    expect(parseStore("{not json")).toMatchObject({ items: [] });
  });

  it("keeps the sample day after save", () => {
    const adapter = new MemoryAdapter();
    const repo = new Repository(adapter);
    const seeded = seedDemo({ now: () => atTime(new Date("2026-08-19"), 10, 30) });
    expect(storeDocumentSchema.safeParse(seeded).success).toBe(true);
    repo.save(seeded);
    const loaded = repo.load();
    expect(loaded.items.map((item) => item.kind === "event" ? item.title : item.title)).toEqual(
      expect.arrayContaining(["Team standup", "Lunch", "Client call", "School pickup", "Buy milk on the way home", "Pharmacy closes at 7"]),
    );
  });
});
