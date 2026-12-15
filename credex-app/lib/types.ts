
export type Provider =
    | "OpenAI"
    | "Anthropic"
    | "Google"
    | "Mistral"
    | "DeepSeek"
    | "Groq";

export type TaskType =
    | "chat"
    | "classification"
    | "summarisation"
    | "code-generation"
    | "rag"
    | "agentic";

export type QualityRequirement =
    | "frontier"
    | "good-enough"
    | "cheapest";
export type ModelTier =
    | "flagship"
    | "mid-tier"
    | "smallest";
export interface ModelPricing {
    id: string;
    tier?: ModelTier;
    name: string;
    provider: Provider;
    inputPrice: number;
    outputPrice: number;
    cacheReadPrice?: number;
    cacheWritePrice?: number;
    batchDiscount?: number;
    sourceUrl: string;
    lastVerified: string;
}

export interface WorkloadLine {
    id: string;
    modelId: string;
    requestsPerMonth: number;
    inputTokens: number;
    outputTokens: number;
    taskType: TaskType;
    qualityRequirement: QualityRequirement;
    repeatedPrefixPercent: number;
    batchEligiblePercent: number;
}
