
import type { ModelPricing, WorkloadLine } from "./types";
import {
  calculateCachingSavings,
  calculateBatchSavings,
  calculateRoutingCost,
  calculateCommittedCapacitySavings,
  type RoutingOption,
} from "./optimizations";

export interface OptimizationBreakdown {
  name: string;
  monthlySavings: number;
  reason: string;
}

export interface CombinedOptimizationResult {
  currentMonthlyCost: number;
  optimizedMonthlyCost: number;
  totalMonthlySavings: number;
  annualSavings: number;
  breakdown: OptimizationBreakdown[];
}

interface CombinedOptimizationOptions {
  workload: WorkloadLine;
  model: ModelPricing;
  routingOptions?: RoutingOption[];
  enableCaching?: boolean;
  enableBatch?: boolean;
  enableCommittedCapacity?: boolean;
}

export function calculateCombinedOptimization({
  workload,
  model,
  routingOptions,
  enableCaching = true,
  enableBatch = true,
  enableCommittedCapacity = true,
}: CombinedOptimizationOptions): CombinedOptimizationResult {
  const routes =
    routingOptions && routingOptions.length > 0
      ? routingOptions
      : [{ model, trafficPercent: 100 }];

  const routing = calculateRoutingCost(workload, routes);
  const currentMonthlyCost = routing.monthlyCost;

  const routeWorkloads = routes.map((option) => ({
    model: option.model,
    workload: {
      ...workload,
      modelId: option.model.id,
      requestsPerMonth:
        workload.requestsPerMonth *
        (option.trafficPercent / 100),
    },
  }));

  let remainingCost = currentMonthlyCost;
  const breakdown: OptimizationBreakdown[] = [];

  function applySavings(
    name: string,
    estimatedSavings: number,
    reason: string
  ) {
    const safeSavings = Math.min(
      remainingCost,
      Math.max(0, estimatedSavings)
    );

    remainingCost -= safeSavings;

    if (safeSavings > 0) {
      breakdown.push({
        name,
        monthlySavings: Number(safeSavings.toFixed(6)),
        reason,
      });
    }
  }

  if (enableCaching && remainingCost > 0) {
    const savings = routeWorkloads.reduce(
      (total, item) =>
        total +
        calculateCachingSavings(
          item.workload,
          item.model
        ).monthlySavings,
      0
    );

    applySavings(
      "Prompt caching",
      savings,
      "Estimated reduction from eligible repeated input tokens."
    );
  }

  if (enableBatch && remainingCost > 0) {
    const savings = routeWorkloads.reduce(
      (total, item) =>
        total +
        calculateBatchSavings(
          item.workload,
          item.model
        ).monthlySavings,
      0
    );

    applySavings(
      "Batch processing",
      savings,
      "Estimated reduction from eligible batch requests."
    );
  }

  if (enableCommittedCapacity && remainingCost > 0) {
    const savings = routeWorkloads.reduce(
      (total, item) =>
        total +
        calculateCommittedCapacitySavings(
          item.workload,
          item.model
        ).monthlySavings,
      0
    );

    applySavings(
      "Committed capacity",
      savings,
      "Estimated discount on remaining eligible spend."
    );
  }

  const optimizedMonthlyCost = Number(
    Math.max(0, remainingCost).toFixed(2)
  );

  const totalMonthlySavings = Number(
    Math.max(
      0,
      currentMonthlyCost - optimizedMonthlyCost
    ).toFixed(2)
  );

  return {
    currentMonthlyCost,
    optimizedMonthlyCost,
    totalMonthlySavings,
    annualSavings: Number(
      (totalMonthlySavings * 12).toFixed(2)
    ),
    breakdown,
  };
}
