
import type { ModelPricing, WorkloadLine } from "./types";
import { calculateWorkloadCost } from "./calculator";
const TOKENS_PER_MILLION = 1_000_000;

export interface CachingResult {
  eligible: boolean;
  normalInputCost: number;
  cachedInputCost: number;
  monthlySavings: number;
  reason: string;
}

export function calculateCachingSavings(
  workload: WorkloadLine,
  model: ModelPricing
): CachingResult {
  if (
    !Number.isFinite(workload.repeatedPrefixPercent) ||
    workload.repeatedPrefixPercent < 0 ||
    workload.repeatedPrefixPercent > 100
  ) {
    throw new Error(
      "Repeated prefix percentage must be between 0 and 100."
    );
  }

  if (model.cacheReadPrice === undefined) {
    return {
      eligible: false,
      normalInputCost: 0,
      cachedInputCost: 0,
      monthlySavings: 0,
      reason: "Cached input pricing is unavailable for this model.",
    };
  }

  const repeatedTokens =
    workload.requestsPerMonth *
    workload.inputTokens *
    (workload.repeatedPrefixPercent / 100);

  const normalInputCost =
    (repeatedTokens * model.inputPrice) /
    TOKENS_PER_MILLION;

  const cachedInputCost =
    (repeatedTokens * model.cacheReadPrice) /
    TOKENS_PER_MILLION;

  const monthlySavings = Math.max(
    0,
    normalInputCost - cachedInputCost
  );

  return {
    eligible: true,
    normalInputCost: Number(normalInputCost.toFixed(6)),
    cachedInputCost: Number(cachedInputCost.toFixed(6)),
    monthlySavings: Number(monthlySavings.toFixed(6)),
    reason:
      "Savings estimated from repeated input tokens using the model's cached-read price.",
  };
}

export interface BatchResult {
  eligible: boolean;
  normalCost: number;
  batchCost: number;
  monthlySavings: number;
  reason: string;
}

export function calculateBatchSavings(
  workload: WorkloadLine,
  model: ModelPricing
): BatchResult {
  if (
    !Number.isFinite(workload.batchEligiblePercent) ||
    workload.batchEligiblePercent < 0 ||
    workload.batchEligiblePercent > 100
  ) {
    throw new Error(
      "Batch eligibility percentage must be between 0 and 100."
    );
  }

  if (model.batchDiscount === undefined) {
    return {
      eligible: false,
      normalCost: 0,
      batchCost: 0,
      monthlySavings: 0,
      reason: "Batch pricing is unavailable for this model.",
    };
  }

  if (
    !Number.isFinite(model.batchDiscount) ||
    model.batchDiscount < 0 ||
    model.batchDiscount > 1
  ) {
    throw new Error("Batch discount must be between 0 and 1.");
  }

  const eligibleRequests =
    workload.requestsPerMonth *
    (workload.batchEligiblePercent / 100);

  const normalCost =
    (
      eligibleRequests *
      workload.inputTokens *
      model.inputPrice +
      eligibleRequests *
      workload.outputTokens *
      model.outputPrice
    ) / TOKENS_PER_MILLION;

  const batchCost = normalCost * (1 - model.batchDiscount);

  return {
    eligible: true,
    normalCost: Number(normalCost.toFixed(6)),
    batchCost: Number(batchCost.toFixed(6)),
    monthlySavings: Number(
      (normalCost - batchCost).toFixed(6)
    ),
    reason:
      "Savings estimated from eligible requests using the model's batch discount.",
  };
}

export interface RoutingOption {
  model: ModelPricing;
  trafficPercent: number;
}

export interface RoutingResult {
  monthlyCost: number;
  routingBreakdown: {
    modelName: string;
    trafficPercent: number;
    monthlyCost: number;
  }[];
}

export function calculateRoutingCost(
  workload: WorkloadLine,
  options: RoutingOption[]
): RoutingResult {
  if (options.length === 0) {
    throw new Error("At least one routing option is required.");
  }

  const totalPercentage = options.reduce(
    (total, option) => total + option.trafficPercent,
    0
  );

  if (
    options.some(
      (option) =>
        !Number.isFinite(option.trafficPercent) ||
        option.trafficPercent < 0 ||
        option.trafficPercent > 100
    ) ||
    Math.abs(totalPercentage - 100) > 0.000001
  ) {
    throw new Error(
      "Routing percentages must be between 0 and 100 and total 100."
    );
  }

  const routingBreakdown = options.map((option) => {
    const result = calculateWorkloadCost(
      {
        ...workload,
        modelId: option.model.id,
        requestsPerMonth:
          workload.requestsPerMonth *
          (option.trafficPercent / 100),
      },
      [option.model]
    );

    return {
      modelName: option.model.name,
      trafficPercent: option.trafficPercent,
      monthlyCost: result.monthlyCost,
    };
  });

  const monthlyCost = routingBreakdown.reduce(
    (total, item) => total + item.monthlyCost,
    0
  );

  return {
    monthlyCost: Number(monthlyCost.toFixed(2)),
    routingBreakdown,
  };
}
export interface CommittedCapacityResult {
  eligible: boolean;
  normalCost: number;
  committedCost: number;
  monthlySavings: number;
  reason: string;
}

export function calculateCommittedCapacitySavings(
  workload: WorkloadLine,
  model: ModelPricing
): CommittedCapacityResult {
  const normalCost =
    (
      workload.requestsPerMonth *
      workload.inputTokens *
      model.inputPrice +
      workload.requestsPerMonth *
      workload.outputTokens *
      model.outputPrice
    ) / TOKENS_PER_MILLION;

  const committedCost = normalCost * 0.8;

  return {
    eligible: true,
    normalCost: Number(normalCost.toFixed(6)),
    committedCost: Number(committedCost.toFixed(6)),
    monthlySavings: Number(
      (normalCost - committedCost).toFixed(6)
    ),
    reason:
      "Estimated 20% savings from committed capacity pricing.",
  };
}

