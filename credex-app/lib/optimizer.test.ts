
import { describe, it, expect } from "vitest";
import { getEligibleModels } from "./optimizer";
import type { ModelPricing, WorkloadLine } from "./types";

const testPricing: ModelPricing[] = [
  {
    id: "flagship-model",
    name: "Flagship Model",
    provider: "OpenAI",
    tier: "flagship",
    inputPrice: 5,
    outputPrice: 15,
    sourceUrl: "https://example.com",
    lastVerified: "2026-12-13",
  },
  {
    id: "mid-model",
    name: "Mid Model",
    provider: "OpenAI",
    tier: "mid-tier",
    inputPrice: 2,
    outputPrice: 8,
    sourceUrl: "https://example.com",
    lastVerified: "2026-12-13",
  },
  {
    id: "small-model",
    name: "Small Model",
    provider: "OpenAI",
    tier: "smallest",
    inputPrice: 0.5,
    outputPrice: 2,
    sourceUrl: "https://example.com",
    lastVerified: "2026-12-13",
  },
];

const testWorkload: WorkloadLine = {
  id: "test-1",
  modelId: "flagship-model",
  requestsPerMonth: 1000,
  inputTokens: 1000,
  outputTokens: 500,
  taskType: "chat",
  qualityRequirement: "good-enough",
  repeatedPrefixPercent: 0,
  batchEligiblePercent: 0,
};

describe("getEligibleModels", () => {
  it("returns only flagship models for frontier workloads", () => {
    const result = getEligibleModels(
      { ...testWorkload, qualityRequirement: "frontier" },
      testPricing
    );

    expect(result.map((model) => model.tier)).toEqual([
      "flagship",
    ]);
  });

  it("allows flagship and mid-tier models for good-enough workloads", () => {
    const result = getEligibleModels(
      { ...testWorkload, qualityRequirement: "good-enough" },
      testPricing
    );

    expect(result.map((model) => model.tier)).toEqual([
      "mid-tier",
      "flagship",
    ]);
  });

  it("allows all tiers for cheapest workloads", () => {
    const result = getEligibleModels(
      { ...testWorkload, qualityRequirement: "cheapest" },
      testPricing
    );

    expect(result.map((model) => model.tier)).toEqual([
      "smallest",
      "mid-tier",
      "flagship",
    ]);
  });

  it("sorts eligible models by lowest monthly cost", () => {
    const result = getEligibleModels(
      { ...testWorkload, qualityRequirement: "cheapest" },
      testPricing
    );

    const costs = result.map((model) =>
      model.inputPrice + model.outputPrice
    );

    expect(costs).toEqual([2.5, 10, 20]);
  });
});
