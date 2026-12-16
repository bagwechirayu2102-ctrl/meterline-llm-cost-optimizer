
import type {
  Provider,
  TaskType,
  QualityRequirement,
  WorkloadLine,
} from "./types";
import { modelPricing } from "./pricing";

export interface IntakeResult {
  success: boolean;
  workload?: WorkloadLine;
  errors: string[];
  message: string;
}

function findNumber(
  text: string,
  patterns: RegExp[]
): number | undefined {
  for (const pattern of patterns) {
    const match = text.match(pattern);

    if (match?.[1]) {
      const value = Number(match[1].replace(/,/g, ""));

      if (Number.isFinite(value)) {
        return value;
      }
    }
  }

  return undefined;
}

function detectProvider(text: string): Provider {
  const providers: Provider[] = [
    "OpenAI",
    "Anthropic",
    "Google",
    "Mistral",
    "DeepSeek",
    "Groq",
  ];

  return (
    providers.find((provider) =>
      text.includes(provider.toLowerCase())
    ) ?? "OpenAI"
  );
}

function detectTaskType(text: string): TaskType {
  if (text.includes("classif")) return "classification";
  if (text.includes("summar")) return "summarisation";
  if (text.includes("code")) return "code-generation";
  if (text.includes("rag") || text.includes("retrieval")) return "rag";
  if (text.includes("agent")) return "agentic";

  return "chat";
}

function detectQuality(text: string): QualityRequirement {
  if (
    text.includes("cheapest") ||
    text.includes("lowest cost")
  ) {
    return "cheapest";
  }

  if (
    text.includes("frontier") ||
    text.includes("highest quality")
  ) {
    return "frontier";
  }

  return "good-enough";
}

export function parseWorkloadDescription(
  description: string
): IntakeResult {
  const text = description.toLowerCase();

  if (!description.trim()) {
    return {
      success: false,
      errors: ["Please describe your AI workload."],
      message: "Description is required.",
    };
  }

  const requestsPerMonth = findNumber(text, [
    /([\d,]+)\s*(?:requests?|calls?|queries)\s*(?:per|a|\/)\s*month/,
    /([\d,]+)\s*(?:monthly\s+)?(?:requests?|calls?|queries)/,
  ]);

  const inputTokens = findNumber(text, [
    /([\d,]+)\s*(?:input\s+)?tokens?\s*(?:per\s+request|\/\s*request)/,
    /([\d,]+)\s*input\s+tokens?/,
  ]);

  const outputTokens = findNumber(text, [
    /([\d,]+)\s*(?:output\s+)?tokens?\s*(?:per\s+request|\/\s*request)/,
    /([\d,]+)\s*output\s+tokens?/,
  ]);

  const errors: string[] = [];

  if (requestsPerMonth === undefined) {
    errors.push("Specify requests per month.");
  }

  if (inputTokens === undefined) {
    errors.push("Specify input tokens per request.");
  }

  if (outputTokens === undefined) {
    errors.push("Specify output tokens per request.");
  }

  if (errors.length > 0) {
    return {
      success: false,
      errors,
      message: "Some workload details are missing.",
    };
  }

  const provider = detectProvider(text);

  const model = modelPricing.find(
    (item) => item.provider === provider
  );

  if (!model) {
    return {
      success: false,
      errors: [`No available model found for ${provider}.`],
      message: "Unable to select a model.",
    };
  }

  const workload: WorkloadLine = {
    id: crypto.randomUUID(),
    modelId: model.id,
    requestsPerMonth: requestsPerMonth!,
    inputTokens: inputTokens!,
    outputTokens: outputTokens!,
    taskType: detectTaskType(text),
    qualityRequirement: detectQuality(text),
    repeatedPrefixPercent: 0,
    batchEligiblePercent: 0,
  };

  return {
    success: true,
    workload,
    errors: [],
    message: "Workload details extracted. Please review them.",
  };
}
