# Meterline – Unit Economics

## 1. Overview

Unit economics describes the costs and potential revenue associated with acquiring and serving an individual customer.

Meterline is currently a prototype, so the figures in this document are planning assumptions rather than measured business results.

## 2. Business Model

Meterline could initially operate using a freemium model.

### Free Tier

- Basic LLM workload cost estimation.
- Multiple provider comparisons.
- Basic optimization recommendations.
- Limited saved reports.

### Paid Tier – Future Proposal

Potential paid features could include:

- Advanced workload analysis.
- Team collaboration.
- Historical cost tracking.
- Pricing change notifications.
- Advanced shareable reports.
- Usage monitoring integrations.

No paid subscription has been launched or validated.

## 3. Main Operating Costs

Potential operating expenses include:

| Expense | Description |
|---|---|
| Hosting | Hosting the Next.js application |
| Database | Persistent workload and report storage |
| LLM API | Plain-English workload extraction |
| Email service | Transactional email delivery |
| Domain | Custom application domain |
| Monitoring | Error tracking and application monitoring |

Actual expenses depend on provider usage, service plans, and traffic.

## 4. LLM API Cost Controls

The planned plain-English intake feature introduces variable LLM API expenses.

To control these expenses, Meterline should:

- Set a maximum daily LLM spend of $5.
- Limit input description length.
- Apply per-user and per-IP rate limits where appropriate.
- Avoid unnecessary LLM requests.
- Use deterministic TypeScript logic for cost calculations.
- Monitor usage and failed requests.

The $5 daily limit is a proposed application budget, not a measured operating cost.

## 5. Illustrative Cost Scenario

The following example demonstrates a hypothetical monthly operating budget.

| Expense | Assumed monthly cost |
|---|---:|
| Hosting | $20 |
| Database | $15 |
| Email service | $10 |
| LLM API usage | $30 |
| Domain and miscellaneous | $5 |
| **Total** | **$80** |

These are illustrative planning assumptions, not actual Meterline expenses or provider quotations.

## 6. Illustrative Revenue Scenario

Suppose a future paid plan costs $10 per month.

| Paying customers | Monthly revenue |
|---:|---:|
| 10 | $100 |
| 50 | $500 |
| 100 | $1,000 |
| 250 | $2,500 |

These figures represent hypothetical gross subscription revenue before payment processing fees, taxes, refunds, and operating expenses.

## 7. Contribution Margin

A simplified contribution margin calculation is:

`Contribution margin = Revenue − Variable costs`

For example, if one customer pays $10 monthly and the variable cost of serving that customer is assumed to be $2:

`Contribution = $10 − $2 = $8`

`Contribution margin = ($8 / $10) × 100 = 80%`

This is an illustrative example, not a measured customer margin.

## 8. Customer Acquisition

Potential customer acquisition channels include:

- Developer communities.
- LinkedIn content.
- Technical articles.
- GitHub.
- Product launch platforms.

Customer acquisition cost should eventually be calculated using actual marketing and sales expenses divided by the number of new paying customers.

No customer acquisition cost has been measured yet.

## 9. Important Business Metrics

Future financial tracking should include:

- Monthly recurring revenue (MRR).
- Average revenue per paying customer.
- Customer acquisition cost (CAC).
- Customer lifetime value (LTV).
- Churn rate.
- Gross margin.
- Infrastructure cost per active user.
- LLM API cost per completed intake.

## 10. Conclusion

Meterline's potential freemium business model could support individual developers and growing engineering teams.

Before introducing paid plans, the product should validate customer demand, actual infrastructure costs, willingness to pay, and long-term retention.

All financial figures in this document are hypothetical planning examples and must not be presented as actual business performance.
