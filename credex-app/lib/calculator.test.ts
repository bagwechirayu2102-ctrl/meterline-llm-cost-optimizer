
import { describe, it, expect } from "vitest";
import { calculateWorkloadCost } from "./calculator";
import type { ModelPricing, WorkloadLine } from "./types";

const testPricing: ModelPricing[] = [
  {
    id: "test-model",
    name: "Test Model",
    provider: "OpenAI",
    inputPrice: 2,
    outputPrice: 8,
    sourceUrl: "https://example.com",
    lastVerified: "2026-12-13",
  },
];

const testWorkload: WorkloadLine = {
  id: "test-1",
  modelId: "test-model",
  requestsPerMonth: 1000,
  inputTokens: 1000,
  outputTokens: 500,
  taskType: "chat",
  qualityRequirement: "good-enough",
  repeatedPrefixPercent: 0,
  batchEligiblePercent: 0,
};

describe("calculateWorkloadCost", () => {
  it("calculates monthly input and output costs correctly", () => {
    const result = calculateWorkloadCost(
      testWorkload,
      testPricing
    );

    expect(result.inputCost).toBe(2);
    expect(result.outputCost).toBe(4);
    expect(result.monthlyCost).toBe(6);
  });

  it("throws an error when the model does not exist", () => {
    expect(() =>
      calculateWorkloadCost(
        { ...testWorkload, modelId: "unknown-model" },
        testPricing
      )
    ).toThrow("Model not found");
  });

  it("returns zero cost when there are zero requests", () => {
    const result = calculateWorkloadCost(
      { ...testWorkload, requestsPerMonth: 0 },
      testPricing
    );

    expect(result.monthlyCost).toBe(0);
  });

  it("rejects negative request counts", () => {
    expect(() =>
      calculateWorkloadCost(
        { ...testWorkload, requestsPerMonth: -100 },
        testPricing
      )
    ).toThrow("Invalid usage or pricing values.");
  });

  it("rejects repeated prefix percentages above 100", () => {
    expect(() =>
      calculateWorkloadCost(
        { ...testWorkload, repeatedPrefixPercent: 150 },
        testPricing
      )
    ).toThrow("Invalid usage or pricing values.");
  });

  it("rejects negative batch eligibility percentages", () => {
    expect(() =>
      calculateWorkloadCost(
        { ...testWorkload, batchEligiblePercent: -10 },
        testPricing
      )
    ).toThrow("Invalid usage or pricing values.");
  });

  it("rejects NaN repeated prefix percentages", () => {
    expect(() =>
      calculateWorkloadCost(
        { ...testWorkload, repeatedPrefixPercent: NaN },
        testPricing
      )
    ).toThrow("Invalid usage or pricing values.");
  });

  it("rejects infinite batch eligibility percentages", () => {
    expect(() =>
      calculateWorkloadCost(
        { ...testWorkload, batchEligiblePercent: Infinity },
        testPricing
      )
    ).toThrow("Invalid usage or pricing values.");
  });

  it("rejects percentages below zero", () => {
    expect(() =>
      calculateWorkloadCost(
        { ...testWorkload, repeatedPrefixPercent: -1 },
        testPricing
      )
    ).toThrow("Invalid usage or pricing values.");
  });

  it("rejects percentages above 100", () => {
    expect(() =>
      calculateWorkloadCost(
        { ...testWorkload, batchEligiblePercent: 101 },
        testPricing
      )
    ).toThrow("Invalid usage or pricing values.");
  });
});
