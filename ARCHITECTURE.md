# Meterline – System Architecture

## 1. Overview

Meterline is a web-based LLM cost estimation and optimization application. It accepts workload information, estimates API spending, and evaluates potential cost-saving strategies.

The current implementation is a Next.js application with a client-side workload interface and TypeScript-based cost calculation modules.

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16 |
| UI Library | React 19 |
| Programming Language | TypeScript |
| Styling | Tailwind CSS |
| Automated Testing | Vitest |
| Code Quality | ESLint |
| Version Control | Git and GitHub |

## 3. High-Level Architecture

```mermaid
flowchart TD
    A[User] --> B[Next.js Web Interface]
    B --> C[Workload Input]
    C --> D[Local Storage]
    C --> E[Cost Calculation Engine]
    E --> F[Model Optimizer]
    E --> G[Optimization Modules]
    F --> H[Results and Recommendations]
    G --> H
    H --> I[User Reviews Estimated Savings]
```

## 4. Application Structure

The application is organized into the following main areas:

- `app/`: Next.js pages and application interface.
- `lib/types.ts`: Shared TypeScript types and interfaces.
- `lib/pricing.ts`: Model catalogue and pricing information.
- `lib/calculator.ts`: Monthly workload cost calculations.
- `lib/optimizer.ts`: Model selection and recommendations.
- `lib/optimizations.ts`: Individual optimization strategies.
- `lib/combinedOptimizer.ts`: Combined optimization calculations.
- `lib/*.test.ts`: Automated tests for application logic.

## 5. Data Flow

1. The user enters workload information.
2. The application validates and stores workload data.
3. Workload details are passed to the calculation engine.
4. The engine estimates input-token and output-token costs.
5. The optimizer evaluates available model alternatives.
6. Optimization modules estimate possible savings.
7. The application displays estimated costs and recommendations.

## 6. Cost Calculation

Monthly token usage is calculated using:

**Monthly input tokens**

`Monthly requests × Average input tokens per request`

**Monthly output tokens**

`Monthly requests × Average output tokens per request`

**Monthly cost**

`(Input tokens × Input price + Output tokens × Output price) / 1,000,000`

Prices are represented in USD per million tokens.

## 7. Optimization Strategies

Meterline explores the following strategies:

- Model selection: Compare available model costs based on the selected quality requirement.
- Prompt caching: Estimate potential savings on repeated input tokens.
- Batch processing: Estimate savings for workloads that can tolerate delayed processing.
- Intelligent routing: Distribute workload traffic across selected models.
- Committed capacity: Demonstrate the effect of an assumed discount.

These calculations are estimates. Provider eligibility, pricing conditions, and interactions between optimization strategies require further verification.

## 8. Pricing and Data Reliability

The model catalogue currently uses provisional demonstration prices. Official provider pricing URLs are recorded in the pricing catalogue.

Before production use, each model's availability, pricing, caching rules, batch discounts, and eligibility conditions must be independently verified.

## 9. Security and Privacy

The current prototype stores workload information in browser local storage.

A production implementation should introduce:

- Server-side validation.
- Secure environment-variable management.
- API rate limiting.
- Input-size restrictions.
- Protection against exposing private user information.
- Secure database access and appropriate authentication where required.

No secret API keys should be included in frontend code or committed to the repository.

## 10. LLM Integration Boundaries

The planned plain-English workload intake feature will use an LLM to convert user descriptions into structured workload data.

The intended flow is:

1. Receive a limited-length description.
2. Send it to a server-side LLM integration.
3. Validate the returned JSON against a defined schema.
4. Display inferred values for user review.
5. Allow users to edit the values before calculations.

The LLM will not perform cost calculations. All numerical cost calculations will remain deterministic TypeScript logic.

This integration is planned and is not yet part of the current prototype.

## 11. Scalability: 10,000 Reports per Day

A production architecture designed for approximately 10,000 reports per day could use:

- Next.js deployed on a scalable hosting platform.
- Serverless API routes for report generation.
- PostgreSQL for persistent report and lead data.
- Indexed database queries for report retrieval.
- Background jobs for email delivery.
- Rate limits and request validation.
- Caching for frequently accessed model pricing data.
- Monitoring for API errors, latency, and service usage.

The current prototype has not been load-tested at this scale. These are proposed production improvements, not measured capabilities.

## 12. Current Limitations

- Model pricing is provisional.
- The workload intake LLM integration is pending.
- Persistent backend storage is pending.
- Lead capture and transactional email are pending.
- Public shareable reports are pending.
- Production deployment and performance testing are pending.

## 13. Future Improvements

The next development stages will focus on verified pricing, more accurate optimization calculations, backend integration, shareable reports, automated CI checks, and production deployment.
