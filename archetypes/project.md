---
title: '{{ replace .File.ContentBaseName "-" " " | title }}'
description: ""
summary: ""
date: '{{ .Date }}'
publishDate: '{{ .Date }}'
draft: true
weight: 10
tags: []
params:
  project_id: '{{ .File.ContentBaseName }}'
  status: Prototype
  primary_category: Business Analytics
  categories: []
  career_fields: []
  industries: []
  project_type: Case Study
  methods: []
  tools: []
  business_skills: []
  featured: false
  question: ""
  approach: ""
  executive_summary: ""
  evidence_note: ""
  business_lens:
    decision: ""
    stakeholders: []
    transferable: ""
  links: []
  sources: []
  downloads: []
  embeds: []
---
<!-- Authoring template, not completed work. Keep draft: true until reviewed.
     Public GitHub source is visible even when a website draft is unpublished.
     Delete any section you cannot support with real evidence. -->
<!-- Dashboards: lead with a KPI hierarchy, add context (targets, prior period, benchmarks), keep filters few, and write the takeaway next to each chart. -->

## 1. Problem

<!-- One or two sentences on the business problem. -->

## 2. Decision-maker and stakeholders

<!-- Who makes the decision, who is affected, and what they need to know. -->

## 3. Metrics

<!-- The KPI hierarchy: one primary metric, supporting metrics, and guardrails. -->

## 4. Data

<!-- Sources, period, grain, cleaning steps, and known quality issues. -->

## 5. Analytical approach

<!-- Methods and why they fit. Link the notebook or repository. -->

## 6. Key findings

<!-- State each finding as a conclusion, with the evidence behind it. -->

## 7. Proposed action

<!-- The recommendation, with alternatives considered. -->

## 8. Estimated impact

<!-- Label as estimated. Show the assumptions and range, not a single point. -->

## 9. Limitations

<!-- What could make the finding wrong. -->

## 10. Implementation and monitoring

<!-- Owner, rollout steps, and the metrics that would confirm or reverse the decision. -->
