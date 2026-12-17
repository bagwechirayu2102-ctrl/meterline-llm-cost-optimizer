# Meterline – LLM Cost Optimizer

Meterline is a web application prototype that helps engineers and founders estimate monthly Large Language Model (LLM) API costs and explore potential cost-saving opportunities.

## Live Demo

**Production URL:** https://meterline-llm-cost-optimizer-eta.vercel.app/

**GitHub Repository:** https://github.com/bagwechirayu2102-ctrl/meterline-llm-cost-optimizer

## Project Overview

LLM API costs can become difficult to manage as application usage grows. Meterline provides a workload-based cost calculator and optimization recommendations to help users understand their estimated spending.

Users can enter workload details manually or describe their usage in plain English using the workload intake prototype. Extracted values can be reviewed and edited before being added to the calculator.

## Features

- Add and manage multiple LLM workloads.
- Select from six providers: OpenAI, Anthropic, Google, Mistral, DeepSeek and Groq.
- Enter monthly requests and average input/output tokens.
- Select task types and quality requirements.
- Estimate monthly API costs.
- Explore potential savings through model selection, caching, batching, routing and committed-capacity assumptions.
- View estimated monthly and annual savings.
- Automatically save workload inputs in browser local storage.
- Describe workloads in plain English using a rule-based intake prototype.
- Review and edit extracted workload details before adding them to the calculator.

## Technology Stack

- **Frontend:** Next.js, React, TypeScript
- **Styling:** Tailwind CSS
- **Testing:** Vitest
- **Code Quality:** ESLint
- **Version Control:** Git and GitHub
- **Deployment:** Vercel
- **Development Environment:** Visual Studio Code

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/bagwechirayu2102-ctrl/meterline-llm-cost-optimizer.git
```

Navigate to the application folder:

```bash
cd meterline-llm-cost-optimizer/credex-app
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Environment Variables

The current prototype does not require external API keys or environment variables to run locally.

Do not add secret keys to the repository.

## Running Tests

Run the automated test suite:

```bash
npm test
```

Run ESLint:

```bash
npm run lint
```

Run TypeScript type checking:

```bash
npx tsc --noEmit
```

Create a production build:

```bash
npm run build
```

**Latest verification:** 41 automated tests passed across 5 test files. Type checking, linting and the production build completed successfully on December 16, 2026.

## Deployment

The application is deployed using Vercel.

Production URL: https://meterline-llm-cost-optimizer-eta.vercel.app/

To deploy your own copy:
1. Push the project repository to GitHub.
2. Import the repository into Vercel.
3. Set the root directory to `credex-app`.
4. Use the standard Next.js build settings.
5. Deploy the application.

## Engineering Decisions

1. **Next.js and TypeScript:** Chosen to provide a structured React application with type safety and a clear development workflow.
2. **Deterministic cost calculations:** Cost calculations are handled through application logic rather than an LLM, making the estimates easier to test and understand.
3. **Modular optimization logic:** Calculation and optimization responsibilities are separated into reusable modules to improve maintainability.
4. **Browser local storage:** Used to preserve workload inputs between page reloads without requiring a backend database for this prototype.
5. **Rule-based plain-English intake:** Implemented a lightweight parser with an editable preview instead of connecting an external LLM API. This avoids API costs and allows users to review extracted values before using them.

## Pricing and Estimates

The current model catalogue contains provisional demonstration pricing. These values must be verified against official provider pricing pages before being treated as current production prices.

Optimization results are estimates, not guaranteed savings. Actual costs depend on provider pricing, model availability, caching eligibility, workload characteristics and contractual terms.

## Current Limitations

- Plain-English intake currently uses a rule-based parser, not an external AI model.
- Backend lead capture and transactional email are not implemented.
- Public shareable reports are not implemented.
- Pricing values are provisional and require further verification.
- The current prototype stores workload data in browser local storage.

## Screenshots

Add at least three genuine screenshots of the working application in the `docs/screenshots/` folder.

Suggested screenshots:

1. Main calculator and workload input.
2. Plain-English intake with its editable preview.
3. Optimization results and estimated savings.

Once added, embed them here:

![Meterline main calculator](docs/screenshots/main-calculator.png)

![Plain-English workload intake](docs/screenshots/plain-english-intake.png)

![Optimization results](docs/screenshots/optimization-results.png)

## Demo Video

Add a link to a short recording demonstrating the application.

**Demo video:** [Add your recorded demo video link here]

## Author

Developed as part of the Credex Web Development Internship assignment.