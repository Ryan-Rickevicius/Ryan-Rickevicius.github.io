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
  primary_category: Finance & Commercial Analytics
  categories: []
  career_fields: []
  industries: []
  project_type: Financial Analysis
  methods: []
  tools: []
  business_skills: []
  featured: false
  question: ""
  approach: ""
  executive_summary: ""
  evidence_note: ""
  # Hypothetical models are analytical case studies, not investment advice or realized results.
  hypothetical: true
  forecast_horizon: ""
  links: []
  sources: []
  downloads: []
  embeds: []
---
<!-- Authoring template, not completed work. Keep draft: true until reviewed.
     Public GitHub source is visible even when a website draft is unpublished.
     Delete any section you cannot support with real evidence. -->

## Decision

<!-- The commercial or investment decision the model informs. -->

## Sources

<!-- Every data source, with dates. Cite filings or public datasets. -->

## Assumptions

<!-- Key drivers and where each value comes from. -->

## Method

<!-- Model structure. In Excel, keep inputs, calculations, and outputs on separate tabs. -->

## Forecast horizon

<!-- Period covered and why. -->

## Scenarios

<!-- Base, optimistic, and conservative cases, with the assumptions that differ. -->

## Sensitivity analysis

<!-- Which inputs move the answer most (tornado chart or data table). -->

## Risks

<!-- What could invalidate the model. -->

## Decision and recommendation

<!-- What the results imply, stated as analysis rather than advice. -->
