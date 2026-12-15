# Meterline – Model Tiers and Selection Strategy

## 1. Overview

Meterline organizes LLM models into three conceptual tiers to help users explore different cost and capability trade-offs.

The tiers are:

- **Flagship:** Higher-capability models intended for demanding workloads.
- **Mid-tier:** Models intended to balance cost and capability.
- **Smallest:** Lower-cost models intended for simpler workloads.

These are selection categories, not verified benchmark rankings.

## 2. Supported Providers

The current model catalogue is designed around six providers:

1. OpenAI
2. Anthropic
3. Google Gemini
4. Mistral
5. DeepSeek
6. Groq

## 3. Current Catalogue

The current prototype includes these provisional demonstration entries:

| Provider | Displayed model | Current tier |
|---|---|---|
| OpenAI | GPT-6.2 Sol | Mid-tier |
| Anthropic | Claude Sonnet 5.5 | Mid-tier |
| Google | Gemini 3.8 Flash | Mid-tier |
| Mistral | Mistral Small 4 | Mid-tier |
| DeepSeek | DeepSeek V4 Flash | Mid-tier |
| Groq | GPT OSS 120B | Mid-tier |

**Catalogue limitation:** These names and tier assignments are provisional. They must be checked against actual provider model identifiers, availability, and capability information. The current catalogue does not yet contain a verified flagship, mid-tier, and smallest model for every provider.

## 4. Quality Requirements

Meterline uses three quality requirements:

### Frontier

The user indicates that the workload requires high capability.

The optimizer should avoid recommending lower-capability alternatives unless their suitability has been established.

### Good Enough

The user is willing to consider lower-cost alternatives if they are appropriate for the task.

### Cheapest That Works

The user prioritizes lower estimated cost, provided the alternative meets the workload's minimum requirements.

## 5. Workload Categories

The application supports the following task categories:

| Task | Description |
|---|---|
| Chat | Conversational interactions |
| Classification / Extraction | Categorizing or extracting structured information |
| Summarisation | Producing shorter versions of longer content |
| Code Generation | Generating or explaining code |
| RAG / Q&A | Answering questions using retrieved information |
| Agentic / Multi-step | Workflows involving multiple reasoning or tool-use steps |

Different workloads can require different levels of model capability.

## 6. Selection Methodology

The current optimizer filters available catalogue entries according to the selected quality requirement and compares estimated token costs.

The lowest-cost eligible catalogue entry can be recommended.

However, cost alone does not establish that a model can meet a workload's quality requirements.

## 7. Benchmarking Policy

No independent benchmark results are currently claimed by Meterline.

Before production recommendations are made, models should be evaluated using:

- Task-specific accuracy.
- Response quality.
- Latency.
- Reliability.
- Context-window requirements.
- Structured-output performance.
- Tool-calling performance where relevant.
- Cost per successfully completed task.

Benchmark comparisons should use consistent prompts, datasets, and evaluation conditions.

## 8. Future Improvements

- Add verified model identifiers for all six providers.
- Include flagship, mid-tier, and smallest models for every provider.
- Add official documentation links for each model.
- Record context-window limits and capabilities.
- Introduce benchmark-backed task compatibility.
- Include latency and reliability comparisons.
- Revalidate model availability and pricing regularly.

## 9. Disclaimer

Model tiers are organizational labels used by the prototype. They should not be interpreted as independent benchmark rankings or guarantees of model quality.
