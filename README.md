# Meterline – LLM Cost Optimizer

Meterline is a web application prototype that helps engineers and founders estimate their monthly Large Language Model (LLM) API costs and explore potential cost-saving opportunities.

## Project Overview

LLM API costs can become difficult to manage as application usage grows. Meterline provides a workload-based cost calculator and optimization recommendations to help users understand their estimated spending.

## Features

- Add and manage multiple LLM workloads.
- Select from six providers: OpenAI, Anthropic, Google, Mistral, DeepSeek, and Groq.
- Enter monthly requests and average input/output tokens.
- Select task types and quality requirements.
- Estimate monthly API costs.
- Explore potential savings through model selection, caching, batching, routing, and committed-capacity assumptions.
- View estimated monthly and annual savings.
- Automatically save workload inputs in browser local storage.

## Technology Stack

- **Frontend:** Next.js, React, TypeScript
- **Styling:** Tailwind CSS
- **Testing:** Vitest
- **Code Quality:** ESLint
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

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Running Tests

Run the automated test suite:

```bash
npm test
```

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

## Pricing and Estimates

The current model catalogue contains provisional demonstration pricing. These values must be verified against official provider pricing pages before being treated as current production prices.

Optimization results are estimates, not guaranteed savings. Actual costs depend on provider pricing, model availability, caching eligibility, workload characteristics, and contractual terms.

## Current Project Status

Meterline is under active development. The current prototype includes workload input, local persistence, cost calculations, optimization estimates, and automated tests.

Additional assignment requirements, including backend lead capture, AI-powered workload intake, shareable reports, deployment, and supporting documentation, are part of the ongoing development work.

## Repository

GitHub: https://github.com/bagwechirayu2102-ctrl/meterline-llm-cost-optimizer

## Author

Developed as part of the Credex Web Development Internship assignment.
