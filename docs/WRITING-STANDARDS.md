# Writing and deliverable standards

## Four reading depths

Each project should work at four depths. The site provides the structure; the content has to fill it honestly.

| Depth | Time | Where it lives |
| --- | --- | --- |
| Card | 10 seconds | Project card: title, question, approach, status |
| Executive summary | 60 seconds | `executive_summary` and `key_findings` |
| Case study | 5 minutes | Page body, using the template's sections |
| Technical review | Deep | Deliverables & code: repository, report, model, notebook |

Project pages show a "Read:" line linking to each available depth.

## Headings and prose

- Write headings as conclusions ("Location change predicts more whiffs"), not topics ("Results").
- Lead with the answer, then the evidence.
- Keep jargon light; define a metric the first time it appears.
- Separate observed results from estimates and proposals, and label each.
- No inflated titles, unverified metrics, or invented user research.

## Deliverables

Each project can attach any of these through the `deliverables` field. Projects do not need every type.

- One-page executive summary (see `docs/templates/EXECUTIVE-SUMMARY.md`)
- Consulting deck (8–15 slides)
- Technical report (see `docs/templates/TECHNICAL-DOCUMENTATION.md`)
- Interactive dashboard
- Working app
- Documented source code
- Financial model (inputs, calculations, and outputs on separate tabs)
- Implementation roadmap
- LinkedIn summary

## Domain checklists

- **Sports:** tie the work to a real organizational or competitive decision; label it performance or business; use public or approved anonymized data; include validation, benchmarks, context adjustments, and limitations.
- **Business analytics:** problem, decision-maker, metrics, data, approach, findings, proposed action, estimated impact, limitations, implementation and monitoring.
- **Product:** sections A–J in the `product` template; keep proposed metrics and observed results apart.
- **AI and machine learning:** compare with a simpler baseline, report decision-aligned metrics, and cover leakage, overfitting, bias, privacy, explainability, drift, monitoring, and human oversight.
- **Finance:** document assumptions, sources, horizon, base/optimistic/conservative scenarios, sensitivity, risks, and the decision. Mark hypothetical models with `hypothetical: true`.
