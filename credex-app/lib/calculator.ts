
import type { ModelPricing, WorkloadLine } from "./types";
import { modelPricing } from "./pricing";

const TOKENS_PER_MILLION = 1_000_000;

export interface CostResult {
  modelName: string;
  provider: string;
  inputCost: number;
  outputCost: number;
  monthlyCost: number;
}

function isValidPercentage(value: number): boolean {
  return (
    Number.isFinite(value) &&
    value >= 0 &&
    value <= 100
  );
}

export function calculateWorkloadCost(
  workload: WorkloadLine,
  pricing: ModelPricing[] = modelPricing
): CostResult {
  const model = pricing.find(
    (item) => item.id === workload.modelId
  );

  if (!model) {
    throw new Error(`Model not found: ${workload.modelId}`);
  }

  const values = [
    workload.requestsPerMonth,
    workload.inputTokens,
    workload.outputTokens,
    model.inputPrice,
    model.outputPrice,
  ];

  const hasInvalidValues = values.some(
    (value) => !Number.isFinite(value) || value < 0
  );

  const hasInvalidPercentages =
    !isValidPercentage(workload.repeatedPrefixPercent) ||
    !isValidPercentage(workload.batchEligiblePercent);

  if (hasInvalidValues || hasInvalidPercentages) {
    throw new Error(
      "Invalid usage or pricing values. Percentages must be between 0 and 100."
    );
  }

  const totalInputTokens =
    workload.requestsPerMonth * workload.inputTokens;

  const totalOutputTokens =
    workload.requestsPerMonth * workload.outputTokens;

  const inputCost =
    (totalInputTokens * model.inputPrice) /
    TOKENS_PER_MILLION;

  const outputCost =
    (totalOutputTokens * model.outputPrice) /
    TOKENS_PER_MILLION;

  const monthlyCost = inputCost + outputCost;

  if (
    !Number.isFinite(inputCost) ||
    !Number.isFinite(outputCost) ||
    !Number.isFinite(monthlyCost)
  ) {
    throw new Error("Calculated cost exceeds supported numeric limits.");
  }

  return {
    modelName: model.name,
    provider: model.provider,
    inputCost: Number(inputCost.toFixed(6)),
    outputCost: Number(outputCost.toFixed(6)),
    monthlyCost: Number(monthlyCost.toFixed(6)),
  };
}

export function calculateTotalCost(
  workloads: WorkloadLine[],
  pricing: ModelPricing[] = modelPricing
): number {
  return Number(
    workloads
      .reduce(
        (total, workload) =>
          total + calculateWorkloadCost(workload, pricing).monthlyCost,
        0
      )
      .toFixed(2)
  );
}
