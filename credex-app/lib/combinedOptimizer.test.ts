
import { describe, it, expect } from "vitest";
import { calculateCombinedOptimization } from "./combinedOptimizer";
import type { ModelPricing, WorkloadLine } from "./types";

const testModel: ModelPricing = {
    id: "test-model",
    name: "Test Model",
    provider: "OpenAI",
    inputPrice: 2,
    outputPrice: 8,
    cacheReadPrice: 0.1,
    batchDiscount: 0.5,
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
    batchEligiblePercent: 50,
};

describe("Combined optimizer", () => {
    it("calculates the current monthly cost", () => {
        const result = calculateCombinedOptimization({
            workload: testWorkload,
            model: testModel,
            enableCaching: false,
            enableBatch: false,
            enableCommittedCapacity: false,
        });

        expect(result.currentMonthlyCost).toBe(6);
        expect(result.optimizedMonthlyCost).toBe(6);
    });

    it("calculates monthly and annual savings", () => {
        const result = calculateCombinedOptimization({
            workload: testWorkload,
            model: testModel,
        });

        expect(result.totalMonthlySavings).toBeGreaterThanOrEqual(0);
        expect(result.annualSavings).toBe(
            Number((result.totalMonthlySavings * 12).toFixed(2))
        );
    });

    it("does not produce negative optimized costs", () => {
        const result = calculateCombinedOptimization({
            workload: testWorkload,
            model: testModel,
        });

        expect(result.optimizedMonthlyCost).toBeGreaterThanOrEqual(0);
    });

    it("supports disabling all optimizations", () => {
        const result = calculateCombinedOptimization({
            workload: testWorkload,
            model: testModel,
            enableCaching: false,
            enableBatch: false,
            enableCommittedCapacity: false,
        });

        expect(result.breakdown).toHaveLength(0);
        expect(result.totalMonthlySavings).toBe(0);
    });

    it("includes annual savings in the result", () => {
        const result = calculateCombinedOptimization({
            workload: testWorkload,
            model: testModel,
        });

        expect(result.annualSavings).toBeGreaterThanOrEqual(0);
    });
});
