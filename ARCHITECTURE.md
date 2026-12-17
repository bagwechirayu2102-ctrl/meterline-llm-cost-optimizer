# Meterline – System Architecture

## 1. Overview

Meterline is a web-based LLM cost estimation and optimization application. It helps developers and engineering teams understand their estimated monthly LLM API spending and explore potential cost-saving strategies.

The current implementation is a Next.js application using React and TypeScript. It provides manual workload entry, a rule-based plain-English intake prototype, deterministic cost calculations, model recommendations, and optimization estimates.

The application is deployed on Vercel and its source code is maintained in GitHub.

## 2. Technology Stack

| Layer | Technology | Reason for Selection |
|---|---|---|
| Frontend framework | Next.js 16 | React-based application structure and production deployment support |
| UI library | React 19 | Reusable and interactive user interface components |
| Programming language | TypeScript | Type safety and maintainable application logic |
| Styling | Tailwind CSS | Responsive interface development |
| Automated testing | Vitest | Testing calculation and optimization logic |
| Code quality | ESLint | Identifying code quality issues |
| Version control | Git and GitHub | Source control and project collaboration |
| Deployment | Vercel | Hosting and production deployment |

TypeScript was selected to improve reliability when handling workload data, pricing calculations, and optimization results.

## 3. High-Level Architecture

The current application uses a client-side architecture. Workload information is processed by TypeScript modules, and the resulting estimates are displayed in the user interface.

```mermaid
flowchart TD
    A[User] --> B[Next.js Web Interface]

    B --> C[Manual Workload Input]
    B --> D[Plain-English Intake]

    D --> E[Rule-Based Parser]
    E --> F[Editable Workload Preview]

    C --> G[Workload Data]
    F --> G

    G --> H[Browser Local Storage]
    G --> I[Cost Calculation Engine]

    I --> J[Model Optimizer]
    I --> K[Optimization Modules]

    J --> L[Combined Optimization Engine]
    K --> L

    L --> M[Cost and Savings Results]
    M --> B
```

This diagram represents the current implementation. It does not include a backend database, external LLM service, or email service because these have not been implemented.

## 4. Application Structure

The application is organized into the following main areas:

- `app/`: Next.js pages and application interface.
- `app/IntakePanel.tsx`: Plain-English workload intake interface.
- `lib/types.ts`: Shared TypeScript types and interfaces.
- `lib/pricing.ts`: Model catalogue and pricing information.
- `lib/calculator.ts`: Monthly workload cost calculations.
- `lib/optimizer.ts`: Model selection and recommendations.
- `lib/optimizations.ts`: Individual optimization strategies.
- `lib/combinedOptimizer.ts`: Combined optimization calculations.
- `lib/intake.ts`: Rule-based workload description parser.
- `lib/*.test.ts`: Automated tests for application logic.

## 5. Data Flow: Plain-English Input to Results

The application supports two workload input methods.

### Manual workload input

1. The user enters provider, model, monthly requests, input tokens, output tokens, task type, and quality requirement.
2. The application creates structured workload data.
3. Workload information is saved in browser local storage.
4. The calculation engine estimates monthly costs.
5. The optimizer evaluates available model alternatives.
6. Optimization modules estimate potential savings.
7. The results are displayed in the application.

### Plain-English workload intake

1. The user describes their workload in ordinary language.
2. The description is processed by the rule-based parser in `lib/intake.ts`.
3. The parser extracts supported information, such as request volume, input tokens, output tokens, provider, task type, and quality requirement.
4. The extracted values are displayed in an editable preview.
5. The user reviews and adjusts the values.
6. The user adds the workload to the calculator.
7. The workload follows the same cost calculation and optimization process as manually entered workloads.

The current intake prototype does not use an external LLM. Its extracted values may be incomplete or incorrect, so user review is important before calculating costs.

## 6. Cost Calculation

Monthly token usage is calculated using:

**Monthly input tokens**

`Monthly requests × Average input tokens per request`

**Monthly output tokens**

`Monthly requests × Average output tokens per request`

**Monthly cost**

`(Input tokens × Input price + Output tokens × Output price) / 1,000,000`

Prices are represented in USD per million tokens.

The calculation engine uses deterministic TypeScript logic rather than AI-generated cost calculations. This makes the numerical calculations predictable and testable.

## 7. Optimization Strategies

Meterline explores the following strategies:

- **Model selection:** Compare available model costs based on the selected quality requirement.
- **Prompt caching:** Estimate potential savings on repeated input tokens.
- **Batch processing:** Estimate savings for workloads that can tolerate delayed processing.
- **Intelligent routing:** Estimate savings by distributing suitable workload traffic across different model sizes.
- **Committed capacity:** Demonstrate the effect of an assumed 20% discount on eligible usage.

Optimization outputs are estimates, not guaranteed savings. Provider-specific pricing, eligibility, and interaction between optimization strategies require verification.

The combined optimization engine is designed to avoid simply adding every individual saving together, which could overstate the potential savings.

## 8. Pricing and Data Reliability

The model catalogue currently uses provisional demonstration prices.

Official provider pricing references are maintained in `PRICING_SOURCES.md`. Before production use, each model's availability, pricing, caching rules, batch discounts, and eligibility conditions must be independently verified.

The application should communicate its assumptions clearly so users do not mistake estimated savings for guaranteed reductions in their actual API bills.

## 9. Security and Privacy

The current prototype stores workload information in browser local storage. It does not currently provide backend lead storage or user account management.

The application does not require an external LLM API key for its current rule-based intake prototype.

A production implementation should introduce:

- Server-side input validation.
- Secure environment-variable management.
- API rate limiting.
- Input-size restrictions.
- Database access controls.
- Protection against exposing private user information.
- Appropriate retention and deletion policies.

No secret API keys should be included in frontend code or committed to the repository.

## 10. LLM Integration Boundaries and Cost Safety

The assignment identifies plain-English workload intake as the area where an LLM could be useful.

The current implementation deliberately uses deterministic rule-based parsing instead of an external LLM API. This avoids external inference costs and API latency in the current prototype.

The intended future LLM integration would:

1. Receive a limited-length workload description.
2. Send the request through a server-side integration.
3. Request structured JSON output.
4. Validate the response against a defined schema.
5. Display extracted and inferred values for user review.
6. Fall back to manual workload entry if the request fails or returns invalid data.

The LLM would only assist with extracting structured workload information. Cost calculations and optimization recommendations would remain deterministic TypeScript logic.

If an LLM integration is introduced, cost and latency should be controlled through:

- Maximum input length.
- Rate limiting per IP.
- A hard daily API spending limit.
- Request timeouts.
- Schema validation.
- Manual fallback when the service is unavailable.

These controls are proposed for a future LLM integration and are not currently implemented as LLM endpoint protections.

## 11. Scalability: Handling 10,000 Reports per Day

The current prototype is a client-side application and has not been load-tested for 10,000 reports per day.

A production architecture designed for this volume could introduce:

- Next.js deployed on scalable hosting infrastructure.
- Server-side API routes for report generation.
- PostgreSQL for persistent report and lead data.
- Indexed database queries for report retrieval.
- Background jobs for transactional email delivery.
- Rate limits and request validation.
- Caching for frequently accessed model pricing data.
- Monitoring for API errors, latency, and service usage.
- Horizontal scaling for increased traffic.

Report generation and email delivery could be separated into independent services to prevent slower background operations from delaying the user experience.

Database indexing, caching, load testing, and monitoring would be necessary to validate the system at this scale.

These are proposed production improvements, not measured capabilities of the current prototype.

## 12. Current Limitations

The current implementation has the following limitations:

- Model pricing is provisional and requires further verification.
- Plain-English intake uses rule-based parsing rather than an external LLM.
- Workload persistence uses browser local storage.
- Backend lead capture and transactional email are not implemented.
- Public shareable reports and dynamic Open Graph images are not implemented.
- Production-scale performance and load testing have not been completed.
- The full model quality-tier catalogue and benchmark evidence require further work.

## 13. Future Improvements

The next development stages could focus on:

1. Adding a server-side LLM integration with structured output validation and manual fallback.
2. Expanding and verifying the model catalogue and pricing sources.
3. Improving optimization accuracy and documenting assumptions.
4. Adding backend lead storage and transactional email.
5. Implementing unique public report URLs and dynamic social previews.
6. Introducing production monitoring, security controls, and performance testing.