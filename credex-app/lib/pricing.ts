
import type { ModelPricing } from "./types";

// API prices in USD per 1 million tokens.
// Starter pricing snapshot: December 13, 2026.

export const modelPricing: ModelPricing[] = [
  {
    id: "gpt-6.2-sol",
    name: "GPT-6.2 Sol",
    provider: "OpenAI",
  tier: "mid-tier",
    inputPrice: 2.00,
    outputPrice: 10.00,
    sourceUrl: "https://developers.openai.com/api/docs/pricing",
    lastVerified: "2026-12-13",
  },
  {
    id: "claude-sonnet-5-5",
    name: "Claude Sonnet 5.5",
    provider: "Anthropic",
    tier: "mid-tier",
    inputPrice: 2.00,
    outputPrice: 10.00,
    cacheReadPrice: 0.10,
    sourceUrl: "https://claude.com/pricing",
    lastVerified: "2026-12-13",
  },
  {
    id: "gemini-3.8-flash",
    name: "Gemini 3.8 Flash",
    provider: "Google",
    inputPrice: 0.75,
    outputPrice: 3.75,
    sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    lastVerified: "2026-12-13",
  },
  {
    id: "mistral-small-4",
    name: "Mistral Small 4",
    provider: "Mistral",
    inputPrice: 0.15,
    outputPrice: 0.60,
    cacheReadPrice: 0.015,
    sourceUrl: "https://docs.mistral.ai/inference/pricing",
    lastVerified: "2026-12-13",
  },
  {
    id: "deepseek-v4-flash",
    name: "DeepSeek V4 Flash",
    provider: "DeepSeek",
    inputPrice: 0.14,
    outputPrice: 0.28,
    cacheReadPrice: 0.0028,
    sourceUrl: "https://www.deepseek.com/en/platform/",
    lastVerified: "2026-12-13",
  },
  {
    id: "gpt-oss-120b",
    name: "GPT OSS 120B",
    provider: "Groq",
    inputPrice: 0.33,
    outputPrice: 0.71,
    cacheReadPrice: 0.17,
    sourceUrl: "https://console.groq.com/docs/model/openai/gpt-oss-120b",
    lastVerified: "2026-12-13",
  },
];
