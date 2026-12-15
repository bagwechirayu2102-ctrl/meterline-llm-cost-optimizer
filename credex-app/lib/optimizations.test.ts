
import { describe, it, expect } from "vitest";
import {
  calculateCachingSavings,
  calculateBatchSavings,
  calculateCommittedCapacitySavings,
} from "./optimizations";
import type { ModelPricing, WorkloadLine } from "./types";

const testModel: ModelPricing = {
  id: "test-model",
  name: "Test Model",
  provider: "OpenAI",
  inputPrice: 2,
  outputPrice: 8,
  cacheReadPrice: 0.1,
  sourceUrl: "https://example.com",
  lastVerified: "2026-12-13",
};

const testWorkload: WorkloadLine = {
  id: "test-1",
  modelId: "test-model",
  requestsPerMonth: 1000,
  inputTokens: 1000,
  outputTokens: 500,
  taskType: "chat",
  qualityRequirement: "good-enough",
  repeatedPrefixPercent: 50,
  batchEligiblePercent: 0,
};

describe("calculateCachingSavings", () => {
  it("calculates prompt caching savings correctly", () => {
    const result = calculateCachingSavings(
      testWorkload,
      testModel
    );

    expect(result.eligible).toBe(true);
    expect(result.normalInputCost).toBe(1);
    expect(result.cachedInputCost).toBe(0.05);
    expect(result.monthlySavings).toBe(0.95);
  });

  it("returns zero savings when cache pricing is unavailable", () => {
    const modelWithoutCache = {
      ...testModel,
      cacheReadPrice: undefined,
    };

    const result = calculateCachingSavings(
      testWorkload,
      modelWithoutCache
    );

    expect(result.eligible).toBe(false);
    expect(result.monthlySavings).toBe(0);
  });

  it("returns zero savings when repeated prefix is zero", () => {
    const result = calculateCachingSavings(
      { ...testWorkload, repeatedPrefixPercent: 0 },
      testModel
    );

    expect(result.monthlySavings).toBe(0);
  });

  it("rejects repeated prefix percentages above 100", () => {
    expect(() =>
      calculateCachingSavings(
        { ...testWorkload, repeatedPrefixPercent: 150 },
        testModel
      )
    ).toThrow(
      "Repeated prefix percentage must be between 0 and 100."
    );
  });
});

describe("calculateBatchSavings", () => {
  it("calculates batch processing savings correctly", () => {
    const modelWithBatch: ModelPricing = {
      ...testModel,
      batchDiscount: 0.5,
    };

    const result = calculateBatchSavings(
      { ...testWorkload, batchEligiblePercent: 50 },
      modelWithBatch
    );

    expect(result.eligible).toBe(true);
    expect(result.normalCost).toBe(3);
    expect(result.batchCost).toBe(1.5);
    expect(result.monthlySavings).toBe(1.5);
  });

  it("returns zero savings when batch pricing is unavailable", () => {
    const result = calculateBatchSavings(
      testWorkload,
      { ...testModel, batchDiscount: undefined }
    );

    expect(result.eligible).toBe(false);
    expect(result.monthlySavings).toBe(0);
  });

  it("rejects batch eligibility percentages above 100", () => {
    expect(() =>
      calculateBatchSavings(
        { ...testWorkload, batchEligiblePercent: 150 },
        { ...testModel, batchDiscount: 0.5 }
      )
    ).toThrow(
      "Batch eligibility percentage must be between 0 and 100."
    );
  });

  it("rejects invalid batch discounts", () => {
    expect(() =>
      calculateBatchSavings(
        testWorkload,
        { ...testModel, batchDiscount: 1.5 }
      )
    ).toThrow("Batch discount must be between 0 and 1.");
  });
});

describe("calculateCommittedCapacitySavings", () => {
  it("calculates 20% committed capacity savings correctly", () => {
    const result = calculateCommittedCapacitySavings(
      testWorkload,
      testModel
    );

    expect(result.eligible).toBe(true);
    expect(result.normalCost).toBe(6);
    expect(result.committedCost).toBe(4.8);
    expect(result.monthlySavings).toBe(1.2);
  });

  it("returns zero savings when usage is zero", () => {
    const result = calculateCommittedCapacitySavings(
      { ...testWorkload, requestsPerMonth: 0 },
      testModel
    );

    expect(result.normalCost).toBe(0);
    expect(result.committedCost).toBe(0);
    expect(result.monthlySavings).toBe(0);
  });
});
