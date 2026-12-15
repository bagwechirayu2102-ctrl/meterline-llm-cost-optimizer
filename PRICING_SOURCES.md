# Meterline – Model Pricing Sources

## 1. Purpose

This document records the official provider pricing references used by Meterline.

All token prices in the application are intended to be expressed in USD per one million tokens.

## 2. Official Provider Pricing References

| Provider | Official pricing reference |
|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing |
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://docs.mistral.ai/inference/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing |
| Groq | https://console.groq.com/docs/model/pricing |

These links are reference sources. Their inclusion does not mean every model or price in the current application has been independently verified.

## 3. Current Demonstration Catalogue

The current application catalogue contains the following provisional entries:

| Provider | Model displayed in application | Input price | Output price |
|---|---|---:|---:|
| OpenAI | GPT-6.2 Sol | $2.00 | $10.00 |
| Anthropic | Claude Sonnet 5.5 | $2.00 | $10.00 |
| Google | Gemini 3.8 Flash | $0.75 | $3.75 |
| Mistral | Mistral Small 4 | $0.15 | $0.60 |
| DeepSeek | DeepSeek V4 Flash | $0.14 | $0.28 |
| Groq | GPT OSS 120B | $0.33 | $0.71 |

**Important:** These are provisional demonstration values from the current project catalogue, not a claim that all six entries have been verified against current official list prices. The displayed model names and rates must be checked against the provider's actual model identifiers, API availability, pricing units, and pricing conditions before production use.

## 4. Pricing Methodology

Meterline estimates monthly token costs using:

`Monthly cost = (Input tokens × Input price + Output tokens × Output price) / 1,000,000`

The application distinguishes input and output token prices.

Where supported and verified, future catalogue entries should also record:

- Cached input-token pricing.
- Cache-write pricing and applicable cache duration.
- Batch API pricing.
- Context-window pricing differences.
- Model-specific availability and eligibility.
- Pricing effective date.

## 5. Verification Policy

Before a price is treated as production-ready:

1. Open the provider's official pricing page.
2. Confirm the exact model identifier.
3. Confirm standard input and output prices.
4. Check cached-input and cache-write rates.
5. Check batch-processing eligibility and discounts.
6. Confirm whether prices vary by context length, region, or service tier.
7. Record the verification date.
8. Update the catalogue and this document together.

Unknown or unverified prices must not be presented as confirmed values.

## 6. Important Assumptions

- Prices are represented in USD.
- Prices are assumed to be per one million tokens for the token-cost calculations.
- Taxes, currency conversion, provider credits, and negotiated enterprise rates are not included.
- Committed-capacity discounts must be treated as assumptions unless a specific provider offer and eligibility are verified.
- Optimization savings are estimates and depend on actual workload and provider conditions.

## 7. Future Improvements

- Verify all six catalogue entries against their official provider sources.
- Add exact model IDs and pricing effective dates.
- Add automated pricing review reminders.
- Track historical pricing changes.
- Add tests for provider-specific caching and batch rules.
- Avoid applying discounts to models or workloads that are not eligible.
