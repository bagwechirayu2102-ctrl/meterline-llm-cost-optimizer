# Meterline – Automated Testing Documentation

## 1. Overview

Meterline uses Vitest to test its TypeScript cost calculation and optimization logic.

The automated tests focus on calculation accuracy, input validation, model recommendations, and optimization behaviour.

## 2. Testing Tools

- **Vitest:** Automated unit testing.
- **TypeScript:** Type checking.
- **ESLint:** Code quality and linting.

## 3. Test Execution

Run the following command from the `credex-app` directory:

```bash
npm test
```

Run ESLint:

```bash
npm run lint
```

Run the production build:

```bash
npm run build
```

## 4. Test Coverage

The current test suite contains 25 automated tests across four test files.

| Test File | Number of Tests | Main Purpose |
|---|---:|---|
| calculator.test.ts | 6 | Cost calculations and input validation |
| optimizer.test.ts | 4 | Model recommendations |
| optimizations.test.ts | 10 | Individual optimization strategies |
| combinedOptimizer.test.ts | 5 | Combined optimization calculations |
| **Total** | **25** | |

## 5. Important Test Scenarios

### Cost Calculation

1. Calculates monthly input-token costs correctly.
2. Calculates monthly output-token costs correctly.
3. Combines input and output costs.
4. Handles zero requests or zero token usage.
5. Rejects invalid negative workload values.

### Model Optimization

6. Finds lower-cost model alternatives.
7. Respects the selected model quality tier.
8. Sorts model recommendations by estimated cost.

### Optimization Strategies

9. Estimates prompt caching savings.
10. Handles unavailable caching prices.
11. Estimates batch processing savings.
12. Validates routing percentages.
13. Calculates routing costs across multiple models.
14. Estimates committed-capacity savings.

### Combined Optimization

15. Evaluates multiple optimization strategies.
16. Produces combined cost estimates.
17. Prevents estimated costs from becoming negative.

### Additional Validation

18. Handles empty optimization options.
19. Handles invalid routing percentages.
20. Handles unsupported or unavailable optimization options.

The above list describes important testing areas, not a claim that each item is a separately named test. The exact test cases are maintained in the corresponding test files.

## 6. Test Results

**Latest recorded result:**

- Test files passed: 4
- Test files failed: 0
- Tests passed: 25
- Tests failed: 0

The test suite completed successfully on 15 December 2026.

## 7. Known Testing Limitations

The current tests primarily cover calculation and optimization modules.

Further testing is required for:

- Browser-based user interactions.
- Local-storage restoration across browser sessions.
- API integration.
- Backend validation.
- Database operations.
- Lead capture and email delivery.
- Public report access and privacy.
- Performance and accessibility.

## 8. Future Testing Improvements

Future improvements include integration tests, end-to-end browser tests, API validation tests, security testing, and automated CI execution through GitHub Actions.
