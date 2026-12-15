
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

 
if (
  values.some(
    (value) => !Number.isFinite(value) || value < 0
  ) ||
  workload.repeatedPrefixPercent < 0 ||
  workload.repeatedPrefixPercent > 100 ||
  workload.batchEligiblePercent < 0 ||
  workload.batchEligiblePercent > 100
) {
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
