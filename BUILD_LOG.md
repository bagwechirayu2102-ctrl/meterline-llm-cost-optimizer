# Meterline – Development Build Log

## Day 1 — 2026-12-11

**Hours worked:** Not tracked

**Shipped today:**
- Reviewed the Meterline LLM Cost Optimizer assignment and its requirements.
- Planned the project structure and selected Next.js, React, TypeScript and Tailwind CSS.
- Started setting up the development environment and application foundation.

**Learned:**
- How to break a product assignment into smaller development tasks.
- The importance of planning the architecture before implementing features.

**Stuck on:**
- Understanding the full scope of the assignment and deciding which features to prioritize.

**Tomorrow:**
- Build the workload input interface and begin implementing cost calculations.

## Day 2 — 2026-12-12

**Hours worked:** Not tracked

**Shipped today:**
- Worked on the workload input interface.
- Added workload fields for request volume, input tokens, output tokens, provider and model selection.
- Started implementing the cost calculation logic.

**Learned:**
- How workload inputs affect estimated LLM usage costs.
- How to organize application data using TypeScript.

**Stuck on:**
- Structuring the calculation logic and connecting user inputs to the results.

**Tomorrow:**
- Improve the cost engine and begin implementing optimization recommendations.

## Day 3 — 2026-12-13

**Hours worked:** Not tracked

**Shipped today:**
- Worked on model optimization and combined optimization logic.
- Added cost-saving calculations involving model selection and optimization opportunities.
- Set up automated testing with Vitest.
- Continued building the project documentation and GitHub repository.

**Learned:**
- How to separate calculation logic into reusable modules.
- Why automated tests are important for financial calculations.

**Stuck on:**
- Making optimization calculations reliable and avoiding incorrect or duplicated savings estimates.

**Tomorrow:**
- Improve the calculator interface, validation and workload persistence.

## Day 4 — 2026-12-14

**Hours worked:** Not tracked

**Shipped today:**
- Improved the calculator interface and workload management.
- Worked on saving workload data in browser local storage.
- Improved input validation and calculation reliability.
- Continued running automated tests and fixing development issues.

**Learned:**
- How local storage can preserve user data between page reloads.
- How validation improves the reliability of user-facing tools.

**Stuck on:**
- Verifying that the different optimization calculations and interface components work together correctly.

**Tomorrow:**
- Improve code quality, prepare project documentation and work on the plain-English intake feature.

## Day 5 — 2026-12-15

**Hours worked:** Not tracked

**Shipped today:**
- Improved project documentation and GitHub repository organization.
- Implemented a rule-based plain-English workload intake prototype.
- Added parsing for workload details such as request volume, token counts, provider, task type and quality requirement.
- Added an editable preview so users can review extracted values before adding them to the calculator.
- Added tests for the intake functionality.
- Committed and pushed the intake prototype to GitHub.

**Learned:**
- How to parse structured information from plain-English descriptions using application logic.
- Why users should be able to review and correct automatically extracted values.
- The importance of clearly distinguishing a rule-based prototype from an actual LLM integration.

**Stuck on:**
- Handling variations in natural-language input and deciding how to communicate unsupported or missing information.

**Tomorrow:**
- Verify the production deployment, run final checks and improve the remaining documentation.

## Day 6 — 2026-12-16

**Hours worked:** Not tracked

**Shipped today:**
- Verified that the deployed application was working on Vercel.
- Tested the plain-English intake flow on the live website.
- Ran TypeScript type checking successfully.
- Ran ESLint successfully.
- Ran the automated test suite successfully, with 41 tests passing across 5 test files.
- Completed a successful Next.js production build.
- Updated the architecture documentation to reflect the implemented application and its current limitations.

**Learned:**
- How to verify an application through type checking, linting, automated tests and production builds.
- Why technical documentation must accurately describe implemented features and known limitations.
- The difference between a working prototype and a complete production-ready product.

**Stuck on:**
- Some assignment requirements remain incomplete, including real LLM integration, backend lead capture, shareable reports and additional documentation and testing requirements.

**Tomorrow:**
- Review the remaining assignment requirements, complete the outstanding documentation and prepare the final submission.

## Development Notes

- The application is deployed on Vercel.
- The plain-English intake feature currently uses a rule-based parser and does not call an external LLM.
- Pricing figures are provisional estimates and should not be treated as verified live provider prices.
- Workload data is currently stored in browser local storage.
- Backend lead capture, transactional email and public shareable reports are not implemented.
- The project is still a prototype, and remaining assignment requirements should be clearly identified rather than described as completed.