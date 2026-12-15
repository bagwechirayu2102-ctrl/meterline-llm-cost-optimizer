
import type { ModelPricing, WorkloadLine } from "./types";
import { calculateWorkloadCost } from "./calculator";

export interface ModelRecommendation {
  model: ModelPricing;
  monthlyCost: number;
  savings: number;
  savingsPercent: number;
  reason: string;
}

export function getEligibleModels(
  workload: WorkloadLine,
  pricing: ModelPricing[]
): ModelPricing[] {
  const allowedTiers: string[] =
    workload.qualityRequirement === "frontier"
      ? ["flagship"]
      : workload.qualityRequirement === "good-enough"
        ? ["flagship", "mid-tier"]
        : ["flagship", "mid-tier", "smallest"];

  return pricing
    .filter(
      (model) =>
        model.tier !== undefined &&
        allowedTiers.includes(model.tier)
    )
    .sort((a, b) => {
      const costA = calculateWorkloadCost(
        { ...workload, modelId: a.id },
        pricing
      ).monthlyCost;

      const costB = calculateWorkloadCost(
        { ...workload, modelId: b.id },
        pricing
      ).monthlyCost;

      return costA - costB;
    });
}

export function getModelRecommendations(
  workload: WorkloadLine,
  pricing: ModelPricing[]
): ModelRecommendation[] {
  const currentCost = calculateWorkloadCost(
    workload,
    pricing
  ).monthlyCost;

  return getEligibleModels(workload, pricing)
    .filter((model) => model.id !== workload.modelId)
    .map((model) => {
      const monthlyCost = calculateWorkloadCost(
        { ...workload, modelId: model.id },
        pricing
      ).monthlyCost;

      const savings = Math.max(0, currentCost - monthlyCost);

      const savingsPercent =
        currentCost > 0
          ? Number(((savings / currentCost) * 100).toFixed(2))
          : 0;

      return {
        model,
        monthlyCost,
        savings: Number(savings.toFixed(2)),
        savingsPercent,
        reason:
          savings > 0
            ? "Lower estimated monthly cost for this workload."
            : "Alternative model with no estimated cost savings at current prices.",
      };
    });
}
