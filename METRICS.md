# Meterline – Product Metrics

## 1. Overview

This document defines the key metrics that Meterline should track to understand product usage, user engagement, performance, and business potential.

Meterline is currently a development prototype. The metrics below are proposed measurement goals and definitions, not actual product analytics results.

## 2. Acquisition Metrics

These metrics help understand how users discover Meterline.

| Metric | Definition |
|---|---|
| Website Visits | Number of visits to the application |
| Unique Visitors | Number of distinct visitors |
| Referral Sources | Channels bringing visitors to the application |
| Landing Page Conversion | Percentage of visitors who begin using the calculator |

## 3. Activation Metrics

Activation measures whether users successfully experience the product's main functionality.

Important metrics include:

- Number of users adding a workload.
- Number of users completing a cost calculation.
- Percentage of users viewing optimization recommendations.
- Percentage of users completing their first report.

A potential activation event is a user successfully completing their first workload cost calculation.

## 4. Engagement Metrics

Engagement helps measure continued product usage.

| Metric | Definition |
|---|---|
| Workloads per User | Average workloads created by each user |
| Calculations per User | Average cost calculations performed |
| Returning Users | Users returning after their first visit |
| Report Shares | Number of public reports shared |
| Optimization Views | Number of recommendation views |

## 5. Conversion Metrics

These metrics measure whether users express interest in further product engagement.

- Lead form completion rate.
- Email signup rate.
- Percentage of users requesting updates.
- Future free-to-paid conversion rate.

No paid conversion rate is currently available because paid plans have not been launched.

## 6. Product Performance Metrics

Meterline should monitor:

- Page load time.
- API response time.
- Cost calculation execution time.
- Application error rate.
- Failed report generation rate.
- Availability and uptime.

Performance should be measured on mobile and desktop devices.

## 7. Reliability and Quality Metrics

Important quality indicators include:

- Automated test pass rate.
- Pricing catalogue verification coverage.
- Invalid workload rejection rate.
- Invalid AI extraction response rate, once implemented.
- Report generation success rate.
- Accessibility audit score.

The current recorded automated test result is 25 passing tests across four test files.

## 8. Cost and Business Metrics

Future financial monitoring should include:

- Hosting cost per month.
- LLM API cost per month.
- Email delivery expenses.
- Infrastructure cost per active user.
- Revenue per paying customer.
- Customer acquisition cost.
- Gross margin.

These metrics should be populated with actual operational data rather than assumptions.

## 9. Privacy and Analytics

Analytics implementation should follow privacy-conscious practices.

- Avoid collecting unnecessary personal information.
- Do not expose email addresses in public reports.
- Avoid placing sensitive workload information in analytics events.
- Explain tracking practices clearly.
- Apply appropriate data retention policies.

## 10. Initial Measurement Priorities

The first priorities after deployment should be:

1. Track successful workload creation.
2. Track completed cost calculations.
3. Measure recommendation engagement.
4. Monitor application errors.
5. Measure mobile performance.
6. Collect user feedback.
7. Evaluate whether users return to the application.

## 11. Current Measurement Status

The metrics in this document are proposed tracking definitions.

No production traffic, user acquisition, conversion, retention, or revenue results are currently claimed.

## 12. Conclusion

A clear measurement framework will help Meterline identify usability issues, understand user behaviour, improve cost estimation, and evaluate future business opportunities.
